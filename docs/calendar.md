# Vietnamese lunisolar calendar

The picker accepts Gregorian civil dates from 1976-01-01 through 2099-12-31. The conversion functions use Vietnam's modern UTC+07:00 time zone. Month numbers run from 1 through 12. A leap month repeats the preceding number and carries `leap: true`. Historical regional calendar conventions before 1976 fall outside the supported range.

## How the year table is built

vn/ui computes month starts from astronomical new moons. The day containing each December solstice belongs to month 11. When the interval between consecutive solstice months contains thirteen months, the first month without a principal solar term repeats the preceding month number. A principal term occurs whenever the Sun crosses another 30 degrees of ecliptic longitude. The calculation compares local civil dates for both events. [Calendrical's Vietnam calendar and reference meridian](https://calendrical.hexdocs.pm/2.2.0/Calendrical.Vietnamese.html)

The checked-in table was generated on 2026-11-30 with Don Cross's MIT-licensed Astronomy Engine 2.1.19. Only the resulting month lengths and new-year dates ship with the component. The calculations and table are reproducible, and future astronomical predictions may change near a midnight boundary if models or time-zone rules change. [Astronomy Engine](https://github.com/cosinekitty/astronomy)

To regenerate, choose an empty temporary directory outside the repository. Pass the same directory path to both commands from the repository root.

```sh
npm install --prefix <temporary-directory> --ignore-scripts astronomy-engine@2.1.19
node scripts/generate-lunar.mjs <temporary-directory>
```

Fixtures cover the Vietnamese Tết dates that differed from China's in 1985 and 2007, the repeated second lunar month in 2023, the 2026 new year and the late leap month in 2033. Additional checks cover impossible dates, Vietnam midnight, and a round trip for every supported civil day. [Calendrical reference dates](https://calendrical.hexdocs.pm/2.2.0/Calendrical.Vietnamese.html) · [Viet Nam Government Portal, first day of Tết 2026](https://en.baochinhphu.vn/hcmc-to-stage-fireworks-at-17-locations-to-welcome-lunar-new-year-2026-111260202154102605.htm)
