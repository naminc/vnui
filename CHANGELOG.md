# Changelog

## Unreleased — 0.1.5

Update the CLI's Windows process-spawning dependency from `cross-spawn@7.0.6` to patched `7.1.0`. The published `0.1.4` package is unchanged. No component source or CLI command behavior changes.

## 0.1.4 · 2026-12-02

Reordered the project and package READMEs around installing editable components into an existing app. The website now shows a three-step consumer setup, distinguishes optional Tailwind and shadcn tooling, and documents installation paths, common props and component feedback in both languages. No component or CLI behavior changes.

## 0.1.3 · 2026-12-02

The CLI now resolves component aliases with TypeScript 7, whose package no longer exposes the JavaScript tsconfig parser used by earlier versions. Added a regression test for an inherited alias and expanded browser checks to Chromium, Firefox and WebKit. No component API changes.

## 0.1.2 · 2026-12-01

Fixed nested borders in the Currency Input, Phone Input and Bank Selector source installed by the CLI. The npm package now includes the same corrected styles as the website and HTTP registry. No component API changes.

## 0.1.1 · 2026-12-01

Updated the npm README to describe the published package. The bundled registry catalog and package metadata now point to the production website. No component API changes.

## 0.1.0 · 2026-11-30

Initial release of eight Vietnamese React components, a bundled source installer, static registry, bilingual documentation, playground, local datasets and validation suites. The public npm package is `@naminc/vnui@0.1.0`.
