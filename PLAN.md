# vn/ui delivery plan

The checkout was empty, with no Git remote or package configuration. Use this file as the handoff record. Start at the first unchecked milestone and rerun its verification before moving on.

1. [x] Workspace. Initialize Git, pnpm workspaces, strict TypeScript, lint, formatting and static Next.js configuration. Accept when dependencies resolve and the local toolchain starts.
2. [x] Design system and home. Build the monochrome navigation, responsive hero, editable component gallery, theme, search, contribution links and footer. Accept when navigation and controls have real destinations.
3. [x] Components and local data. Separate typed React controls from pure logic. Verify bank and administrative sources, calendar fixtures, QR checksum and identifier rules. Document coverage and supported inputs.
4. [x] Documentation. Generate English and Vietnamese pages, examples, props, installation instructions and links for each component. Add a playground and changelog. Check static paths.
5. [x] Distribution. Package the same sources into the CLI and shadcn registry documents. Verify initialization, dependency resolution, alias handling, collisions and consumer imports.
6. [x] Tests and accessibility. Run unit and integration tests. Exercise dialogs, keyboard navigation, mobile layout, copy actions and validation in Chromium.
7. [x] Performance and responsive review. Check exported routes, self-hosted fonts, lazy demos and narrow viewport overflow.
8. [x] Repository and CI. Add MIT license, attribution, policies, templates, contributor and setup instructions. Verify workflows use checked-in scripts.
9. [x] Release checks. Run formatting, lint, typecheck, Vitest, production build, Playwright and packed CLI installation.
10. [x] Handoff. Review remaining limitations, record actual results, leave the site runnable locally. Public release and deployment require separate authorization.

## Progress

- Inspection complete. Windows, Node 22.14 and Corepack available. No existing files to migrate.
- Workspace installed with pnpm 12.23.0. Initial production export produced 32 static pages. Source utilities and CLI integration passed 51 Vitest cases. Chromium passed all six desktop/mobile workflow tests. Subsequent checks below cover the final changes.

## Final verification · 2026-11-30

- All ten milestones are complete in the local checkout. Continue from the existing files. There is no configured Git remote, production domain, npm publication or external deployment.
- Prettier, ESLint and strict TypeScript passed. Vitest passed 52 cases. Playwright passed nine tests against the production export, including mobile navigation, copy, native validation, large monetary amounts, leap month input, local QR downloads and bilingual documentation.
- Next.js exported 32 pages and metadata endpoints. The development server returned HTTP 200, and the static preview served the English and Vietnamese docs, registry, contribution guide, license and sitemap. Leave SITE_URL unset for local builds or set it to the actual production origin before building public artifacts.
- Packed vnui@0.1.0 with npm pack and installed the archive in an independent React 19 / TypeScript 6 project. All eight copied components compiled with strict settings. The CLI installed the QR dependencies. A first consumer test exposed a missing CSS declaration, now included by the registry builder. The official shadcn CLI also installed Phone Input from the local registry into a custom aliased directory and its sources compiled.
- Reviewed desktop and mobile screenshots. Chromium covers the automated browser workflows. A manual screen reader audit, Safari/Firefox device checks and Lighthouse scoring remain separate release activities.
- Data bounds: 34 provincial and 3,321 commune-level units as of 2026-09-20, nine bundled bank records, caller-supplied historical address crosswalks and a UTC+7 lunar table for 1976–2099. Provenance is in docs/.
- Resume local development with pnpm install --frozen-lockfile and pnpm dev. Regenerate payloads with pnpm registry after source edits. For a static preview use pnpm build and node scripts/preview.mjs. Recheck npm ownership and availability, configure the real repository/domain and obtain explicit release authorization before publication.
