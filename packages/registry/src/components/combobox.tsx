"use client";
import { useState, useId } from "react";
import { normalizeVietnamese } from "../lib/search";
import "./styles.css";
export interface Option {
  value: string;
  label: string;
  keywords?: string;
}
export function Combobox({
  options,
  prefix,
  value,
  change,
  label,
  disabled,
  name,
}: {
  options: readonly Option[];
  prefix?: React.ReactNode;
  value: string;
  change: (v: string) => void;
  label: string;
  disabled?: boolean;
  name?: string;
}) {
  const [open, show] = useState(false),
    [query, search] = useState(""),
    [idx, index] = useState(0);
  const id = useId();
  const selected = options.find((o) => o.value === value),
    rows = options.filter((o) =>
      normalizeVietnamese(o.label + " " + (o.keywords || "")).includes(
        normalizeVietnamese(query),
      ),
    );
  const choose = (o: Option) => {
    change(o.value);
    show(false);
    search("");
  };
  function step(i: number) {
    index(i);
    document.getElementById(id + "-" + i)?.scrollIntoView({ block: "nearest" });
  }
  return (
    <div className="vn-field vn-combo">
      <label htmlFor={id}>{label}</label>
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
      <div className="vn-entry">
        {prefix}
        <input
          id={id}
          disabled={disabled}
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={open ? id + "-list" : undefined}
          aria-activedescendant={open && rows[idx] ? id + "-" + idx : undefined}
          value={open ? query : selected?.label || ""}
          placeholder={open ? "Search…" : "Select…"}
          onFocus={() => {
            show(true);
            search("");
            index(0);
          }}
          onClick={() => show(true)}
          onBlur={() => show(false)}
          onChange={(e) => {
            search(e.target.value);
            index(0);
            show(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              show(false);
              return;
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              show(true);
              step(
                !open
                  ? 0
                  : Math.max(
                      0,
                      Math.min(
                        rows.length - 1,
                        idx + (e.key === "ArrowDown" ? 1 : -1),
                      ),
                    ),
              );
            }
            if (e.key === "Enter" && open) {
              e.preventDefault();
              if (rows[idx]) choose(rows[idx]);
            }
          }}
        />
        <span className="vn-chevron" aria-hidden="true">
          ⌄
        </span>
      </div>
      {open && (
        <div
          role="listbox"
          id={id + "-list"}
          aria-label={label}
          className="vn-options"
        >
          {rows.map((o, i) => (
            <div
              role="option"
              id={id + "-" + i}
              aria-selected={o.value === value}
              data-active={i === idx}
              key={o.value}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(o)}
            >
              {o.label}
            </div>
          ))}
          {!rows.length && <div role="status">No matches</div>}
        </div>
      )}
    </div>
  );
}
