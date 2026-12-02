# Accessibility and performance audit — 2026-12-02

Scope: deployed `https://vnui.vercel.app/` at public package version `@naminc/vnui@0.1.4`, plus the local static production export at `http://127.0.0.1:4188/`. The audit covered the homepage, English and Vietnamese Installation, component directory, playground, changelog, and all eight component documentation previews. No package release or deployment was made during this audit.

## Reproducible findings and fixes

| Impact | URL and viewport                          | Reproduction / observed before                                                                                                 | Expected / fix                                                                                                                                                            |
| ------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High   | `/vi/docs/installation/`, any viewport    | View source: `<html lang="en">` around Vietnamese documentation. Assistive technology would select English pronunciation.      | Static Vietnamese pages now export `lang="vi"`; client navigation also updates the root language. English pages remain `en`.                                              |
| Medium | `/`, `/docs/`, 375px and 1440px           | axe `label-content-name-mismatch` on the visible search, language and other controls; 126 nodes across 54 of 60 tested states. | Accessible names include visible labels, and contextual labels use the page language. The same 60-state scan reports zero violations.                                     |
| Medium | Component documentation, 375px and 1440px | Overflowing code examples could not receive keyboard focus; axe `scrollable-region-focusable` on 34 nodes across 20 states.    | Code `<pre>` elements receive keyboard focus and can scroll with keys.                                                                                                    |
| Medium | `/docs/`, 375px                           | Open the mobile menu, focus a menu link, press Escape: the menu remained open.                                                 | Escape closes it and returns focus to the menu button. A browser regression test covers this.                                                                             |
| Low    | `/`, mobile and desktop                   | Lighthouse reported the hero's CSS background SVG as neither discoverable nor priority hinted for LCP.                         | The homepage preloads that local image with high fetch priority. The exported HTML contains exactly one preload; Lighthouse's LCP discovery diagnostic now recognizes it. |

The search empty state is now announced as a status message, and the category filter has an accessible group. No visual restyling was needed. Four before/after screenshot pairs (homepage desktop dark and mobile light, Vietnamese Installation mobile light, Phone Input tablet dark) were reviewed; each pair was byte-identical after the semantic changes.

## Automated coverage

- axe-core 4.14.1 was injected into Chromium on 15 routes at 375px and 1440px in both light and dark themes: 60 states before and after. Before: the two violation types above. After: zero reported violations, runtime errors or horizontal overflows.
- A second Chromium sweep covered eight component previews at 320px, 375px, 768px and 1440px in both themes: 64 states. Each preview was present, with no runtime errors or horizontal overflow. Reduced-motion mode yielded `scroll-behavior: auto` in each state.
- Playwright's Chromium, Firefox and WebKit suite covers route navigation, keyboard search, tabs, copy, dropdowns, mobile menu, theme and the new language and Escape regressions. Browser-engine simulation is not a physical-device test.
- The sampled production and local pages returned no failing requests or browser console errors. Automated checks cannot establish full WCAG 2.2 AA conformance; [W3C's evaluation guidance](https://www.w3.org/WAI/test-evaluate/) calls for human review as well.

## Lighthouse measurements

Lighthouse 12.8.2 / Chrome 158, 2026-12-02 (Asia/Saigon). Two runs per URL per profile, with the CLI default mobile profile and `--preset=desktop`; scores are shown as run 1 / run 2. Routes are `/`, `/docs/installation/`, `/docs/components/phone-input/` and `/docs/components/vietqr/`, in that order. All 48 reports scored **100 accessibility and 100 SEO**. This is a tool score, not a WCAG certification.

| Site/profile                             |     Home | Installation | Phone Input |    VietQR |
| ---------------------------------------- | -------: | -----------: | ----------: | --------: |
| Production mobile, baseline performance  |  91 / 71 |      95 / 93 |     85 / 94 |   87 / 79 |
| Production desktop, baseline performance | 100 / 89 |     94 / 100 |   100 / 100 | 100 / 100 |
| Local export mobile, before              |  74 / 77 |      59 / 75 |     70 / 68 |   50 / 47 |
| Local export mobile, after               |  76 / 47 |      78 / 52 |     76 / 40 |   56 / 50 |
| Local export desktop, before             |  66 / 99 |      98 / 98 |     99 / 98 |   98 / 98 |
| Local export desktop, after              |  98 / 98 |      98 / 98 |     98 / 98 |   97 / 98 |

Production mobile LCP was 2.70/2.90s on the homepage, 2.49/2.53s on Installation, 2.80/2.64s on Phone Input, and 3.05/3.26s on VietQR. Production CLS was zero except one VietQR mobile run at 0.00054; desktop VietQR was 0.00777. Local homepage mobile LCP was 5.40/5.29s before and 5.27/5.93s after, while TBT ranged from 170ms to 2410ms. Local static preview does not provide production asset compression, and the mobile score variance is too large to claim an overall performance improvement. Only the LCP resource-discovery issue has a verified causal fix. Post-deploy production measurements remain open because this task does not authorize deployment.

Reproduce with `pnpm build`, `node scripts/preview.mjs 4188`, and [Lighthouse CLI](https://github.com/GoogleChrome/lighthouse/blob/main/readme.md), for example `npx lighthouse http://127.0.0.1:4188/ --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=report.json`; repeat with `--preset=desktop` and for each route. Lighthouse scores vary with machine load and network conditions.

## Remaining manual checks

NVDA was not available in this environment, and no physical iOS Safari or Android Chrome device was accessible. Screen-reader speech, physical touch targets, real 200% browser zoom, and device-specific behavior therefore remain unverified. The 320px/375px responsive sweep and keyboard browser tests provide partial evidence only. Review these manually before asserting WCAG 2.2 AA conformance.
