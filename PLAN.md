# vn/ui delivery and release plan

This file records completed milestones and the remaining release gates. Work in the current checkout, preserve uncommitted changes, and rerun affected checks after edits.

## Implementation milestones

1. [x] Workspace: pnpm, strict TypeScript, ESLint, Prettier and static Next.js App Router.
2. [x] Design system: responsive monochrome site, theme, search, navigation and interactive gallery.
3. [x] Eight source-distributed components and tested local data and utilities.
4. [x] English and Vietnamese documentation, previews, API notes, playground and changelog.
5. [x] Registry and CLI with configuration detection, dependencies, aliases and overwrite safeguards.
6. [x] Unit and browser tests for core behavior, keyboard workflows and mobile layout.
7. [x] Static export, metadata, accessibility review and responsive layouts.
8. [x] Repository policies, license, attribution, contribution guide and CI.

## Release readiness audit — 2026-11-30

- [x] Inspected Git, workspace and toolchain. Branch `main` tracks `origin/main` at `https://github.com/naminc/vnui.git`. The checkout was clean before this audit. Node 22.14.0, pnpm 12.23.0 and npm 11.12.1 are available.
- [x] Reproduced and fixed missing static navigation RSC files in the production preview. The build now prepares 27 flattened navigation files so route prefetches return HTTP 200.
- [x] Reproduced a mobile documentation layout issue where copy controls obscured long commands. The code block now allocates separate space for the copy control and scrollable text.
- [x] Added package repository, issue tracker and public access metadata. Clarified local tarball installation and conditional post-publication commands in the package and project documentation.
- [x] Generated the registry catalog and all eight items. `npm pack --dry-run` contains 13 expected files, including the executable, license, README, catalog and eight item JSON files.
- [x] Installed a packed `vnui@0.1.0` archive in an independent React 19 / TypeScript 6 consumer, ran `init`, installed all eight components, and passed strict TypeScript checking.
- [x] Verified all public English and Vietnamese routes, documentation search, tabs, language switching, copy, theme, keyboard selection, address cascade, lunar leap month, currency precision, QR downloads and desktop/tablet/mobile overflow in Chromium.
- [x] Ran Prettier, ESLint, strict typecheck, 52 Vitest tests, Next.js production export of 32 pages, and 10 Playwright tests successfully. Reviewed production desktop and mobile screenshots; no browser console errors or failing local requests in sampled pages.
- [x] The official shadcn CLI installed Phone Input from the local HTTP registry into a custom aliased project, and strict TypeScript checking passed. A Vite consumer also built and rendered a tarball-installed Phone Input in Chromium without runtime errors.
- [x] Rechecked formatting, lint, typecheck, 52 unit tests and the 32-page production build after the CSS edit. The final Playwright run includes a copy-control overlap regression assertion.
- [x] Reviewed packed contents, generated files and sensitive patterns. The 13-file archive contains no build output or secrets. The final Git diff is checked before handoff.
- [x] A later `npm publish --dry-run` exposed npm 11's bin-path normalization warning. The CLI bin path now uses npm's normalized `bin.mjs` form. A second dry run had no metadata correction warning, and a newly packed tarball installed and ran `npx --no-install vnui list` successfully.
- [x] A real publish attempt for unscoped `vnui` returned npm E403: its name is too similar to the existing `vn-ui` package. The release package was renamed to `@naminc/vnui`, preserving the `vnui` executable. Public installation instructions now use the scoped name.
- [x] Scoped-package dry run contained 13 files. The new tarball installed into an independent project and ran `vnui list`. Formatting, lint, typecheck, 52 unit tests, a 32-page production build and 11 browser tests passed after the scoped-name update.
- [x] The maintainer published `@naminc/vnui@0.1.0`. After npm's processing delay, `npm view` returned version `0.1.0` with `latest` tag and `npm access get status` returned `public`. `npx --yes @naminc/vnui@latest list` listed all eight components from the public registry.
- [x] Public npm `init` and `add phone-input` succeeded in a new React/TypeScript project and strict TypeScript passed. Repository and site instructions now lead with the public package. Formatting, lint, 52 unit tests, strict typecheck, 32-page build and 11 Playwright tests passed after documentation changes.
- [x] Production site origin set to `https://vnui.vercel.app` after the owner deployed it. Before this fix, the live homepage returned HTTP 200 but `sitemap.xml` was empty. The rebuilt export now includes absolute canonical, sitemap, robots and registry homepage URLs. Formatting, lint, typecheck, 52 unit tests, 32-page build and 12 Playwright tests passed locally.
- [x] After deployment, canonical and sitemap were live, but `/r/registry.json` and item JSON initially returned HTTP 404. Generated registry files are Git-ignored, so the web app's own dev and build scripts now generate them before Next.js runs. The web-only build and all 12 Playwright tests passed locally. After deployment, the live catalog and all eight item URLs returned HTTP 200.
- [x] The official shadcn CLI installed Currency Input from the live HTTPS registry into a separate aliased TypeScript project; strict TypeScript checking passed.

