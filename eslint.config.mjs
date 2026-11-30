import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
export default defineConfig(
  globalIgnores([
    "**/.next/**",
    "**/out/**",
    "**/node_modules/**",
    "**/next-env.d.ts",
    "**/test-results/**",
    "packages/cli/registry/**",
    "apps/web/public/r/**",
  ]),
  ...next,
  ...ts,
  { settings: { next: { rootDir: "apps/web/" } } },
);
