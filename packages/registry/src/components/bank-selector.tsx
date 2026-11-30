"use client";
import { useMemo, useState } from "react";
import { banks, type Bank } from "../lib/banks";
import { Combobox } from "./combobox";
import { useValue, type ValueProps } from "../lib/state";
export function BankSelector(
  p: ValueProps<string> & { entries?: readonly Bank[] },
) {
  const [v, set] = useValue(p, "");
  const list = p.entries ?? banks;
  const options = useMemo(
    () =>
      list.map((b) => ({
        value: b.bin,
        label: b.shortName,
        keywords: [b.name, b.code, b.bin].join(" "),
      })),
    [list],
  );
  const selected = list.find((bank) => bank.bin === v);
  const [failedLogo, setFailedLogo] = useState("");
  const logo = selected?.logo;
  const showLogo =
    logo && /^\/(?!\/)[\w./%-]+$/.test(logo) && logo !== failedLogo;
  return (
    <div className={p.className}>
      <Combobox
        label={p.label || "Bank"}
        prefix={
          selected && (
            <span className="vn-bank-symbol" aria-hidden="true">
              {showLogo ? (
                <picture>
                  <img
                    src={logo}
                    alt=""
                    width={23}
                    height={20}
                    onError={() => setFailedLogo(logo)}
                  />
                </picture>
              ) : (
                selected.code
              )}
            </span>
          )
        }
        options={options}
        value={v}
        change={set}
        name={p.name}
        disabled={p.disabled}
      />
    </div>
  );
}
