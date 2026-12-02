"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Banknote,
  Phone,
  Landmark,
  MapPin,
  QrCode,
  FileDigit,
  CalendarDays,
  Search,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import { catalog, type Slug } from "@/lib/catalog";
import { Demo } from "./demos";
export const glyphs = {
  "currency-input": Banknote,
  "phone-input": Phone,
  "bank-selector": Landmark,
  "address-picker": MapPin,
  vietqr: QrCode,
  "tax-code-input": FileDigit,
  "lunar-date-picker": CalendarDays,
  "vietnamese-search": Search,
};
export function Gallery() {
  const [filter, set] = useState("Featured");
  const rows =
    filter === "Featured"
      ? catalog.slice(0, 3)
      : catalog.filter((r) => r[5] === filter);
  return (
    <>
      <div className="filterbar">
        <div className="filters" role="group" aria-label="Component categories">
          {["Featured", "Forms", "Finance", "Dates", "Search"].map((f, i) => (
            <button aria-pressed={f === filter} key={f} onClick={() => set(f)}>
              {i === 0 && <LayoutGrid size={13} />} {f}
            </button>
          ))}
        </div>
        <span className="live">
          <i />
          Live previews
        </span>
      </div>
      <div className="cards">
        {rows.map(([slug, name, , , , cat]) => {
          const Icon = glyphs[slug];
          return (
            <article className={"sample " + slug} key={slug}>
              <div className="cardtitle">
                <div className="glyph">
                  <Icon />
                </div>
                <div>
                  <h3>
                    <Link href={"/docs/components/" + slug}>{name}</Link>
                  </h3>
                  <span className="filepath">{slug}.tsx</span>
                </div>
              </div>
              <div className="sample-body">
                <Demo slug={slug} />
              </div>
              <div className="cardfoot">
                <span>{cat}</span>
                <Link href={"/docs/components/" + slug}>Docs ↗</Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
export function Playground() {
  const [slug, set] = useState<Slug>("currency-input");
  return (
    <div className="play">
      <aside>
        <h3>
          <SlidersHorizontal size={16} /> Components
        </h3>
        {catalog.map((r) => (
          <button
            key={r[0]}
            aria-pressed={slug === r[0]}
            onClick={() => set(r[0])}
          >
            {r[1]}
          </button>
        ))}
      </aside>
      <article>
        <h2>{catalog.find((r) => r[0] === slug)?.[1]}</h2>
        <div className="stage">
          <Demo key={slug} slug={slug} />
        </div>
        <Link className="under" href={"/docs/components/" + slug}>
          Component documentation
        </Link>
      </article>
    </div>
  );
}
