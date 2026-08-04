import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const currentDir = dirname(fileURLToPath(import.meta.url));
const distPath = resolve(currentDir, "../dist");

function rewriteFile(filePath) {
  const source = readFileSync(filePath, "utf8");
  const output = source.replaceAll(/from "\.\/([^".]+)";/g, 'from "./$1.js";');
  writeFileSync(filePath, output);
}

for (const entry of readdirSync(distPath, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith(".js")) {
    rewriteFile(resolve(distPath, entry.name));
  }
}
