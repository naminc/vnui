# vnui CLI

`@naminc/vnui` installs editable [vn/ui](https://vnui.vercel.app/) component source into your React app. The npm package supplies the `vnui` command and registry; **import components from the files it copies into your project**, not from `@naminc/vnui`.

## Install and use a component

From the root of an existing React 19 / TypeScript app:

```sh
npx @naminc/vnui@latest init
npx @naminc/vnui@latest add phone-input
```

With the default `src/components/vnui` destination, a `src/App.tsx` file can use:

```tsx
import { useState } from "react";
import { PhoneInput } from "./components/vnui/components/phone-input";

export function App() {
  const [phone, setPhone] = useState("");
  return <PhoneInput value={phone} onValueChange={setPhone} />;
}
```

Check `vnui.json` for your actual destination and adjust the import if your app uses an alias. Next.js App Router files using state need `"use client";` at the top. Run `npx @naminc/vnui@latest list` for all eight component names. [Installation and component documentation](https://vnui.vercel.app/docs/installation/) includes previews, props and limitations.

## Requirements and behavior

The CLI requires Node.js 22.14 or newer. Your app needs React 19, TypeScript, CSS imports and an ES2020 or newer target. Tailwind CSS and shadcn/ui are optional. `init` reads TypeScript and optional shadcn aliases; `add` copies source, styles and data, and installs missing dependencies (for example `qrcode` for VietQR). It never silently replaces edited files: confirm interactively or pass `--overwrite` when replacement is intentional.

Run commands from the app root or pass `--cwd`. If a pnpm project was moved after dependency installation, run `pnpm install` at its new location before using `add`. Phone and tax checks validate formats; VietQR does not verify account ownership or completed payments. See the [project README](https://github.com/naminc/vnui#readme) and [data notices](https://github.com/naminc/vnui/blob/main/THIRD_PARTY.md).

## Develop the CLI locally

Clone the repository, run `pnpm install --frozen-lockfile` and `pnpm registry`, then run `npm pack` in `packages/cli`. Install that archive as a dev dependency in a temporary consumer project and use `npx --no-install vnui init` and `npx --no-install vnui add phone-input`. This is a maintainer workflow; users of the published package can use the commands above.
