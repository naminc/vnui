import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../apps/web/out/", import.meta.url));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".json": "application/json",
  ".woff2": "font/woff2",
  ".png": "image/png",
};
if (!fs.existsSync(path.join(root, "index.html")))
  throw Error("Run pnpm build before previewing the export.");
const port = Number(process.argv[2] || 3000);
createServer((req, res) => {
  let file;
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    file = path.resolve(root, "." + pathname);
    if (path.relative(root, file).startsWith("..")) throw Error();
    if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.statSync(file).isFile()) throw Error();
  } catch {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  res.writeHead(200, {
    "Content-Type": mime[path.extname(file)] || "application/octet-stream",
  });
  fs.createReadStream(file)
    .on("error", () => res.destroy())
    .pipe(res);
}).listen(port, "127.0.0.1", () =>
  console.log("Local preview http://127.0.0.1:" + port),
);
