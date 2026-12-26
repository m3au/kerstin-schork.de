import { cp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");
const outDir = path.join(siteDir, "out");
const repoRoot = path.resolve(siteDir, "..");

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function syncProductionExport() {
  if (!(await exists(path.join(outDir, "index.html")))) {
    console.error("Run npm run build in site/ first.");
    process.exit(1);
  }

  const cname = (await exists(path.join(repoRoot, "CNAME")))
    ? await readFile(path.join(repoRoot, "CNAME"), "utf8")
    : null;
  const robots = (await exists(path.join(repoRoot, "robots.txt")))
    ? await readFile(path.join(repoRoot, "robots.txt"), "utf8")
    : null;

  for (const entry of await readdir(outDir, { withFileTypes: true })) {
    const src = path.join(outDir, entry.name);
    const dest = path.join(repoRoot, entry.name);
    if (entry.isDirectory()) {
      await rm(dest, { recursive: true, force: true });
      await cp(src, dest, { recursive: true });
    } else {
      await cp(src, dest);
    }
  }

  if (cname) {
    await writeFile(path.join(repoRoot, "CNAME"), cname, "utf8");
  }

  for (const crawlFile of ["robots.txt", "sitemap.xml", "manifest.webmanifest"]) {
    const built = path.join(outDir, crawlFile);
    if (await exists(built)) {
      let text = await readFile(built, "utf8");
      if (crawlFile === "robots.txt") {
        text = text
          .split("\n")
          .filter((line) => !line.includes("Disallow: /v2/"))
          .join("\n")
          .replace(/\n{3,}/g, "\n\n");
        text = `${text.trim()}\n`;
      }
      await writeFile(path.join(repoRoot, crawlFile), text, "utf8");
    } else if (crawlFile === "robots.txt" && robots) {
      const cleaned = robots
        .split("\n")
        .filter((line) => !line.includes("Disallow: /v2/"))
        .join("\n")
        .replace(/\n{3,}/g, "\n\n");
      await writeFile(path.join(repoRoot, "robots.txt"), `${cleaned.trim()}\n`, "utf8");
    }
  }

  await rm(path.join(repoRoot, "v2"), { recursive: true, force: true });

  console.log("Synced static export to repo root (/). Removed /v2/ preview if present.");
}

await syncProductionExport();