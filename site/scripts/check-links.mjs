import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "../..");
const productionIndex = path.join(repoRoot, "index.html");
const robotsPath = path.join(repoRoot, "robots.txt");
const sitemapPath = path.join(repoRoot, "sitemap.xml");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "v2" || entry.name === "site" || entry.name === ".git") continue;
      files.push(...(await walk(full)));
    } else if (entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

function extractLinks(html) {
  // href (links, stylesheets, icons) and src (scripts, images): a missing
  // script chunk breaks hydration even when every href resolves.
  return [...html.matchAll(/\s(?:href|src)=["']([^"'#?]+)["']/gi)].map((m) => m[1]);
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
  return /\.[a-z0-9]{2,24}$/i.test(href.replace(/\/$/, ""));
}

function localPathForHref(href) {
  if (!href.startsWith("/")) return null;
  if (href.startsWith("/v2/") || href === "/v2") return null;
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

const htmlFiles = await walk(repoRoot);
const toCheck = new Set();
const external = new Set();

for (const file of htmlFiles) {
  if (file.includes(`${path.sep}v2${path.sep}`)) continue;
  const html = await readFile(file, "utf8");
  for (const href of extractLinks(html)) {
    if (isSkippable(href)) continue;
    if (href.startsWith("http")) external.add(href);
    else if (href.startsWith("/")) {
      if (href.startsWith("/v2")) {
        console.error(`Legacy /v2/ link in ${path.relative(repoRoot, file)}: ${href}`);
        failed = true;
        continue;
      }
      const local = localPathForHref(href);
      if (local) toCheck.add(local);
    }
  }
}

for (const local of [...toCheck].sort()) {
  if (!(await fileOk(local))) {
    console.error(`MISSING ${path.relative(repoRoot, local)}`);
    failed = true;
  }
}

// Stylesheet url(...) references (e.g. /_next/static/media/*.woff2 webfonts)
// are not visible to the HTML href/src scan above, so check them separately.
async function walkCss(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkCss(full)));
    else if (entry.name.endsWith(".css")) files.push(full);
  }
  return files;
}

function cssUrls(css) {
  return [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s][^)]*?))\s*\)/gi)].map(
    (m) => (m[1] ?? m[2] ?? m[3] ?? "").trim(),
  );
}

async function nonEmptyFile(p) {
  try {
    const s = await stat(p);
    return s.isFile() && s.size > 0;
  } catch {
    return false;
  }
}

let cssRefs = 0;
for (const cssFile of await walkCss(path.join(repoRoot, "_next", "static"))) {
  const css = await readFile(cssFile, "utf8");
  for (const ref of cssUrls(css)) {
    if (!ref || ref.startsWith("data:") || ref.startsWith("#")) continue;
    if (/^(?:[a-z]+:)?\/\//i.test(ref)) continue;
    const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
    if (!clean) continue;
    const target = clean.startsWith("/")
      ? path.join(repoRoot, clean.slice(1))
      : path.resolve(path.dirname(cssFile), clean);
    cssRefs += 1;
    if (!(await nonEmptyFile(target))) {
      console.error(`MISSING CSS asset ${ref} referenced by ${path.relative(repoRoot, cssFile)}`);
      failed = true;
    }
  }
}

const robots = await readFile(robotsPath, "utf8");
if (robots.includes("Disallow: /v2/")) {
  console.error("robots.txt still disallows /v2/ — remove after retiring preview");
  failed = true;
}

const sitemap = await readFile(sitemapPath, "utf8");
if (sitemap.includes("/v2/")) {
  console.error("sitemap.xml must not list /v2/ URLs");
  failed = true;
}

if (await fileOk(path.join(repoRoot, "v2", "index.html"))) {
  console.error("/v2/ preview folder should be removed");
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
  `Link check OK: ${toCheck.size} internal targets, ${cssRefs} CSS url() assets, ${external.size} external URLs, no /v2/ references`,
);