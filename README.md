# vn/ui

[![npm version](https://img.shields.io/npm/v/%40naminc%2Fvnui?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/@naminc/vnui)
[![Validate](https://github.com/naminc/vnui/actions/workflows/check.yml/badge.svg)](https://github.com/naminc/vnui/actions/workflows/check.yml)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A522.14-43853D?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Website](https://img.shields.io/badge/Website-Next.js%2016-111111?style=flat-square&logo=next.js&logoColor=white)](https://vnui.vercel.app/)
[![License](https://img.shields.io/badge/License-MIT-0A7?style=flat-square)](LICENSE)

**Built for Vietnam. Made for developers.**

Beautiful, open-source React components for Vietnamese applications. Install only the components you need and edit the source in your own project. The `@naminc/vnui` package provides the `vnui` CLI and component registry; **it is a source installer, not a runtime component package**.

[Website](https://vnui.vercel.app/) · [Documentation](https://vnui.vercel.app/docs/) · [Components](https://vnui.vercel.app/docs/components/) · [Tiếng Việt](https://vnui.vercel.app/vi/docs/)

### Why vn/ui?

- **Own the source.** The CLI copies typed components, helpers, CSS and local data into your app. Import from those files and customize them directly.
- **Built for Vietnamese flows.** Phone numbers, VND amounts, addresses, banks, VietQR, tax codes, lunar dates and accent-insensitive search.
- **Local first.** Components do not need an API key, account, database or request to a payment service to perform their core functions.

## Requirements

Use an existing React 19 and TypeScript project that supports CSS imports and targets ES2020 or newer. The CLI requires Node.js 22.14 or newer. Tailwind CSS and shadcn/ui are optional; installed components include their own CSS. Run the commands from your app's root directory.

## Quick start

1. Initialize the installation path and add a component:

   ```sh
   npx @naminc/vnui@latest init
   npx @naminc/vnui@latest add phone-input
   ```

2. In a project with `src/App.tsx` and the default installation path, import the copied source and render it:

   ```tsx
   import { useState } from "react";
   import { PhoneInput } from "./components/vnui/components/phone-input";

   export function App() {
     const [phone, setPhone] = useState("");

     return <PhoneInput value={phone} onValueChange={setPhone} />;
   }
   ```

3. Start your app. The field formats the entered number as you type.

`vnui init` writes `vnui.json` with the resolved source directory. The import above assumes the default `src/components/vnui` directory; adjust it if `vnui.json` points elsewhere. In a Next.js App Router client component, add `"use client";` as the first line. If your project has an `@/*` alias, you may instead import from `@/components/vnui/components/phone-input` when that matches your configured path.

Run `npx @naminc/vnui@latest list` to see all available names. Use `add` again to install another component. You can edit the installed TypeScript and CSS directly.

## Components

| Component                                                                       | Use                                                                       |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [Phone Input](https://vnui.vercel.app/docs/components/phone-input/)             | Format domestic and `+84` numbers and emit a normalized value when valid. |
| [Currency Input](https://vnui.vercel.app/docs/components/currency-input/)       | Edit whole VND amounts as `bigint` with grouping and range validation.    |
| [Address Picker](https://vnui.vercel.app/docs/components/address-picker/)       | Search provinces and wards in a versioned local directory.                |
| [Bank Selector](https://vnui.vercel.app/docs/components/bank-selector/)         | Search the bundled bank list or supply your own entries.                  |
| [VietQR](https://vnui.vercel.app/docs/components/vietqr/)                       | Generate transfer instructions locally and download PNG or SVG.           |
| [Tax Code Input](https://vnui.vercel.app/docs/components/tax-code-input/)       | Check documented identifier formats.                                      |
| [Lunar Date Picker](https://vnui.vercel.app/docs/components/lunar-date-picker/) | Convert dates in Vietnam time, including leap months.                     |
| [Vietnamese Search](https://vnui.vercel.app/docs/components/vietnamese-search/) | Match Vietnamese text with or without accents.                            |

## Forms and styling

Most fields accept `defaultValue` for standalone use, or `value` and `onValueChange` for controlled use. For React Hook Form, install `react-hook-form` in your app and connect its `Controller` to those props:

```tsx
import { Controller, useForm } from "react-hook-form";
import { PhoneInput } from "./components/vnui/components/phone-input";

export function PhoneForm({ onSubmit }: { onSubmit: (phone: string) => void }) {
  const { control, handleSubmit } = useForm<{ phone: string }>({
    defaultValues: { phone: "" },
  });

  return (
    <form onSubmit={handleSubmit(({ phone }) => onSubmit(phone))}>
      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <PhoneInput
            name={field.name}
            value={field.value}
            onValueChange={field.onChange}
            onBlur={field.onBlur}
            ref={field.ref}
          />
        )}
      />
      <button type="submit">Save</button>
    </form>
  );
}
```

Use synthetic data in examples and avoid logging real phone or payment details. For Next.js App Router, put `"use client";` at the top of this form file. Edit the installed stylesheet or set its `--vn-input`, `--vn-ink`, `--vn-border` and `--vn-focus` CSS variables.

The CLI reads TypeScript aliases and an optional shadcn `components.json`. It does not silently overwrite edited files: confirm interactively or use `--overwrite` only when replacement is intentional. Pass `--cwd` to target a different app directory. If a pnpm project was moved after installing dependencies, run `pnpm install` at its new location before `vnui add`.

## Data and validation limits

The address snapshot covers 34 provincial and 3,321 commune-level units through 20 September 2026. Historical three-level addresses need a separate crosswalk. The lunar table covers 1976–2099. The bundled bank list has nine curated entries and accepts custom entries. See [dataset and third-party notices](THIRD_PARTY.md) and [identifier sources](docs/identifiers.md).

Phone and tax validation check formats; they do not establish subscriber activity or taxpayer registration. VietQR creates payment instructions; it does not verify an account owner or a completed transfer. Keep account numbers and other personal data out of logs and examples.

## Develop vn/ui

Contributors can clone this repository and run the documentation website locally. Use Node.js 22.14 or newer and the pinned pnpm version in `package.json`:

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. The web app regenerates registry files for development and build. To run the checks:

```sh
pnpm registry
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium firefox webkit
pnpm e2e
```

The workspace contains `apps/web` (static Next.js documentation), `packages/registry` (component source and local data), `packages/cli` (the source installer), `scripts` (build tools) and `tests` (browser checks). The production build exports static assets to `apps/web/out`. See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and [PLAN.md](PLAN.md) before changing source. Original project code is [MIT licensed](LICENSE); preserve third-party notices when redistributing installed source.

Maintainers can use `pnpm cli` against another local app or `npm pack` in `packages/cli` to test an unpublished archive. The public shadcn registry is at [vnui.vercel.app/r/registry.json](https://vnui.vercel.app/r/registry.json). npm publishing requires separate release approval.
