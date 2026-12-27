// Restores the hashed webfont files that the precompiled @font-face rules in
// src/app/base.css reference under /_next/static/media/. Those rules were
// captured from an earlier next/font build, so the current build no longer
// emits the font files itself. Next.js forbids a "_next" folder inside
// public/, therefore the files live in assets/next-static-media/ and are
// copied into the export after "next build".
import { cp, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(siteDir, "assets", "next-static-media");
const outDir = path.join(siteDir, "out");
const targetDir = path.join(outDir, "_next", "static", "media");

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(path.join(outDir, "index.html")))) {
  console.error("Run npm run build in site/ first: out/index.html is missing.");
  process.exit(1);
}

const files = (await readdir(sourceDir)).filter((name) => !name.startsWith("."));
if (files.length === 0) {
  console.error("assets/next-static-media/ is empty; refusing to publish without webfonts.");
  process.exit(1);
}

await mkdir(targetDir, { recursive: true });
for (const name of files) {
  await cp(path.join(sourceDir, name), path.join(targetDir, name));
}

console.log(`Copied ${files.length} static media files to out/_next/static/media/.`);
