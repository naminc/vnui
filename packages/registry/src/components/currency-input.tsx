"use client";
import { useId, useRef, useState, type Ref } from "react";
import { formatCurrency } from "../lib/currency";
import { useValue, type ValueProps } from "../lib/state";
import { useValidity } from "../lib/validity";
import "./styles.css";
export function CurrencyInput({
  ref,
  ...p
}: ValueProps<bigint | null> & {
  min?: bigint;
  max?: bigint;
  symbol?: string;
  ref?: Ref<HTMLInputElement>;
  onBlur?: () => void;
}) {
  const [v, set] = useValue(p, null),
    [minus, setMinus] = useState(false);
  const id = useId(),
    version = useRef(0);
  const error =
    v !== null &&
    ((p.min !== undefined && v < p.min) || (p.max !== undefined && v > p.max));
  const message = error
    ? `Amount must be within ${p.min?.toString() ?? "−∞"} to ${p.max?.toString() ?? "∞"}.`
    : "";
  const inputRef = useValidity(message, ref);
  return (
    <div className={"vn-field " + (p.className || "")}>
      <label htmlFor={id}>{p.label || "Amount"}</label>
      <div className="vn-entry">
        <input
          id={id}
          ref={inputRef}
          name={p.name}
          disabled={p.disabled}
          inputMode="numeric"
          autoComplete="off"
          placeholder="0"
          aria-invalid={error}
          aria-describedby={error ? id + "-err" : undefined}
          value={minus && v === null ? "-" : formatCurrency(v, "")}
          onKeyDown={(e) => {
            const input = e.currentTarget,
              start = input.selectionStart,
              end = input.selectionEnd;
            if (start === null || start !== end) return;
            if (e.key === "Backspace" && input.value[start - 1] === ".")
              input.setSelectionRange(Math.max(0, start - 2), start);
            if (e.key === "Delete" && input.value[start] === ".")
              input.setSelectionRange(start, start + 2);
          }}
          onBlur={() => {
            setMinus(false);
            p.onBlur?.();
          }}
          onChange={(e) => {
            const el = e.currentTarget;
            const raw = el.value;
            if (!/^-?[\d.\s]*$/.test(raw)) return;
            const caret = el.selectionStart ?? raw.length;
            const digits = raw.slice(0, caret).replace(/\D/g, "").length;
            const s = raw.replace(/[.\s]/g, "");
            setMinus(s === "-");
            set(!s || s === "-" ? null : BigInt(s));
            const seq = ++version.current;
            requestAnimationFrame(() => {
              if (seq !== version.current || document.activeElement !== el)
                return;
              let pos = el.value.startsWith("-") ? 1 : 0,
                count = 0;
              while (pos < el.value.length && count < digits) {
                if (/\d/.test(el.value[pos])) count++;
                pos++;
              }
              el.setSelectionRange(pos, pos);
            });
          }}
        />
        <span className="vn-unit">{p.symbol ?? "₫"}</span>
      </div>
      {error && (
        <small id={id + "-err"} role="alert">
          {message}
        </small>
      )}
    </div>
  );
}
