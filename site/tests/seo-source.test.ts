import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { homePageJsonLd } from "@/lib/jsonld";
import { PUBLIC_ORIGIN, SITE_ROUTES } from "@/lib/seo";

const siteRoot = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(siteRoot, "public");

describe("SEO source assets", () => {
  it("robots.txt allows crawl and points to production sitemap", async () => {
    const robots = await readFile(path.join(publicDir, "robots.txt"), "utf8");
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain(`Sitemap: ${PUBLIC_ORIGIN}/sitemap.xml`);
    expect(robots).not.toContain("Disallow: /v2/");
  });

  it("sitemap lists every public route exactly once", async () => {
    const sitemap = await readFile(path.join(publicDir, "sitemap.xml"), "utf8");
    for (const route of SITE_ROUTES) {
      expect(sitemap).toContain(`<loc>${PUBLIC_ORIGIN}${route.path}</loc>`);
    }
    expect(sitemap).not.toContain("/v2/");
    expect(sitemap).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  });

  it("web manifest uses German locale and theme colors from the palette", async () => {
    const manifest = JSON.parse(
      await readFile(path.join(publicDir, "manifest.webmanifest"), "utf8"),
    );
    expect(manifest.lang).toBe("de-DE");
    expect(manifest.theme_color).toBe("#3c5935");
    expect(manifest.background_color).toBe("#f7f4ec");
    expect(manifest.start_url).toBe("/");
  });

  it("JSON-LD graph includes business, person, website and FAQ entities", () => {
    const graph = homePageJsonLd()["@graph"] as Array<Record<string, unknown>>;
    const types = graph.flatMap((node) => {
      const t = node["@type"];
      return Array.isArray(t) ? t : [t];
    });
    expect(types).toContain("MedicalBusiness");
    expect(types).toContain("LocalBusiness");
    expect(types).toContain("Person");
    expect(types).toContain("WebSite");
    expect(types).toContain("FAQPage");
    const business = graph.find((n) =>
      (Array.isArray(n["@type"]) ? n["@type"] : [n["@type"]]).includes(
        "MedicalBusiness",
      ),
    );
    expect(business?.telephone).toBeTruthy();
    const address = business?.address as Record<string, string>;
    expect(address.addressLocality).toBe("Miltenberg");
    expect(address.addressRegion).toBe("BY");
    expect(address.addressCountry).toBe("DE");
    expect(address.streetAddress).toBeUndefined();
    expect(JSON.stringify(graph)).toContain("Landkreis Miltenberg");
    expect(JSON.stringify(graph)).not.toContain("Hauptstraße");
  });
});