## Patch release preparation — 2026-12-01

- [x] Downloaded `@naminc/vnui@0.1.0` and rebuilt the archive from commit `6826a43f28a8db2ba835ef83b86f70ae0e1432a0`. All 13 files matched after normalizing Windows line endings, including the embedded source contents of all eight registry items. Annotated tag `v0.1.0` points to that commit and is pushed to origin.
- [x] Verified the live homepage, 27-entry sitemap and eight-item registry at `https://vnui.vercel.app/`.
- [x] Prepared `@naminc/vnui@0.1.1` without publishing it. The 13-file dry run and tarball contain the executable `vnui`, MIT license, corrected README, package homepage and eight-item catalog with production homepage. An independent React/TypeScript consumer passed `list`, `init`, `add phone-input` and strict typecheck.
- [x] Ran frozen install, registry generation, formatting, lint, strict typecheck, 52 unit tests, 32-page production build and 12 Playwright tests. At this preparation stage, the website still advertised `v0.1.0` and the changelog marked `0.1.1` as Unreleased.
- [x] Commit and push the verified patch preparation. Request approval before npm publication.

## Publication gates

- The initial npm release is complete. Do not retry publication of `0.1.0`; future package changes require a new version and release approval. The rejected unscoped `vnui` name must not be retried.
- The `0.1.0` tarball contains the package README as it stood at publication, so its npm page still describes the release as pending and its bundled registry homepage is `http://localhost:3000`. The published `0.1.1` package corrects this metadata.
- The site is deployed at `https://vnui.vercel.app/`. Canonical URLs, sitemap, registry catalog and all eight registry items are live. `SITE_URL` can override the origin for another deployment.
- Manual screen reader and real-device Safari/Firefox audits, plus measured Lighthouse scores, remain outside the automated Chromium, Firefox and WebKit checks.
- Local data coverage and limits remain documented in `THIRD_PARTY.md` and the component documentation: 34 provincial and 3,321 commune-level units as of 2026-09-20, nine bundled banks, caller-supplied legacy crosswalks and a UTC+7 lunar table for 1976–2099.

## Validation commands

