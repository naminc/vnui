import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../apps/web/out/", import.meta.url));
let aliases = 0;

function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      visit(location);
      continue;
    }
    if (!entry.name.endsWith(".txt")) continue;
    const relative = path.relative(root, location).split(path.sep);
    const route = relative.slice(
      0,
      relative.findIndex((part) => part.startsWith("__next.")),
    );
    if (route.length === relative.length) continue;
    const suffix = relative.slice(route.length);
    if (suffix.length < 2) continue;
    const alias = path.join(root, ...route, suffix.join("."));
    fs.copyFileSync(location, alias);
    aliases++;
  }
}

visit(root);
console.log(`Prepared ${aliases} static navigation files.`);
