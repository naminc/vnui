# vnui CLI

Source installer for [vn/ui](https://github.com/naminc/vnui). It copies editable React and TypeScript components, helpers, styles and local data into your app.

The public package is `@naminc/vnui`; the installed command is `vnui`. In a React 19 TypeScript project, run `npx @naminc/vnui@latest init`, then `npx @naminc/vnui@latest add phone-input`. `npx @naminc/vnui@latest list` shows all eight components.

For local development, clone the repository, run `pnpm install --frozen-lockfile`, then run `npm pack` in `packages/cli`. Install the archive as a development dependency and run `npx --no-install vnui init` and `npx --no-install vnui add phone-input`. Use `--cwd` to select the consumer project. Existing edited files require interactive confirmation or `--overwrite`.

The consumer must support CSS imports and target ES2020 or later. VietQR installs `qrcode` and its TypeScript declarations when required. The library validates formats and produces payment instructions locally. It does not verify account ownership or completed payments. See the [full documentation](https://github.com/naminc/vnui/blob/main/README.md) and [data notices](https://github.com/naminc/vnui/blob/main/THIRD_PARTY.md).

Run `init` and `add` from the application root, or pass `--cwd` with that directory. If you moved a pnpm project after installing its dependencies, run `pnpm install` in its new location before adding a component; pnpm must rebuild links to its virtual store.