`pnpm install --frozen-lockfile`, `pnpm registry`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm e2e`. For a static preview, run `node scripts/preview.mjs`. For the package, run `npm pack --dry-run` in `packages/cli`.

## Repository hygiene audit — 2026-12-01

- [x] Reviewed tracked files, generated outputs and sensitive-file patterns. The 89 tracked files before this audit included no environment files, logs, tarballs, build output or secrets. The lockfile and address source are intentional tracked inputs.
- [x] Stopped tracking generated `apps/web/next-env.d.ts` and ignored local `.vercel/` metadata. Deleted the local declaration file once; `pnpm typecheck` regenerated it and strict TypeScript passed. Formatting, lint and the 32-page production build passed without reintroducing the file into Git.

## Component showcase alignment — 2026-12-01

- [x] Reproduced the nested inner border in the Bank Selector preview. The generic input selector overrode the composite entry rule, also affecting Phone Input and Currency Input. Scoped the inner-input rule so the outer entry owns the border and height; reviewed the rendered light theme and added a browser regression check for all three inputs.
- [x] Formatting, lint, typecheck, 52 unit tests, 32-page production build and 13 Playwright tests passed. A local 13-file `@naminc/vnui@0.1.1` pack dry run included the updated component source, but the actual npm `0.1.1` tarball was published earlier and contains the old selector. The live website and registry source have the fix; a future npm version is needed to distribute it through the package.

## Published release reconciliation — 2026-12-01

- [x] `npm view` confirmed `@naminc/vnui@0.1.1` with the `latest` dist-tag. Downloaded the published tarball and verified that its Bank Selector source predates the composite-input CSS fix.
- [x] Updated the website changelog and homepage release label to show the published `0.1.1`; the changelog identifies the later visual fix as Unreleased for npm.
- [x] Formatting, lint, strict typecheck, 52 unit tests, 32-page production build and 14 Playwright tests passed after the release-label update.

## VietQR documentation example — 2026-12-01

- [x] Replaced the `1500000n` BigInt literal in the VietQR preview code with the equivalent supported number literal. Currency Input examples retain BigInt because that component returns BigInt values. Formatting, lint, typecheck and the 32-page production build passed; the exported VietQR page contains no `1500000n` suffix.

## Patch release 0.1.2 preparation — 2026-12-01

- [x] Confirmed npm `latest` is `@naminc/vnui@0.1.1` and a version lookup for `0.1.2` returns no match at audit time. Set the CLI package version to `0.1.2` while the homepage continues to label `0.1.1` as the latest published version. The website and repository changelogs mark `0.1.2` as Unreleased.
- [x] Added guidance for moved pnpm projects to the repository and package READMEs. The earlier consumer at `D:\vnuitest` was absent during this audit, so its `node_modules` could not be repaired or retested in place.
- [x] `pnpm install --frozen-lockfile`, `pnpm registry`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, 52 unit tests, the 32-page production build and 14 Playwright tests passed.
- [x] `npm publish --dry-run --access public` produced a 13-file `@naminc/vnui@0.1.2` package with the executable, license, README, eight registry items and production homepage. The packed Bank Selector includes the corrected composite-input CSS selector.
- [x] Installed the actual tarball into a fresh pnpm React/TypeScript project. `vnui list` showed eight items, `init` resolved a shadcn alias, `add` installed all eight components and QR dependencies, and strict TypeScript passed. A Vite production build rendered Phone Input and VietQR through their normal source imports in Chromium with a QR image and no page errors.
- [x] Final diff and hygiene review found no tracked build output, archive, log, environment file or Next declaration. `git diff --check` passed. The prepared changes are ready to commit and push.
- [x] Published `@naminc/vnui@0.1.2` after explicit approval and npm browser 2FA. npm `latest` now resolves to `0.1.2`; the package is public. The downloaded 13-file tarball has SHA-1 `130ffe555e3bfd793f2a725d20d40f5cecdfb75c`, matching the dry run, and includes the corrected Bank Selector CSS. Public `npx @naminc/vnui@0.1.2 list` returns all eight items.
- [x] Updated the repository and website changelogs plus the homepage release label. Frozen install, registry generation, formatting, lint, typecheck, 52 unit tests, 32-page static build and 14 Playwright tests passed. The live homepage and changelog show `0.1.2`.
- [x] Annotated tag `v0.1.2` points to release commit `671d82ebb4234b295423f78964fd5bf8c6ab7b09` and is pushed to origin. A pack dry run at that commit has SHA-1 `130ffe555e3bfd793f2a725d20d40f5cecdfb75c`, equal to the public npm tarball.

## GitHub link — 2026-12-01

- [x] Added a direct `https://github.com/naminc/vnui` link to the header and footer without a star count or third-party logo asset. The header link has an accessible label and opens in a new tab.
- [x] Formatting, lint, typecheck, the 32-page production build and 14 Playwright tests passed. Reviewed header and footer screenshots at 375px; the page has no horizontal overflow.

## Documentation language switch — 2026-12-01

- [x] Replaced two disconnected outline links with a compact segmented language control in the docs sidebar. The current locale has a clear monochrome state and `aria-current="page"` while both links retain their language attributes and route behavior.
- [x] Formatting, lint, typecheck, 32-page production build and 14 Playwright tests passed. Reviewed desktop light/dark and 375px mobile screenshots; no horizontal overflow.
- [x] Reduced the segmented control to its content width after mobile review. At a 375px viewport it measures 134px wide and 34px high; light/dark screenshots and all 14 browser tests passed without horizontal overflow.
- [x] Moved the switch from the collapsible sidebar to the global header on documentation routes only, using compact EN/VI labels while preserving the current document path. On narrow documentation headers, GitHub remains in the mobile menu and footer. Reviewed 320, 375, 621 and 768px headers; fixed a 621px overflow by hiding the header GitHub link below 701px. Formatting, lint, typecheck, 32-page build and 14 Playwright tests passed.

