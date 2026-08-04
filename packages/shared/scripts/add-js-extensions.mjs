import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const currentDir = dirname(fileURLToPath(import.meta.url));
const indexPath = resolve(currentDir, "../dist/index.js");

const source = readFileSync(indexPath, "utf8");
const output = source.replaceAll(/from "\.\/([^"]+)";/g, 'from "./$1.js";');

writeFileSync(indexPath, output);
