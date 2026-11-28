/**
 * Assemble the deployable static site into ./public.
 * Vercel serves ./public as the deployment output (see vercel.json).
 *
 * The hackathon tracker is the site root.
 */
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = join(root, "public");

const FILES = [
  ["hackathons.html", "index.html"],
  ["tracker.css", "tracker.css"],
  ["tracker.js", "tracker.js"],
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const [source, target] of FILES) {
  cpSync(join(root, source), join(out, target));
  console.log(`copied ${source} -> ${target}`);
}

console.log(`\npublic/ ready — ${FILES.length} files`);