## Consumer and cross-browser audit — 2026-12-02

- [x] Started from a clean `main` checkout tracking `origin/main`; npm `latest` resolved to `@naminc/vnui@0.1.2`. Installed that public version into a fresh React 19 / TypeScript 7.0.2 consumer. `vnui list` worked, but `vnui init` failed because TypeScript 7 no longer exports `getParsedCommandLineOfConfigFile` from its JavaScript entry point.
- [x] Added a CLI fallback that resolves aliases and inherited tsconfig paths when the TypeScript parser API is unavailable. Added a TypeScript 7 regression fixture. Prepared the fix as `0.1.3` without publishing; the website still labels `0.1.2` as the latest published version.
- [x] A Vite 8 consumer with all eight installed components passed strict TypeScript and production build. A React Hook Form `Controller` integration submitted the expected phone value, `bigint` amount and bank BIN in Chromium; VietQR rendered locally with no page error. Next.js 16.4.6 App Router also built a static consumer page containing the same component form.
- [x] `npm pack --dry-run` for `0.1.3` contained the expected 13 files. Installed the packed tarball into a second independent React/TypeScript 7 project with a shadcn alias inherited from `tsconfig.base.json`; `list`, `init`, all eight `add` items and strict TypeScript passed. The CLI installed QR dependencies automatically.
- [x] Expanded Playwright and CI to Chromium, Firefox and WebKit. Made the route sweep isolate each page to avoid test-created WebKit prefetch cancellation errors, and waited for React hydration before testing controls in the static export. Added a keyboard test for search focus, Escape and documentation tabs. All 45 browser tests passed across the three engines. Full-page 375px screenshots had no horizontal overflow in any engine; the WebKit mobile homepage was visually reviewed.
- [x] Frozen install, formatting, lint, typecheck, 53 unit tests and the 32-page static production build passed. `git diff --check` passed. No generated registry payload, archive or Next output was added to Git.
- [x] Rechecked the deployed homepage, sitemap, registry catalog and lunar picker page; each returned HTTP 200. npm still reports `0.1.2` as the latest public package.
- [ ] Manual screen reader and physical-device browser checks, plus Lighthouse measurements, remain to be done.

## Patch release 0.1.3 — 2026-12-02

- [x] CI `Validate` succeeded for commit `73a9f612db8d3f948ccc4ef995de2c47ad69e4de`. `npm publish --dry-run --access public` contained the expected 13 files and SHA-1 `8addcc1cb07b88a059363274deca93d17e07cf82`.
- [x] Published `@naminc/vnui@0.1.3` after explicit approval and npm browser authentication. npm `latest` resolves to `0.1.3`, its public tarball SHA-1 matches the dry run, and `npx --yes @naminc/vnui@0.1.3 list` returns all eight items.
- [x] Installed the public npm package in a fresh pnpm React/TypeScript 7 project with an inherited shadcn alias. `vnui init`, `vnui add phone-input` and strict TypeScript passed.
- [x] Annotated tag `v0.1.3` points to release commit `73a9f612db8d3f948ccc4ef995de2c47ad69e4de` and is pushed to origin. The repository and website changelogs, homepage release label and local tarball example now show the published version.
- [x] After the release-label update, formatting, lint, typecheck, 53 unit tests, the 32-page production build and all 45 Playwright tests across Chromium, Firefox and WebKit passed.

## Consumer-first documentation — 2026-12-02

