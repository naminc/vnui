import type { Province } from "../data/addresses";
export type Address = { province: string; ward: string };
export type LegacyAddress = {
  province: string;
  district: string;
  ward: string;
};
/** A caller-supplied, audited crosswalk. Use strings to retain leading zeros. */
export type LegacyCrosswalk = Readonly<Record<string, Address>>;
export function resolveLegacyAddress(
  legacy: LegacyAddress,
  crosswalk: LegacyCrosswalk,
  entries: readonly Province[],
): Address | null {
  const target =
    crosswalk[[legacy.province, legacy.district, legacy.ward].join("/")];
  return target &&
    entries
      .find((p) => p.code === target.province)
      ?.wards.some((w) => w.code === target.ward)
    ? { ...target }
    : null;
}
