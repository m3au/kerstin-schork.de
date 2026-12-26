import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");
const outDir = path.join(siteDir, "out");
const repoRoot = path.resolve(siteDir, "..");
const previewRoot = path.join(repoRoot, "v2");

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function resolveExportRoot() {
  const nested = path.join(outDir, "v2");
  if (await exists(path.join(nested, "index.html"))) return nested;
  if (await exists(path.join(outDir, "index.html"))) return outDir;
  throw new Error("Could not find index.html in site/out export.");
}

async function copyExportToV2(sourceDir) {
  await rm(previewRoot, { recursive: true, force: true });
  await mkdir(previewRoot, { recursive: true });
  for (const entry of await readdir(sourceDir, { withFileTypes: true })) {
    await cp(path.join(sourceDir, entry.name), path.join(previewRoot, entry.name), {
      recursive: true,
    });
  }
}

async function patchRootRobots() {
  const robotsPath = path.join(repoRoot, "robots.txt");
  let content;
  try {
    content = await readFile(robotsPath, "utf8");
  } catch {
    content = "User-agent: *\nAllow: /\n\nSitemap: https://kerstin-schork.de/sitemap.xml\n";
  }
  if (content.includes("Disallow: /v2/")) return;
  const lines = content.trimEnd().split("\n");
  const sitemapIdx = lines.findIndex((l) => l.startsWith("Sitemap:"));
  if (sitemapIdx >= 0) lines.splice(sitemapIdx, 0, "Disallow: /v2/");
  else lines.push("Disallow: /v2/");
  await writeFile(robotsPath, `${lines.join("\n")}\n`, "utf8");
}

if (!(await exists(outDir))) {
  console.error("Run npm run build in site/ first.");
  process.exit(1);
}

const exportRoot = await resolveExportRoot();
await copyExportToV2(exportRoot);
for (const drop of ["CNAME", "robots.txt", "sitemap.xml"]) {
  await rm(path.join(previewRoot, drop), { force: true });
}
await patchRootRobots();
console.log(`Synced preview to ${previewRoot} (production / left untouched).`);