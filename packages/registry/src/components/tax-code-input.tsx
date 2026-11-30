"use client";
import { useId, useState } from "react";
import { taxCodeError, type TaxCodeType } from "../lib/tax";
import { useValue, type ValueProps } from "../lib/state";
import { useValidity } from "../lib/validity";
import "./styles.css";
export function TaxCodeInput(p: ValueProps<string> & { type?: TaxCodeType }) {
  const [v, set] = useValue(p, "");
  const [touched, touch] = useState(false);
  const id = useId(),
    message = v ? taxCodeError(v, p.type) : null;
  const input = useValidity(message ?? "");
  const error = touched && message;
  return (
    <div className={"vn-field " + (p.className || "")}>
      <label htmlFor={id}>{p.label || "Tax identifier"}</label>
      <input
        id={id}
        ref={input}
        onInvalid={() => touch(true)}
        name={p.name}
        disabled={p.disabled}
        value={v}
        onChange={(e) => set(e.target.value)}
        onBlur={() => touch(true)}
        placeholder="10, 12 or 13 digits"
        inputMode="numeric"
        aria-invalid={!!error}
        aria-describedby={error ? id + "-err" : undefined}
      />
      {error && (
        <small role="alert" id={id + "-err"}>
          {error}
        </small>
      )}
    </div>
  );
}
