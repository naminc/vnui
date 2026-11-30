# vnui CLI

Source installer for [vn/ui](https://github.com/naminc/vnui). It copies editable React and TypeScript components, helpers, styles and local data into your app.

The npm release is pending. Until it is published, clone the repository, run `pnpm install --frozen-lockfile`, then run `npm pack` in `packages/cli`. Install the resulting archive as a development dependency in a React 19 TypeScript project. Run `npx --no-install vnui init` and `npx --no-install vnui add phone-input`. `vnui list` shows all eight components.

The npm package name is `@naminc/vnui`; the installed command is still `vnui`. The unscoped `vnui` name was rejected by npm because it is too similar to an existing package. After a verified npm release, run `npx @naminc/vnui@latest init` and `npx @naminc/vnui@latest add phone-input` instead. Use `--cwd` to select the consumer project. Existing edited files require interactive confirmation or `--overwrite`.

The consumer must support CSS imports and target ES2020 or later. VietQR installs `qrcode` and its TypeScript declarations when required. The library validates formats and produces payment instructions locally. It does not verify account ownership or completed payments. See the [full documentation](https://github.com/naminc/vnui/blob/main/README.md) and [data notices](https://github.com/naminc/vnui/blob/main/THIRD_PARTY.md).
