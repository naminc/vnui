export interface VietQRInput {
  bankBin: string;
  accountNumber: string;
  amount?: string | number | bigint;
  description?: string;
}

/** CRC-16/IBM-3740 (CCITT-FALSE), initial 0xffff, polynomial 0x1021. */
export function crc16(input: string): string {
  let crc = 0xffff;
  for (const byte of new TextEncoder().encode(input)) {
    crc ^= byte << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function field(id: string, value: string): string {
  return id + String(value.length).padStart(2, "0") + value;
}

export function buildVietQR({
  bankBin,
  accountNumber,
  amount,
  description = "",
}: VietQRInput): string {
  if (!/^\d{6}$/.test(bankBin))
    throw new RangeError("Enter a six-digit bank BIN.");
  if (!/^[A-Za-z0-9]{1,19}$/.test(accountNumber))
    throw new RangeError(
      "Use 1–19 letters or digits for the receiving account.",
    );
  const amountText = amount === undefined ? "" : String(amount);
  if (amount !== undefined && !/^[1-9]\d{0,12}$/.test(amountText)) {
    throw new RangeError(
      "Enter a positive whole VND amount of up to 13 digits.",
    );
  }
  if (!/^[A-Za-z0-9 .,/()-]{0,25}$/.test(description)) {
    throw new RangeError(
      "Use up to 25 unaccented letters, digits, spaces, or .,/()- in the description.",
    );
  }
  const beneficiary = field("00", bankBin) + field("01", accountNumber);
  const network =
    field("00", "A000000727") +
    field("01", beneficiary) +
    field("02", "QRIBFTTA");
  const encoded =
    field("00", "01") +
    field("01", amountText ? "12" : "11") +
    field("38", network) +
    field("53", "704") +
    (amountText ? field("54", amountText) : "") +
    field("58", "VN") +
    (description ? field("62", field("08", description)) : "") +
    "6304";
  return encoded + crc16(encoded);
}

/** Checks only the checksum. A valid CRC carries no information about the payee. */
export function validateVietQRChecksum(payload: string): boolean {
  return (
    /6304[0-9A-F]{4}$/.test(payload) &&
    crc16(payload.slice(0, -4)) === payload.slice(-4)
  );
}
