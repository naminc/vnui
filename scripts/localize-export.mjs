import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../apps/web/out/vi/", import.meta.url));
let pages = 0;

function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      visit(location);
    } else if (entry.name.endsWith(".html")) {
      const html = fs.readFileSync(location, "utf8");
      if (!html.includes('<html lang="en"')) {
        throw Error(`Expected English root language in ${location}`);
      }
      fs.writeFileSync(
        location,
        html.replace('<html lang="en"', '<html lang="vi"'),
      );
      pages++;
    }
  }
}

visit(root);
if (!pages) throw Error("No Vietnamese HTML pages found in the static export");
console.log(`Set Vietnamese language on ${pages} static pages.`);
