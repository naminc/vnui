"use client";
import { LunarEditor } from "./lunar-editor";
import { useId, useState } from "react";
import {
  LUNAR_MIN,
  LUNAR_MAX,
  vietnamDate,
  gregorianToLunar,
} from "../lib/lunar";
import { useValue, type ValueProps } from "../lib/state";
import "./styles.css";
export function LunarDatePicker(
  p: ValueProps<string> & { min?: string; max?: string; locale?: "en" | "vi" },
) {
  const [v, set] = useValue(p, vietnamDate());
  const [editing, edit] = useState(false);
  const vi = p.locale === "vi";
  const id = useId(),
    min = p.min && p.min > LUNAR_MIN ? p.min : LUNAR_MIN,
    max = p.max && p.max < LUNAR_MAX ? p.max : LUNAR_MAX;
  let result = "";
  let invalid = false;
  if (v) {
    try {
      if (v < min || v > max) throw new RangeError();
      const l = gregorianToLunar(v);
      result =
        [l.day, l.month, l.year].join(" / ") +
        (l.leap ? (vi ? " · tháng nhuận" : " · leap month") : "") +
        (vi ? " ÂL" : " Lunar");
    } catch {
      invalid = true;
    }
  }
  return (
    <div className={"vn-field " + (p.className || "")}>
      <label htmlFor={id}>{p.label || "Gregorian date"}</label>
      <input
        id={id}
        type="date"
        min={min}
        max={max}
        name={p.name}
        value={v}
        disabled={p.disabled}
        aria-invalid={invalid}
        aria-describedby={id + "-result"}
        onChange={(e) => set(e.target.value)}
      />
      <output id={id + "-result"} aria-live="polite">
        {invalid
          ? vi
            ? "Chọn ngày từ " + min + " đến " + max
            : "Choose a date from " + min + " to " + max
          : result}
      </output>
      <button
        className="vn-apply"
        type="button"
        disabled={p.disabled}
        aria-expanded={editing}
        onClick={() => edit(!editing)}
      >
        {vi ? "Nhập ngày âm lịch" : "Enter lunar date"}
      </button>
      {editing && !p.disabled && (
        <LunarEditor
          key={v}
          date={gregorianToLunar(
            v && !invalid
              ? v
              : min <= vietnamDate() && vietnamDate() <= max
                ? vietnamDate()
                : LUNAR_MIN,
          )}
          min={min}
          max={max}
          vi={vi}
          apply={(iso) => {
            set(iso);
            edit(false);
          }}
        />
      )}
    </div>
  );
}
