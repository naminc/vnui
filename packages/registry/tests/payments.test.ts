import { describe, expect, it } from "vitest";
import { banks, filterBanks } from "../src/lib/banks";
import { formatPhone, normalizePhone } from "../src/lib/phone";
import { taxCodeError, validateTaxCode } from "../src/lib/tax";
import { buildVietQR, crc16, validateVietQRChecksum } from "../src/lib/vietqr";

describe("phone numbers", () => {
  it.each([
    ["0901 234 567", "+84901234567"],
    ["(+84) 901-234-567", "+84901234567"],
    ["024 2123 4567", "+842421234567"],
    ["+84 236 234 5678", "+842362345678"],
  ])("normalizes %s", (number, expected) => {
    expect(normalizePhone(number)).toBe(expected);
    expect(normalizePhone(formatPhone(number))).toBe(expected);
  });
  it.each([
    "+1 901234567",
    "0901234567x",
    "901234567",
    "09012345678",
    "+840901234567",
  ])("rejects %s", (number) => expect(normalizePhone(number)).toBeNull());
  it("preserves an unfinished country prefix and groups the national number", () => {
    expect(formatPhone("+8")).toBe("+8");
    expect(formatPhone("0901234567")).toBe("0901 234 567");
    expect(formatPhone("+84901234567")).toBe("+84 901 234 567");
  });
});

describe("tax identifiers", () => {
  const base = "9900000016"; // Synthetic series with a precomputed check digit.
  it("checks the parent number, branch sequence, and explicit type", () => {
    expect(validateTaxCode(base, "organization")).toBe(true);
    expect(validateTaxCode(base + "-001", "branch")).toBe(true);
    expect(validateTaxCode(base + "999")).toBe(true);
    expect(validateTaxCode(base, "branch")).toBe(false);
    expect(validateTaxCode(base + "-001", "organization")).toBe(false);
    expect(validateTaxCode(base + "-000")).toBe(false);
    expect(validateTaxCode("9900000015-001")).toBe(false);
    expect(taxCodeError("9900000015")).toMatch(/check digit/i);
  });
  it("accepts 12-digit personal IDs only in the appropriate profile", () => {
    expect(validateTaxCode("001234567890", "personal")).toBe(true);
    expect(validateTaxCode("001234567890", "organization")).toBe(false);
    expect(validateTaxCode("00123456789X", "personal")).toBe(false);
  });
});

describe("bank directory", () => {
  it.each([
    ["ngoai thuong", "VCB"],
    ["quan doi", "MB"],
    ["970407", "TCB"],
    ["vpb", "VPB"],
  ])("filters by %s", (term, code) =>
    expect(filterBanks(term).map((bank) => bank.code)).toContain(code),
  );
  it("searches a custom bank list independently of the built-in directory", () => {
    const custom = {
      code: "TEST",
      shortName: "Demo Bank",
      bin: "000000",
      name: "Ngân hàng Thử nghiệm",
    };
    expect(filterBanks("thu nghiem", [custom])).toEqual([custom]);
    expect(filterBanks("970436", [custom])).toEqual([]);
    expect(new Set(banks.map((bank) => bank.bin)).size).toBe(banks.length);
  });
});

describe("VietQR account transfers", () => {
  const input = { bankBin: "970422", accountNumber: "000000000" };
  it("uses the standard CRC check value and validates the NAPAS section 6.1.3 example", () => {
    expect(crc16("123456789")).toBe("29B1");
    const example =
      "00020101021238570010A00000072701270006970403011300110123456780208QRIBFTTA530370454061800005802VN62340107NPS68690819thanh toan don hang63042E2E";
    expect(validateVietQRChecksum(example)).toBe(true);
    expect(validateVietQRChecksum(example.replace("180000", "190000"))).toBe(
      false,
    );
    expect(validateVietQRChecksum(example.slice(0, -1))).toBe(false);
  });
  it("encodes nested lengths, leading zeros, VND, purpose and CRC", () => {
    expect(
      buildVietQR({ ...input, amount: 1500000, description: "DEMO" }),
    ).toBe(
      "00020101021238530010A0000007270123000697042201090000000000208QRIBFTTA5303704540715000005802VN62080804DEMO63048884",
    );
    const reusable = buildVietQR(input);
    expect(reusable.startsWith("000201010211")).toBe(true);
    expect(validateVietQRChecksum(reusable)).toBe(true);
  });
  it.each([
    { bankBin: "VCB" },
    { accountNumber: "01/02" },
    { accountNumber: "1".repeat(20) },
    { amount: 0 },
    { amount: -10 },
    { amount: "1.50" },
    { amount: "1".repeat(14) },
    { description: "a".repeat(26) },
    { description: "nội dung" },
    { description: "tab\there" },
  ])("rejects unsupported field values", (fields) => {
    expect(() => buildVietQR({ ...input, ...fields })).toThrow(RangeError);
  });
});
