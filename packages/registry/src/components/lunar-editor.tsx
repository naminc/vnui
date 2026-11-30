"use client";
import { useId, useState } from "react";
import { lunarToGregorian, type LunarDate } from "../lib/lunar";
export function LunarEditor({
  date,
  min,
  max,
  apply,
  vi,
}: {
  date: LunarDate;
  min: string;
  max: string;
  apply: (iso: string) => void;
  vi: boolean;
}) {
  const [draft, setDraft] = useState(date);
  const [error, setError] = useState("");
  const id = useId();
  return (
    <div className="vn-stack">
      <div className="vn-lunar-fields">
        {(["day", "month", "year"] as const).map((key, i) => (
          <label className="vn-field" key={key}>
            {
              (vi
                ? ["Ngày âm", "Tháng âm", "Năm âm"]
                : ["Lunar day", "Lunar month", "Lunar year"])[i]
            }
            <input
              type="number"
              min={i === 2 ? 1975 : 1}
              max={[30, 12, 2099][i]}
              value={draft[key] || ""}
              onChange={(e) => {
                setDraft({ ...draft, [key]: Number(e.target.value) });
                setError("");
              }}
            />
          </label>
        ))}
      </div>
      <label className="vn-lunar-leap">
        <input
          type="checkbox"
          checked={draft.leap}
          onChange={(e) => setDraft({ ...draft, leap: e.target.checked })}
        />
        {vi ? "Tháng nhuận" : "Leap month"}
      </label>
      <button
        className="vn-apply"
        type="button"
        aria-describedby={error ? id : undefined}
        onClick={() => {
          try {
            const iso = lunarToGregorian(draft);
            if (iso < min || iso > max) throw Error();
            apply(iso);
          } catch {
            setError(
              vi
                ? "Ngày âm lịch không hợp lệ hoặc nằm ngoài phạm vi."
                : "Choose a valid lunar date within the supported range.",
            );
          }
        }}
      >
        {vi ? "Chọn ngày" : "Apply date"}
      </button>
      {error && (
        <small id={id} role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
