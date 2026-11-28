/**
 * Assemble the deployable static site into ./public.
 * Vercel serves ./public as the deployment output (see vercel.json).
 *
 * The hackathon tracker is the site root.
 */
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = join(root, "public");

const FILES = [
  ["hackathons.html", "index.html"],
  ["tracker.css", "tracker.css"],
  ["tracker.js", "tracker.js"],
  ["assets/hero.svg", "assets/hero.svg"],
  ["assets/logo.svg", "assets/logo.svg"],
  ["assets/hero-walk-1.txt", "assets/hero-walk-1.txt"],
  ["assets/hero-walk-2.txt", "assets/hero-walk-2.txt"],
  ["assets/hero-walk-3.txt", "assets/hero-walk-3.txt"],
  ["assets/hero-walk-4.txt", "assets/hero-walk-4.txt"],
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const [source, target] of FILES) {
  const dest = join(out, target);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(join(root, source), dest);
  console.log(`copied ${source} -> ${target}`);
}

console.log(`\npublic/ ready — ${FILES.length} files`);
