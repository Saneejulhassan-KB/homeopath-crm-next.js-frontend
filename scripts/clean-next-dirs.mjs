import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

for (const name of fs.readdirSync(root)) {
  if (name === ".next" || name.startsWith(".next-")) {
    try {
      fs.rmSync(path.join(root, name), { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}