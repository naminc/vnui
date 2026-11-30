"use client";
import { useId, useState, type Ref } from "react";
import { formatPhone, normalizePhone } from "../lib/phone";
import { useValue, type ValueProps } from "../lib/state";
import { useValidity } from "../lib/validity";
import "./styles.css";
export function PhoneInput({
  ref,
  ...p
}: ValueProps<string> & {
  validate?: (text: string) => boolean;
  onNormalizedChange?: (v: string | null) => void;
  ref?: Ref<HTMLInputElement>;
  onBlur?: () => void;
}) {
  const [v, set] = useValue(p, "");
  const [touched, touch] = useState(false);
  const id = useId();
  const message =
    v && !(p.validate ? p.validate(v) : normalizePhone(v))
      ? "Enter a Vietnamese number starting with 0 or +84."
      : "";
  const input = useValidity(message, ref);
  const invalid = touched && !!message;
  return (
    <div className={"vn-field " + (p.className || "")}>
      <label htmlFor={id}>{p.label || "Phone number"}</label>
      <div className="vn-entry">
        <span className="vn-country">
          <i>★</i> VN
        </span>
        <input
          id={id}
          ref={input}
          onInvalid={() => touch(true)}
          type="tel"
          autoComplete="tel"
          name={p.name}
          disabled={p.disabled}
          placeholder="0912 345 678"
          value={formatPhone(v)}
          onChange={(e) => {
            const next = e.target.value;
            set(next);
            p.onNormalizedChange?.(normalizePhone(next));
          }}
          onBlur={() => {
            touch(true);
            p.onBlur?.();
          }}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "-err" : undefined}
        />
      </div>
      {invalid && (
        <small id={id + "-err"} role="alert">
          {message}
        </small>
      )}
    </div>
  );
}
