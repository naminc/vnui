"use client";
import { provinces, type Province } from "../data/addresses";
import { useMemo } from "react";
import { Combobox } from "./combobox";
import { useValue, type ValueProps } from "../lib/state";
import {
  resolveLegacyAddress,
  type Address,
  type LegacyAddress,
  type LegacyCrosswalk,
} from "../lib/address";
export type { Address } from "../lib/address";
const options = (rows: { code: string; name: string }[]) =>
  rows.map((r) => ({ label: r.name, value: r.code, keywords: r.code }));
export function AddressPicker(
  p: ValueProps<Address> & {
    entries?: Province[];
    wardLabel?: string;
    legacyDefaultValue?: LegacyAddress;
    legacyCrosswalk?: LegacyCrosswalk;
  },
) {
  const data = p.entries ?? provinces;
  const initial =
    p.legacyDefaultValue && p.legacyCrosswalk
      ? resolveLegacyAddress(p.legacyDefaultValue, p.legacyCrosswalk, data)
      : null;
  const [v, set] = useValue(p, initial ?? { province: "", ward: "" });
  const local = data.find((r) => r.code === v.province);
  const first = useMemo(() => options(data), [data]),
    second = useMemo(() => options(local?.wards ?? []), [local]);
  return (
    <div className={"vn-stack " + (p.className || "")}>
      <Combobox
        label={p.label || "Province or municipality"}
        value={v.province}
        options={first}
        change={(province) => set({ province, ward: "" })}
        name={p.name && p.name + ".province"}
        disabled={p.disabled}
      />
      <Combobox
        label={p.wardLabel || "Ward or commune"}
        value={v.ward}
        options={second}
        change={(ward) => set({ ...v, ward })}
        name={p.name && p.name + ".ward"}
        disabled={p.disabled || !local}
      />
    </div>
  );
}
