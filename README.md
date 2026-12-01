# vn/ui

**Built for Vietnam. Made for developers.**

Beautiful, open-source UI components built for Vietnamese applications. Powered by React, TypeScript, and Tailwind CSS.

vn/ui copies editable React source, styles and the required local data into your app. The documentation and playground run those same components. Forms, search, date conversion and QR generation operate on the device.

## Run the project

Use Node.js 22.14 or newer with Corepack. On Node installations that omit Corepack, install the pinned pnpm version in package.json.

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm registry
pnpm dev
```

Open http://localhost:3000. English documentation starts at /docs and Vietnamese at /vi/docs. The production build exports static assets to apps/web/out. Canonical links, sitemap and registry homepage default to https://vnui.vercel.app; set SITE_URL to override the origin for another deployment.

## Install components in another app

The public package is `@naminc/vnui`; the installed CLI command is `vnui`. In a React 19 TypeScript app with CSS imports and an ES2020 or newer target, run:

```sh
npx @naminc/vnui@latest init
npx @naminc/vnui@latest add phone-input currency-input
npx @naminc/vnui@latest list
```

The CLI copies editable source into your project. Inspect `vnui.json` for the resolved installation path. Existing shadcn component aliases are read from `components.json` and resolved using `tsconfig.json`. Existing edited files require confirmation; `--overwrite` is the explicit automation flag.

Run the CLI from your app's root directory, or use `--cwd`. If you moved a pnpm app after installing dependencies, run `pnpm install` in its new location before using `add`; pnpm needs to rebuild links to its virtual store.

For local development from the workspace root:

```sh
pnpm registry
pnpm cli init --cwd ../my-react-app
pnpm cli add phone-input currency-input --cwd ../my-react-app
pnpm cli list
```

Alternatively, run `npm pack` in `packages/cli` after building the registry. Install the resulting archive as a dev dependency in the consumer, then run `npx --no-install vnui init` and `npx --no-install vnui add phone-input`.

The unscoped `vnui` name was rejected by npm because it is too similar to an existing package. Use the scoped package name in `npx` commands.

The npm package is built from `packages/cli`. For future releases, check `npm pack --dry-run` there, authenticate with npm and publish only with release approval. A published package version cannot be reused.

## Components

| Component         | What it does                                                                    |
| ----------------- | ------------------------------------------------------------------------------- |
| phone-input       | Formats domestic and +84 numbers, emits normalized E.164 when valid.            |
| currency-input    | Edits integer VND using bigint, digit grouping and range validation.            |
| address-picker    | Searches a versioned two-level directory and clears dependent selections.       |
| bank-selector     | Searches nine curated bank records or a supplied directory.                     |
| vietqr            | Encodes local NAPAS247 transfer instructions with CRC and PNG/SVG download.     |
| tax-code-input    | Validates organization, branch and personal identifier formats.                 |
| lunar-date-picker | Selects UTC+7 civil dates and displays the corresponding Vietnamese lunar date. |
| vietnamese-search | Normalizes Unicode, matches accents optionally and highlights original text.    |

## Usage

With the common @/* source alias and default component directory:

```tsx
"use client";
import { useState } from "react";
import { CurrencyInput } from "@/components/vnui/components/currency-input";

export function AmountField() {
  const [amount, setAmount] = useState<bigint | null>(1500000n);
  return <CurrencyInput value={amount} onValueChange={setAmount} min={0n} />;
}
```

Use defaultValue for an uncontrolled field. For React Hook Form, map Controller's field.value and field.onChange to value and onValueChange. Edit the copied source or customize the CSS variables --vn-input, --vn-ink, --vn-border and --vn-focus.

## Workspace

- apps/web — static Next.js App Router site, self-hosted Geist fonts, bilingual reference and playground.
- packages/registry — component source, pure utilities, local data and unit tests.
- packages/cli — source installer and generated bundled registry.
- scripts — registry build, calendar generator and local preview server.
- docs — provenance and coverage. See [third-party notices](THIRD_PARTY.md).
- tests — Playwright checks against the production export.

## Validation

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm e2e
```

The web dev and build scripts regenerate registry artifacts automatically. The public shadcn catalog is at https://vnui.vercel.app/r/registry.json, with items at `/r/<component>.json`. An initialized shadcn consumer can run `pnpm dlx shadcn@latest add https://vnui.vercel.app/r/phone-input.json`. For local development, use `http://localhost:3000/r/phone-input.json`.

## Coverage and contribution

The address snapshot covers 34 provincial and 3,321 commune-level units through 20 September 2026. Legacy three-level migration needs a separate crosswalk. The lunar table covers 1976–2099. Bank coverage is curated and extensible. Format validation and QR generation do not establish subscriber activity, taxpayer registration, account ownership or payment completion. See [the source profiles](docs/identifiers.md).

Read [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and [PLAN.md](PLAN.md) before changing source. Original code is [MIT licensed](LICENSE). Preserve embedded third-party notices when distributing source.
