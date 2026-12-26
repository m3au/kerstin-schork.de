import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");
const outDir = path.join(siteDir, "out");
const repoRoot = path.resolve(siteDir, "..");

const PRESERVE = new Set([
  "site",
  ".git",
  ".github",
  ".gitignore",
  "README.md",
]);

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function clearDeployedArtifacts() {
  const entries = await readdir(repoRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (PRESERVE.has(entry.name)) continue;
    const target = path.join(repoRoot, entry.name);
    await rm(target, { recursive: true, force: true });
  }
}

async function copyExport() {
  const entries = await readdir(outDir, { withFileTypes: true });
  for (const entry of entries) {
    const src = path.join(outDir, entry.name);
    const dest = path.join(repoRoot, entry.name);
    await cp(src, dest, { recursive: true });
  }
}

if (!(await exists(outDir))) {
  console.error("Run npm run build in site/ first.");
  process.exit(1);
}

await mkdir(repoRoot, { recursive: true });
await clearDeployedArtifacts();
await copyExport();
console.log("Synced site/out to repository root.");