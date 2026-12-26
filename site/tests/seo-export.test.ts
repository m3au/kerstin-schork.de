import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PUBLIC_ORIGIN, SITE_ROUTES } from "@/lib/seo";

const siteRoot = path.resolve(import.meta.dirname, "..");
const outDir = path.join(siteRoot, "out");

async function walkHtml(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walkHtml(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function countMatches(html: string, pattern: RegExp): number {
  return [...html.matchAll(pattern)].length;
}

describe.skipIf(!existsSync(path.join(outDir, "index.html")))(
  "built static export SEO/HTML",
  () => {
    it("homepage has German semantics, one h1, canonical and social meta", async () => {
      const html = await readFile(path.join(outDir, "index.html"), "utf8");
      expect(html).toMatch(/<html[^>]*lang="de"/);
      expect(countMatches(html, /<h1\b/gi)).toBe(1);
      expect(countMatches(html, /rel="canonical"/gi)).toBe(1);
      expect(html).toContain(`href="${PUBLIC_ORIGIN}/"`);
      expect(html).toContain(`property="og:url" content="${PUBLIC_ORIGIN}/"`);
      expect(html).toMatch(/name="description"/);
      expect(html).toMatch(/property="og:title"/);
      expect(html).toMatch(/property="og:description"/);
      expect(html).toMatch(/name="twitter:card"/);
      expect(html).toContain('href="#main-content"');
      expect(html).toContain('id="main-content"');
    });

    it("all exported pages keep landmark structure and image alts", async () => {
      const pages = await walkHtml(outDir);
      expect(pages.length).toBeGreaterThanOrEqual(SITE_ROUTES.length);

      for (const file of pages) {
        const html = await readFile(file, "utf8");
        if (html.includes('id="main-content"')) {
          expect(html).toMatch(/<main[^>]*id="main-content"/);
          expect(countMatches(html, /<h1\b/gi)).toBe(1);
        }
        for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
          expect(img[0]).toMatch(/\balt="/);
        }
      }
    });

    it("export includes valid JSON-LD and hard-constraint copy on homepage", async () => {
      const html = await readFile(path.join(outDir, "index.html"), "utf8");
      const jsonLdBlocks = [
        ...html.matchAll(
          /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
        ),
      ].map((m) => m[1]);
      expect(jsonLdBlocks.length).toBeGreaterThan(0);

      const parsed = JSON.parse(jsonLdBlocks[0]!);
      expect(parsed["@graph"]).toBeTruthy();
      const serialized = JSON.stringify(parsed);
      expect(serialized).toContain("FAQPage");
      expect(serialized).toContain("MedicalBusiness");
      expect(serialized).not.toContain("streetAddress");
      expect(serialized).not.toContain("Hauptstraße");

      expect(html).toContain("Termine nach Vereinbarung");
      expect(html).toContain("112");
      expect(html).toContain("116 117");
      expect(html).not.toMatch(/€/);
    });

    it("robots and sitemap in out/ match public routes", async () => {
      const robots = await readFile(path.join(outDir, "robots.txt"), "utf8");
      const sitemap = await readFile(path.join(outDir, "sitemap.xml"), "utf8");
      expect(robots).toContain(`Sitemap: ${PUBLIC_ORIGIN}/sitemap.xml`);
      for (const route of SITE_ROUTES) {
        expect(sitemap).toContain(`${PUBLIC_ORIGIN}${route.path}`);
      }
      expect(existsSync(path.join(outDir, "manifest.webmanifest"))).toBe(true);
    });

    it("legal pages have unique canonical and og:url (not homepage)", async () => {
      for (const route of SITE_ROUTES) {
        if (route.path === "/") continue;
        const file = path.join(outDir, route.path.slice(1), "index.html");
        const html = await readFile(file, "utf8");
        const pageUrl = `${PUBLIC_ORIGIN}${route.path}`;
        expect(countMatches(html, /rel="canonical"/gi)).toBe(1);
        expect(html).toContain(`href="${pageUrl}"`);
        expect(html).toContain(`property="og:url" content="${pageUrl}"`);
        expect(html).not.toContain(`property="og:url" content="${PUBLIC_ORIGIN}/"`);
      }
    });

    it("each public page has its own meta description, mirrored in og/twitter", async () => {
      const pages = ["index.html", "impressum/index.html", "datenschutz/index.html", "barrierefreiheit/index.html"];
      const seen = new Map<string, string>();
      for (const page of pages) {
        const html = await readFile(path.join(outDir, page), "utf8");
        const pick = (re: RegExp) => html.match(re)?.[1] ?? "";
        const description = pick(/<meta name="description" content="([^"]*)"/);
        expect(description.length, `${page} description`).toBeGreaterThanOrEqual(50);
        if (page !== "index.html") expect(description.length, `${page} description`).toBeLessThanOrEqual(160);
        expect(pick(/<meta property="og:description" content="([^"]*)"/), `${page} og:description`).toBe(description);
        expect(pick(/<meta name="twitter:description" content="([^"]*)"/), `${page} twitter:description`).toBe(description);
        expect(seen.has(description), `${page} shares its description with ${seen.get(description)}`).toBe(false);
        seen.set(description, page);
      }
    });
  },
);
