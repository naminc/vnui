// One-time maintenance tool. See docs/calendar.md for the optional dependency.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const require = createRequire(resolve(process.argv[2] || ".", "package.json"));
const {
  SearchMoonPhase,
  SearchSunLongitude,
  Seasons,
} = require("astronomy-engine");
const dayMs = 86_400_000;
const civilDay = (time) =>
  Math.floor((time.date.valueOf() + 7 * 3_600_000) / dayMs);
const iso = (day) => new Date(day * dayMs).toISOString().slice(0, 10);

// Calendar rules compare civil days, even when two events occur on the same day.
const moons = [];
let searchFrom = new Date("1973-10-01T00:00:00Z");
while (searchFrom.getUTCFullYear() <= 2101) {
  const moon = SearchMoonPhase(0, searchFrom, 35);
  if (!moon) throw new Error("Could not find the next new moon");
  moons.push(civilDay(moon));
  searchFrom = new Date(moon.date.valueOf() + 25 * dayMs);
}

const years = new Map();
for (let year = 1973; year <= 2100; year++) {
  const solstice = Seasons(year).dec_solstice;
  const nextSolstice = Seasons(year + 1).dec_solstice;
  const first = moons.findLastIndex((day) => day <= civilDay(solstice));
  const last = moons.findLastIndex((day) => day <= civilDay(nextSolstice));
  const total = last - first;
  if (![12, 13].includes(total))
    throw new Error("Unexpected solstice interval");
  const terms = [civilDay(solstice)];
  let term = solstice;
  for (let n = 1; n <= 11; n++) {
    term = SearchSunLongitude((270 + 30 * n) % 360, term.AddDays(24), 12);
    if (!term) throw new Error("Solar term calculation failed");
    terms.push(civilDay(term));
  }
  let month = 11;
  let lunarYear = year;
  let leapAssigned = false;
  for (let i = first; i < last; i++) {
    const start = moons[i];
    const end = moons[i + 1];
    const leap =
      total === 13 &&
      !leapAssigned &&
      !terms.some((day) => day >= start && day < end);
    if (leap) leapAssigned = true;
    else if (i !== first) month = (month % 12) + 1;
    if (month === 1 && !leap) {
      lunarYear = year + 1;
      years.set(lunarYear, { tet: iso(start), months: [] });
    }
    const row = years.get(lunarYear);
    const length = end - start;
    if (length !== 29 && length !== 30)
      throw new Error("Unexpected month length");
    row?.months.push(leap ? -length : length);
  }
  if (total === 13 && !leapAssigned) throw new Error("Missing leap month");
}

const rows = [];
for (let year = 1975; year <= 2099; year++) {
  const { tet, months } = years.get(year);
  const days = months.reduce((sum, length) => sum + Math.abs(length), 0);
  if (Date.parse(tet) + days * dayMs !== Date.parse(years.get(year + 1).tet)) {
    throw new Error("Month lengths do not span consecutive lunar new years");
  }
  rows.push("  " + year + ': ["' + tet + '", [' + months.join(", ") + "]],");
}
const output = new URL(
  "../packages/registry/src/lib/lunar.ts",
  import.meta.url,
);
const original = readFileSync(output, "utf8");
const block = rows.join("\n");
const updated = original.replace(
  /(\/\/ BEGIN YEARS\r?\n)[\s\S]*?(\r?\n\s*\/\/ END YEARS)/,
  "$1" + block + "$2",
);
if (!updated.includes(block)) throw new Error("Lunar table markers missing");
writeFileSync(output, updated);
