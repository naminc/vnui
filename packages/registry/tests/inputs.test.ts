import { describe, expect, it } from "vitest";
import { formatCurrency, parseCurrency } from "../src/lib/currency";
import { matchRanges, normalizeVietnamese } from "../src/lib/search";
import { provinces } from "../src/data/addresses";
import { resolveLegacyAddress } from "../src/lib/address";
it("resolves supplied historical mappings only when the destination ward belongs to its province", () => {
  const key = { province: "A", district: "B", ward: "C" };
  const address = { province: "01", ward: "00004" };
  expect(resolveLegacyAddress(key, { "A/B/C": address }, provinces)).toEqual(
    address,
  );
  expect(
    resolveLegacyAddress(
      key,
      { "A/B/C": { ...address, province: "invalid" } },
      provinces,
    ),
  ).toBeNull();
});
describe("editing and searching Vietnamese data", () => {
  it("preserves integer precision beyond Number.MAX_SAFE_INTEGER", () => {
    for (const n of [0n, -4700n, 1500000n, 987654321987654321987654321n])
      expect(parseCurrency(formatCurrency(n))).toBe(n);
    expect(formatCurrency(1500000n)).toBe("1.500.000 ₫");
    expect(parseCurrency("")).toBeNull();
    expect(() => parseCurrency("123.45")).toThrow();
  });
  it("preserves decomposed highlight offsets and crossed D", () => {
    const text = "Đa\u0300 Nẵng";
    expect(normalizeVietnamese(text)).toBe("da nang");
    expect(matchRanges(text, "DA")).toEqual([[0, 3]]);
    expect(
      matchRanges(text, "dng", true).map(([a, b]) => text.slice(a, b)),
    ).toEqual(["Đ", "N", "g"]);
    expect(matchRanges(text, "dng")).toEqual([]);
  });
  it("indexes unique province and ward codes and searches official names without accents", () => {
    expect(provinces).toHaveLength(34);
    const codes = provinces.flatMap((p) => p.wards.map((w) => w.code));
    expect(new Set(codes).size).toBe(3321);
    const hanoi = provinces.find((p) =>
      normalizeVietnamese(p.name).includes("ha noi"),
    );
    expect(hanoi?.wards.find((w) => w.code === "00004")?.name).toContain(
      "Ba Đình",
    );
  });
});
