export type TaxCodeType = "auto" | "organization" | "branch" | "personal";

export function taxCodeError(
  input: string,
  type: TaxCodeType = "auto",
): string | null {
  const value = input.trim();
  if (!value) return "Enter a tax identifier.";
  if (type === "personal" || (type === "auto" && /^\d{12}$/.test(value))) {
    return /^\d{12}$/.test(value)
      ? null
      : "Enter a 12-digit personal identification number.";
  }
  const parts = /^(\d{10})(?:-?(\d{3}))?$/.exec(value);
  if (!parts)
    return "Use 10 digits for an organization or append a three-digit branch suffix.";
  const [, base, branch] = parts;
  if (type === "branch" && !branch)
    return "Append the three-digit branch suffix.";
  if (type === "organization" && branch)
    return "Use the 10-digit organization code.";
  if (branch === "000") return "The branch suffix must be between 001 and 999.";
  if (base.slice(2, 9) === "0000000")
    return "The seven-digit registration sequence must be nonzero.";
  const weights = [31, 29, 23, 19, 17, 13, 7, 5, 3];
  const sum = weights.reduce(
    (total, weight, index) => total + weight * Number(base[index]),
    0,
  );
  return 10 - (sum % 11) === Number(base[9])
    ? null
    : "The tax code check digit does not match.";
}

export function validateTaxCode(
  input: string,
  type: TaxCodeType = "auto",
): boolean {
  return taxCodeError(input, type) === null;
}