- [x] Reordered the project and npm package READMEs around installing source into an existing app. The public `@naminc/vnui` commands, React import and render example, React Hook Form example, component links and validation limits are presented before contributor setup. The package remains a CLI, not a runtime component import.
- [x] Reworked the landing page and English/Vietnamese Installation pages into `init` → `add` → import/use steps. Documented actual React/TypeScript requirements, optional Tailwind/shadcn setup, the `vnui.json` destination, source customization and overwrite behavior. Each of the eight component pages now states the install command, principal props, error or empty feedback and accessibility behavior.
- [x] Installed the public `@naminc/vnui@0.1.3` package in an independent React 19 / TypeScript 7 app. `vnui init`, `add phone-input`, both documented TypeScript examples, Vite build and a Chromium input interaction succeeded. No repository clone was needed for the consumer.
- [x] Frozen workspace install, eight-item registry generation, formatting, lint, typecheck, 53 unit tests and the 32-page static production build passed. Desktop and 375px mobile screenshots of the homepage and English/Vietnamese Installation pages were reviewed; sampled pages had no horizontal overflow. The browser suite was extended to check the consumer CTAs, copy control and all component pages.
- [x] All 48 Playwright checks passed across Chromium, Firefox and WebKit, including the full route sweep, mobile overflow, installation flow and copy controls. The first expanded run exceeded the Firefox route sweep's 120-second test limit; increasing that sweep to 240 seconds allowed the same assertions to finish. The contribution guide returned HTTP 200 from the static preview. Final `git diff --check` passed and no generated build or registry output is tracked.
- [x] The consumer-first documentation is visible on the public website. The npm README caught up in release `0.1.4`; component code was not republished with changes. Manual screen reader and physical-device checks remain open.

## Introduction spacing correction — 2026-12-02

- [x] Reproduced the adjacent borders between the introductory install command and the documentation link cards. Added 20px of space to this specific document layout.
- [x] Reviewed 1440px desktop and 375px mobile screenshots of the production export. The new geometry regression check passed in Chromium, Firefox and WebKit for both English and Vietnamese introductions.

## Patch release 0.1.4 preparation — 2026-12-02

- [x] Confirmed npm `latest` is `@naminc/vnui@0.1.3`; a lookup for `0.1.4` returned no match at preparation time. The deployed English introduction and Installation pages returned HTTP 200 with the consumer-first instructions.
- [x] Set the CLI package version to `0.1.4` and kept the website release label at the published `0.1.3`. The Unreleased changelog identifies `0.1.4` as prepared, not published.
- [x] `npm publish --dry-run --access public` and `npm pack` produced the same 13-file archive with SHA-1 `365d9dddc873218ee43c91f87bfbd4e66bafb6c7`. It includes the MIT license, executable `vnui`, updated package README, eight registry items and a catalog whose homepage is `https://vnui.vercel.app`.
- [x] Compared the prepared tarball against the public `0.1.3` archive: only `package.json` and `README.md` differ. Component payloads, registry catalog and CLI behavior are byte-identical.
- [x] Installed the packed `0.1.4` archive into a new React 19 / TypeScript 7 / Vite 8 app. `vnui list`, `init`, `add phone-input` and the documented import passed TypeScript and production build. Chromium rendered the field, formatted a synthetic input as `0912 345 678`, and reported no page error.
- [x] `pnpm install --frozen-lockfile`, `pnpm registry`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, 53 unit tests, the 32-page production build and all 51 Playwright tests across Chromium, Firefox and WebKit passed.
- [x] Committed and pushed the preparation as `6b8c15790ca15cff2f78360d10b63409b79a2b82`; GitHub Actions `Validate` completed successfully for that commit. This follow-up note changes only PLAN.md and does not change the verified tarball.
- [x] After explicit approval and npm browser authentication, published `@naminc/vnui@0.1.4`. The downloaded public tarball SHA-1 is `365d9dddc873218ee43c91f87bfbd4e66bafb6c7`, equal to the prepared archive. npm `latest` resolves to `0.1.4`, access is public, and `npx --yes @naminc/vnui@0.1.4 list` shows all eight components.
- [x] Annotated tag `v0.1.4` points to release source commit `693b097734eb29462efdc5916cf8cf5102a357cc` and is pushed to origin. The repository and website changelogs plus homepage release label now identify the published version.
- [x] After the release-label updates, formatting, lint, typecheck, 53 unit tests, the 32-page production build and all 51 Playwright tests across Chromium, Firefox and WebKit passed. Final diff and generated-file review found no tracked build output or archive.
- [ ] Manual screen reader, physical-device and Lighthouse checks remain open.

