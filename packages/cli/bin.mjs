#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";
import { parse } from "jsonc-parser";
import spawn from "cross-spawn";
const registry = fileURLToPath(new URL("./registry/", import.meta.url));
function json(file) {
  const errors = [];
  const value = parse(fs.readFileSync(file, "utf8"), errors, {
    allowTrailingComma: true,
  });
  if (errors.length) throw Error("Invalid JSON in " + file);
  return value;
}
function inside(root, target) {
  const rel = path.relative(root, target);
  if (
    !rel ||
    rel === ".." ||
    rel.startsWith(".." + path.sep) ||
    path.isAbsolute(rel)
  )
    throw Error("Target outside project: " + target);
  let current = root;
  for (const part of rel.split(path.sep)) {
    current = path.join(current, part);
    if (fs.lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink())
      throw Error("Symlink in installation path: " + current);
  }
  return target;
}
function nativeCompilerConfig(file, seen = new Set()) {
  if (seen.has(file)) throw Error("Circular tsconfig extends: " + file);
  seen.add(file);
  const config = json(file);
  let inherited = {};
  for (const entry of [config.extends].flat().filter(Boolean)) {
    let parent;
    if (entry.startsWith(".")) {
      parent = path.resolve(path.dirname(file), entry);
      if (!path.extname(parent)) parent += ".json";
    } else {
      parent = createRequire(file).resolve(entry);
    }
    inherited = { ...inherited, ...nativeCompilerConfig(parent, seen) };
  }
  seen.delete(file);
  const options = config.compilerOptions ?? {};
  const base = options.baseUrl
    ? path.resolve(path.dirname(file), options.baseUrl)
    : inherited.base;
  return {
    base,
    paths: options.paths ?? inherited.paths,
    pathsBase: options.paths
      ? (base ?? path.dirname(file))
      : inherited.pathsBase,
  };
}
function outputDir(root) {
  const tsFile = path.join(root, "tsconfig.json");
  const shadcn = path.join(root, "components.json");
  const alias = fs.existsSync(shadcn)
    ? json(shadcn).aliases?.components
    : undefined;
  let ts;
  try {
    ts = createRequire(tsFile)("typescript");
  } catch {
    if (alias)
      throw Error(
        "Install TypeScript in this project to resolve its component alias.",
      );
  }
  let paths = json(tsFile).compilerOptions?.paths ?? {},
    base = root;
  if (ts && typeof ts.getParsedCommandLineOfConfigFile === "function") {
    const result = ts.getParsedCommandLineOfConfigFile(
      tsFile,
      {},
      {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: () => {
          throw Error("Cannot parse tsconfig.json");
        },
      },
    );
    paths = result?.options.paths ?? {};
    base = result?.options.baseUrl ?? result?.options.pathsBasePath ?? root;
  } else if (ts) {
    const config = nativeCompilerConfig(tsFile);
    paths = config.paths ?? {};
    base = config.pathsBase ?? config.base ?? root;
  }
  const target =
    alias ??
    Object.keys(paths)
      .find((k) => k === "@/*" || k === "~/*")
      ?.replace("*", "components");
  if (target) {
    for (const key of Object.keys(paths).sort((a, b) => b.length - a.length)) {
      const wildcard = key.endsWith("/*");
      const prefix = wildcard ? key.slice(0, -1) : key;
      if ((wildcard && target.startsWith(prefix)) || target === key) {
        const mapped = paths[key][0].replace(
          "*",
          wildcard ? target.slice(prefix.length) : "",
        );
        return path.join(path.resolve(base, mapped), "vnui");
      }
    }
    throw Error(
      "Cannot resolve components alias " + target + " in tsconfig.json",
    );
  }
  return path.join(
    root,
    fs.existsSync(path.join(root, "src")) ? "src" : "",
    "components",
    "vnui",
  );
}
function manager(root, pkg) {
  const supported = ["pnpm", "npm", "yarn", "bun"];
  const specified = pkg.packageManager?.split("@")[0];
  if (specified && !supported.includes(specified))
    throw Error("Unsupported package manager: " + specified);
  if (specified) return specified;
  let dir = root;
  while (true) {
    for (const [file, pm] of [
      ["pnpm-lock.yaml", "pnpm"],
      ["yarn.lock", "yarn"],
      ["bun.lock", "bun"],
      ["bun.lockb", "bun"],
      ["package-lock.json", "npm"],
    ])
      if (fs.existsSync(path.join(dir, file))) return pm;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return "npm";
}
function install(root, pm, deps, dev) {
  if (!deps.length) return;
  const args = [
    pm === "npm" ? "install" : "add",
    ...(dev ? ["-D"] : []),
    ...deps,
  ];
  const result = spawn.sync(pm, args, { cwd: root, stdio: "inherit" });
  if (result.error || result.status !== 0)
    throw Error("Dependency installation failed. Check " + pm + " and retry.");
}
async function main() {
  const args = process.argv.slice(2);
  let root = process.cwd();
  const cwd = args.indexOf("--cwd");
  if (cwd >= 0) {
    if (!args[cwd + 1]) throw Error("Provide a directory after --cwd");
    root = path.resolve(args[cwd + 1]);
    args.splice(cwd, 2);
  }
  const force = args.includes("--overwrite");
  if (force) args.splice(args.indexOf("--overwrite"), 1);
  const [cmd, ...names] = args;
  if (!cmd || cmd === "--help") {
    console.log(
      "vnui init | list | add <component...> [--cwd <directory>] [--overwrite]",
    );
    return;
  }
  if (!fs.existsSync(path.join(registry, "registry.json")))
    throw Error("Build the local registry first with pnpm registry.");
  const items = json(path.join(registry, "registry.json")).items;
  if (cmd === "list") {
    console.log(items.map((i) => i.name).join("\n"));
    return;
  }
  if (!["init", "add"].includes(cmd)) throw Error("Unknown command: " + cmd);
  root = fs.realpathSync(root);
  const pkg = json(path.join(root, "package.json"));
  const available = {
    ...pkg.devDependencies,
    ...pkg.dependencies,
    ...pkg.peerDependencies,
  };
  if (!available.react || !fs.existsSync(path.join(root, "tsconfig.json")))
    throw Error(
      "Choose a React TypeScript project with package.json and tsconfig.json.",
    );
  const config = path.join(root, "vnui.json");
  inside(root, config);
  if (cmd === "init") {
    if (fs.existsSync(config)) {
      console.log("vnui.json already exists.");
      return;
    }
    const dir = inside(root, outputDir(root));
    fs.writeFileSync(
      config,
      JSON.stringify(
        { directory: path.relative(root, dir).split(path.sep).join("/") },
        null,
        2,
      ) + "\n",
      { flag: "wx" },
    );
    console.log("Initialized " + config);
    return;
  }
  if (!names.length) throw Error("Choose a component. See vnui list.");
  if (!fs.existsSync(config)) throw Error("Run vnui init first.");
  const dest = inside(root, path.resolve(root, json(config).directory));
  const files = new Map(),
    deps = new Set(),
    dev = new Set();
  for (const n of names) {
    if (!items.some((i) => i.name === n))
      throw Error("Unknown component: " + n);
    const item = json(path.join(registry, n + ".json"));
    for (const file of item.files)
      files.set(inside(root, path.resolve(dest, file.path)), file.content);
    for (const d of item.dependencies ?? []) deps.add(d);
    for (const d of item.devDependencies ?? []) dev.add(d);
  }
  const lock = path.join(root, ".vnui-install.lock");
  const fd = fs.openSync(lock, "wx");
  try {
    const pending = [],
      conflicts = [];
    for (const [file, content] of files) {
      const old = fs.existsSync(file) ? fs.readFileSync(file) : null;
      if (old?.toString("utf8") === content) continue;
      if (old) conflicts.push(path.relative(root, file));
      pending.push({ file, content, old });
    }
    if (conflicts.length && !force) {
      console.error("Existing files: " + conflicts.join(", "));
      if (!process.stdin.isTTY)
        throw Error("Use --overwrite to confirm replacing these files.");
      const prompt = createInterface({
        input: process.stdin,
        output: process.stdout,
      });
      let yes;
      try {
        yes = await prompt.question("Replace listed files? [y/N] ");
      } finally {
        prompt.close();
      }
      if (!/^y(es)?$/i.test(yes)) throw Error("Installation cancelled.");
    }
    const pm = manager(root, pkg);
    const missing = (ds) =>
      [...ds].filter((d) => !available[d.slice(0, d.lastIndexOf("@"))]);
    install(root, pm, missing(deps), false);
    install(root, pm, missing(dev), true);
    const written = [];
    try {
      for (const row of pending) {
        inside(root, row.file);
        fs.mkdirSync(path.dirname(row.file), { recursive: true });
        if (row.old) {
          if (!fs.readFileSync(row.file).equals(row.old))
            throw Error("File changed during installation: " + row.file);
          written.push(row);
          fs.writeFileSync(row.file, row.content);
        } else {
          const handle = fs.openSync(row.file, "wx");
          written.push(row);
          try {
            fs.writeFileSync(handle, row.content);
          } finally {
            fs.closeSync(handle);
          }
        }
      }
    } catch (e) {
      for (const r of written.reverse()) {
        if (r.old) fs.writeFileSync(r.file, r.old);
        else fs.unlinkSync(r.file);
      }
      throw e;
    }
    console.log(
      "Installed " +
        names.join(", ") +
        " in " +
        path.relative(root, dest) +
        " (" +
        pending.length +
        " files written).",
    );
  } finally {
    fs.closeSync(fd);
    fs.unlinkSync(lock);
  }
}
main().catch((e) => {
  console.error("vnui: " + e.message);
  process.exitCode = 1;
});
