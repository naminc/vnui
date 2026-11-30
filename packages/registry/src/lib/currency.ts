export function parseCurrency(text: string): bigint | null {
  const s = text.trim();
  if (!s) return null;
  if (!/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:\s*₫)?$/.test(s))
    throw new RangeError("Enter a whole VND amount");
  return BigInt(s.replace(/[.\s₫]/g, ""));
}
export const formatCurrency = (amount: bigint | null, symbol = "₫") =>
  amount === null
    ? ""
    : new Intl.NumberFormat("vi-VN").format(amount) +
      (symbol ? " " + symbol : "");
