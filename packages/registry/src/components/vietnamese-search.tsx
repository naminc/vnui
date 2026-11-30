"use client";
import { useId } from "react";
import { matchRanges } from "../lib/search";
import { useValue, type ValueProps } from "../lib/state";
import "./styles.css";
export function VietnameseSearch(
  p: ValueProps<string> & { items: readonly string[]; fuzzy?: boolean },
) {
  const [v, set] = useValue(p, "");
  const id = useId();
  const results = p.items
    .map((text, i) => ({ text, i, r: matchRanges(text, v, p.fuzzy) }))
    .filter((x) => !v.trim() || x.r.length);
  return (
    <div className={"vn-field " + (p.className || "")}>
      <label htmlFor={id}>{p.label || "Search"}</label>
      <input
        type="search"
        id={id}
        name={p.name}
        disabled={p.disabled}
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <ul className="vn-matches">
        {results.map(({ text, i, r }) => {
          let at = 0;
          const chunks = r.map(([a, b]) => {
            const prev = text.slice(at, a);
            at = b;
            return (
              <span key={a}>
                {prev}
                <mark>{text.slice(a, b)}</mark>
              </span>
            );
          });
          return (
            <li key={i}>
              {chunks}
              {text.slice(at)}
            </li>
          );
        })}
      </ul>
      {!results.length && <small role="status">No matches</small>}
    </div>
  );
}
