import { it, expect, beforeAll, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const cli = fileURLToPath(new URL("../bin.mjs", import.meta.url));
const created = [];
const invoke = (dir, ...args) =>
  spawnSync(process.execPath, [cli, ...args, "--cwd", dir], {
    encoding: "utf8",
  });
beforeAll(() => {
  const r = spawnSync(process.execPath, [
    fileURLToPath(new URL("../../../scripts/registry.mjs", import.meta.url)),
  ]);
  expect(r.status).toBe(0);
});
afterEach(() => {
  for (const dir of created.splice(0)) {
    if (
      path.dirname(dir) !== os.tmpdir() ||
      !path.basename(dir).startsWith("vnui-test-")
    )
      throw Error("Unexpected test directory");
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
function project() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vnui-test-"));
  created.push(dir);
  fs.writeFileSync(
    path.join(dir, "package.json"),
    JSON.stringify({ dependencies: { react: "^19" } }),
  );
  fs.writeFileSync(
    path.join(dir, "tsconfig.json"),
    '{ "compilerOptions": {"paths":{"~/*":["./client/*"]}} }',
  );
  fs.writeFileSync(
    path.join(dir, "components.json"),
    '{"aliases":{"components":"~/widgets"}}',
  );
  fs.mkdirSync(path.join(dir, "node_modules"));
  const require = createRequire(import.meta.url);
  fs.symlinkSync(
    path.dirname(require.resolve("typescript/package.json")),
    path.join(dir, "node_modules/typescript"),
    "junction",
  );
  return dir;
}
it("installs transitive sources under a shadcn alias, preserves edits and explicitly overwrites", () => {
  const dir = project();
  expect(invoke(dir, "init").status).toBe(0);
  expect(invoke(dir, "add", "phone-input").status).toBe(0);
  const dest = path.join(dir, "client/widgets/vnui");
  expect(fs.existsSync(path.join(dest, "lib/phone.ts"))).toBe(true);
  const file = path.join(dest, "components/phone-input.tsx");
  fs.writeFileSync(file, "local edit");
  expect(invoke(dir, "add", "bank-selector", "phone-input").status).toBe(1);
  expect(fs.readFileSync(file, "utf8")).toBe("local edit");
  expect(fs.existsSync(path.join(dest, "components/bank-selector.tsx"))).toBe(
    false,
  );
  expect(invoke(dir, "add", "phone-input", "--overwrite").status).toBe(0);
  expect(invoke(dir, "add", "phone-input").stdout).toContain("0 files written");
});
it("rejects traversal and an unknown component before writing source", () => {
  const dir = project();
  invoke(dir, "init");
  expect(invoke(dir, "add", "phone-input", "../invalid").status).toBe(1);
  fs.writeFileSync(path.join(dir, "vnui.json"), '{"directory":"../outside"}');
  expect(invoke(dir, "add", "phone-input").stderr).toContain("outside project");
});
