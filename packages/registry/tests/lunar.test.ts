import { describe, expect, it } from "vitest";
import {
  gregorianToLunar,
  lunarToGregorian,
  vietnamDate,
  LUNAR_MAX,
  LUNAR_MIN,
} from "../src/lib/lunar";

describe("Vietnamese lunisolar calendar in UTC+7", () => {
  it.each([
    ["1985-01-21", 1985, 1, 1, false],
    ["2007-02-17", 2007, 1, 1, false],
    ["2023-02-20", 2023, 2, 1, false],
    ["2023-03-22", 2023, 2, 1, true],
    ["2023-04-19", 2023, 2, 29, true],
    ["2023-04-20", 2023, 3, 1, false],
    ["2024-09-17", 2024, 8, 15, false],
    ["2026-02-17", 2026, 1, 1, false],
    ["2033-12-22", 2033, 11, 1, true],
  ] as const)(
    "converts %s in both directions",
    (iso, year, month, day, leap) => {
      const expected = { year, month, day, leap };
      expect(gregorianToLunar(iso)).toEqual(expected);
      expect(lunarToGregorian(expected)).toBe(iso);
    },
  );

  it("round-trips every supported civil date including both bounds", () => {
    for (
      let time = Date.parse(LUNAR_MIN);
      time <= Date.parse(LUNAR_MAX);
      time += 86_400_000
    ) {
      const iso = new Date(time).toISOString().slice(0, 10);
      const result = lunarToGregorian(gregorianToLunar(iso));
      if (result !== iso) throw new Error("Round trip failed for " + iso);
    }
  });

  it.each(["1975-12-31", "2100-01-01", "2025-02-29", "2025-04-31", "2024-2-1"])(
    "rejects unsupported Gregorian input %s",
    (iso) => expect(() => gregorianToLunar(iso)).toThrow(RangeError),
  );

  it("rejects nonexistent leap months and impossible days", () => {
    expect(() =>
      lunarToGregorian({ year: 2024, month: 2, day: 1, leap: true }),
    ).toThrow(RangeError);
    expect(() =>
      lunarToGregorian({ year: 2023, month: 2, day: 30, leap: true }),
    ).toThrow(RangeError);
  });

  it("changes the local date at 17:00 UTC", () => {
    expect(vietnamDate(new Date("2026-02-16T16:59:59.999Z"))).toBe(
      "2026-02-16",
    );
    expect(vietnamDate(new Date("2026-02-16T17:00:00.000Z"))).toBe(
      "2026-02-17",
    );
  });
});
