/**
 * Assemble the deployable static site into ./public.
 * Vercel serves ./public as the deployment output (see vercel.json).
 */
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = join(root, "public");

const FILES = [
  "index.html",
  "styles.css",
  "app.js",
  "hackathons.html",
  "tracker.css",
  "tracker.js",
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const file of FILES) {
  cpSync(join(root, file), join(out, file));
  console.log(`copied ${file}`);
}

console.log(`\npublic/ ready — ${FILES.length} files`);
