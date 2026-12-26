import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "../..");
const previewRoot = path.join(repoRoot, "v2");
const productionIndex = path.join(repoRoot, "index.html");
const robotsPath = path.join(repoRoot, "robots.txt");
const sitemapPath = path.join(repoRoot, "sitemap.xml");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function extractLinks(html) {
  return [...html.matchAll(/\shref=["']([^"'#?]+)["']/gi)].map((m) => m[1]);
}

function isSkippable(href) {
  return (
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:") ||
    href.startsWith("#")
  );
}

function hasFileExtension(href) {
  return /\.[a-z0-9]{2,5}$/i.test(href.replace(/\/$/, ""));
}

/** Resolve href as served from site root (GitHub Pages). */
function localPathForHref(href) {
  if (!href.startsWith("/")) return null;
  if (href.startsWith("/v2/") || href === "/v2") {
    const sub = href.replace(/^\/v2\/?/, "") || "";
    if (!sub) return path.join(previewRoot, "index.html");
    if (hasFileExtension(sub)) return path.join(previewRoot, sub);
    return path.join(previewRoot, sub, "index.html");
  }
  const clean = href.replace(/\/$/, "") || "/";
  if (clean === "/") return productionIndex;
  if (hasFileExtension(clean)) return path.join(repoRoot, clean.slice(1));
  return path.join(repoRoot, clean.slice(1), "index.html");
}

async function fileOk(p) {
  try {
    const s = await stat(p);
    return s.isFile();
  } catch {
    return false;
  }
}

let failed = false;

if (!(await fileOk(productionIndex))) {
  console.error("MISSING production index.html at repo root");
  failed = true;
}

const htmlFiles = await walk(previewRoot);
const toCheck = new Set();
const external = new Set();

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  if (file.endsWith(`${path.sep}index.html`) && file.includes(`${path.sep}v2${path.sep}`)) {
    if (!html.includes("noindex")) {
      console.error(`NO noindex on ${path.relative(repoRoot, file)}`);
      failed = true;
    }
  }
  for (const href of extractLinks(html)) {
    if (isSkippable(href)) continue;
    if (href.startsWith("http")) external.add(href);
    else if (href.startsWith("/")) {
      const local = localPathForHref(href);
      if (local) toCheck.add(local);
      if (
        file.startsWith(previewRoot) &&
        href.startsWith("/") &&
        !href.startsWith("/v2/") &&
        href !== "/v2" &&
        !hasFileExtension(href) &&
        !href.startsWith("/#")
      ) {
        const legal = ["/impressum/", "/datenschutz/", "/barrierefreiheit/"];
        if (!legal.includes(href.endsWith("/") ? href : `${href}/`)) {
          console.error(`V2 page links outside preview: ${href} in ${path.relative(repoRoot, file)}`);
          failed = true;
        }
      }
    }
  }
}

for (const local of [...toCheck].sort()) {
  if (!(await fileOk(local))) {
    console.error(`MISSING ${path.relative(repoRoot, local)}`);
    failed = true;
  }
}

const robots = await readFile(robotsPath, "utf8");
if (!robots.includes("Disallow: /v2/")) {
  console.error("robots.txt missing Disallow: /v2/");
  failed = true;
}

const sitemap = await readFile(sitemapPath, "utf8");
if (sitemap.includes("/v2/")) {
  console.error("sitemap.xml must not list /v2/ URLs");
  failed = true;
}

for (const url of [...external].sort()) {
  const response = await fetch(url, { method: "GET", redirect: "follow" });
  if (response.status >= 400 && response.status !== 999) {
    console.error(`EXTERNAL ${response.status} ${url}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(
  `Link check OK: production root intact, ${toCheck.size} resolved targets, ${external.size} external URLs, /v2 noindex + robots disallow`,
);