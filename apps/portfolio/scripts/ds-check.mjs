import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "src");
const TOKEN_DIR = join(SRC, "styles", "tokens");

const COLOUR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
const VAR_USE = /var\(\s*(--[a-zA-Z0-9-]+)\s*(,?)/g;
const RUNTIME_VARS = new Set([
  "--anton",
  "--grotesk",
  "--jetbrains",
  "--sans",
  "--serif",
  "--mono",
]);
const VAR_DEF = /^\s*(--[a-zA-Z0-9-]+)\s*:/gm;

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(css|tsx|ts)$/.test(full)) out.push(full);
  }
  return out;
}

const files = walk(SRC);
const defined = new Set();

for (const file of files) {
  const text = readFileSync(file, "utf8");
  if (file.endsWith(".css")) {
    for (const match of text.matchAll(VAR_DEF)) defined.add(match[1]);
  } else {
    for (const match of text.matchAll(/"(--[a-zA-Z0-9-]+)"\s*:/g))
      defined.add(match[1]);
  }
}

const failures = [];

for (const file of files) {
  const rel = relative(ROOT, file);
  if (file.startsWith(TOKEN_DIR)) continue;
  if (rel.includes("components/portfolio/") || rel.includes("components/Blog/"))
    continue;
  if (rel.endsWith("app/globals.css")) continue;
  if (rel.includes("/toys/")) continue;

  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (COLOUR.test(line)) {
      failures.push(`${rel}:${i + 1}  raw colour  ${line.trim().slice(0, 80)}`);
    }
    for (const match of line.matchAll(VAR_USE)) {
      const name = match[1];
      const hasFallback = match[2] === ",";
      if (!defined.has(name) && !hasFallback && !RUNTIME_VARS.has(name)) {
        failures.push(`${rel}:${i + 1}  unknown token ${name}`);
      }
    }
  });
}

if (failures.length) {
  console.error(`design-system check failed (${failures.length}):\n`);
  for (const failure of failures) console.error("  " + failure);
  process.exit(1);
}

console.log(`design-system check passed — ${defined.size} tokens defined`);