## Accessibility and performance audit — 2026-12-02

- [x] Audited the deployed `@naminc/vnui@0.1.4` site and a local static production export. Two Lighthouse runs per mobile/desktop profile on the homepage, Installation, Phone Input and VietQR were recorded for production and local before/after builds in `docs/accessibility-audit-2026-12-02.md`. Lighthouse accessibility and SEO were 100 in every run; variable mobile performance scores do not establish an overall speed improvement.
- [x] Fixed the exported Vietnamese pages' incorrect root language, accessible-name mismatches, keyboard access to scrollable code, and Escape handling in the mobile menu. Added a status announcement for empty search results, grouped category filters, and preloaded the homepage hero SVG. Added browser regressions for language and menu/code keyboard behavior.
- [x] Scanned 60 route/viewport/theme states with axe before and after: 126 label-name and 34 scroll-region affected nodes before, zero reported violations after. A separate 64-state sweep of all eight previews at 320/375/768/1440px in both themes found no runtime errors or horizontal overflow. Four before/after screenshot pairs were visually reviewed and byte-identical.
- [ ] NVDA, physical iOS/Android browsers, actual browser zoom, and post-deployment Lighthouse remain to be checked. Automated results do not prove complete WCAG 2.2 AA conformance.
- [x] Final validation: `pnpm install --frozen-lockfile`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` (53 passed), `pnpm build` (32 static pages, 12 Vietnamese HTML pages localized) and `pnpm e2e` (54 passed across Chromium, Firefox and WebKit). The initial formatting check identified two newly written files; Prettier fixed them and the repeated check passed.

## Public CLI consumer installation audit — 2026-12-02

- [x] Tested public `@naminc/vnui@0.1.4` in fresh Vite/React/TypeScript apps with npm, Yarn and Bun, and a fresh Next.js App Router app with pnpm. `list`, `init`, `add`, default and shadcn custom aliases, automatic VietQR dependencies, TypeScript and production builds passed. npm Vite installed all eight components. Details are in `docs/consumer-install-audit-2026-12-02.md`.
- [x] Verified an edited component blocks a multi-item noninteractive install before other files are written. Interactive `n` preserved it, interactive `y` and explicit `--overwrite` replaced it. Repeated `init` preserved `vnui.json`.
- [x] Found public `0.1.4` includes vulnerable `cross-spawn@7.0.6` on Windows. Prepared unpublished `0.1.5` with patched `7.1.0`. A 13-file local tarball installed in another clean Vite app; `init`, `add vietqr`, typecheck, build and Chromium QR render passed, and `npm audit` reported zero vulnerabilities. Publishing remains unapproved.
- [x] After the patch, frozen install, formatting, lint, typecheck, 53 unit tests, the 32-page static build and all 54 Playwright checks across Chromium, Firefox and WebKit passed. The website release label remains at public `0.1.4`.
- [x] After explicit release approval and npm browser authentication, published `@naminc/vnui@0.1.5`. npm `latest` resolves to `0.1.5`; the public SHA-1 `bb1749f1c333e95b2a8919e6c39410ce35fdbca8` matches the prepared 13-file archive, and public `npx @naminc/vnui@0.1.5 list` returns eight items. Annotated tag `v0.1.5` points to source commit `d59c70e1aa5ce73cf059b0778dee71366100ad81` and is pushed to origin. The website release label and both changelogs now show the published version.
- [x] Installed the public `0.1.5` package in the independent Vite consumer: it resolved patched `cross-spawn@7.1.0`, built successfully and `npm audit` reported zero vulnerabilities. Release-label follow-up passed formatting, lint, typecheck, 53 unit tests, the 32-page static build and 54 Playwright tests across three engines. One concurrent unit-test run hit its 5-second CLI test timeout while lint/typecheck were busy; a standalone rerun passed all 53 in 2.55 seconds.

## README presentation — 2026-12-06

- [x] Added verified npm, CI, Node.js, React, TypeScript, website-stack and MIT badges to the repository README. Clarified that `@naminc/vnui` installs source, added a concise feature summary and kept the consumer quick start ahead of maintainer instructions.
- [x] All seven badge images returned HTTP 200. `pnpm format:check` and `git diff --check` passed. This documentation-only change did not alter component or CLI behavior.
