import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const src = path.join(root, "packages/registry/src");
const destinations = ["packages/cli/registry", "apps/web/public/r"].map((d) =>
  path.join(root, d),
);
for (const dir of destinations) fs.mkdirSync(dir, { recursive: true });
const names = [
  "phone-input",
  "currency-input",
  "address-picker",
  "bank-selector",
  "vietqr",
  "tax-code-input",
  "lunar-date-picker",
  "vietnamese-search",
];
const write = (name, obj) => {
  for (const dir of destinations)
    fs.writeFileSync(
      path.join(dir, name + ".json"),
      JSON.stringify(obj, null, 2) + "\n",
    );
};
function sources(name) {
  const seen = new Map();
  function walk(rel) {
    if (seen.has(rel)) return;
    const content = fs.readFileSync(path.join(src, rel), "utf8");
    seen.set(rel, {
      path: rel,
      type: "registry:file",
      target: "@components/vnui/" + rel,
      content,
    });
    if (rel.endsWith(".css")) walk(rel + ".d.ts");
    for (const [, specifier] of content.matchAll(
      /(?:from\s*|import\s*)["'](\.[^"']+)["']/g,
    )) {
      const base = path.posix.normalize(
        path.posix.join(path.posix.dirname(rel), specifier),
      );
      const file = ["", ".ts", ".tsx"]
        .map((ext) => base + ext)
        .find((f) => fs.existsSync(path.join(src, f)));
      if (!file) throw Error("Missing source " + base);
      walk(file);
    }
  }
  walk("components/" + name + ".tsx");
  return [
    ...seen.values(),
    {
      path: "LICENSE",
      type: "registry:file",
      target: "@components/vnui/LICENSE",
      content: fs.readFileSync(path.join(root, "LICENSE"), "utf8"),
    },
  ];
}
for (const [source, target] of [
  ["LICENSE", "apps/web/public/license.txt"],
  ["LICENSE", "packages/cli/LICENSE"],
  ["CONTRIBUTING.md", "apps/web/public/contributing.txt"],
  ...["address-data", "calendar", "identifiers"].map((n) => [
    "docs/" + n + ".md",
    "apps/web/public/sources/" + n + ".txt",
  ]),
]) {
  fs.mkdirSync(path.join(root, path.dirname(target)), { recursive: true });
  fs.copyFileSync(path.join(root, source), path.join(root, target));
}
const items = names.map((name) => {
  const item = {
    name,
    type: "registry:block",
    title:
      name === "vietqr"
        ? "VietQR"
        : name
            .split("-")
            .map((s) => s[0].toUpperCase() + s.slice(1))
            .join(" "),
    dependencies: name === "vietqr" ? ["qrcode@1.5.4"] : [],
    devDependencies: name === "vietqr" ? ["@types/qrcode@1.5.6"] : [],
    files: sources(name),
  };
  write(name, {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
  });
  return {
    ...item,
    files: item.files.map(({ path, type, target }) => ({ path, type, target })),
  };
});
write("registry", {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "vnui",
  homepage: process.env.SITE_URL || "https://vnui.vercel.app",
  items,
});
console.log("Built " + items.length + " registry items.");
