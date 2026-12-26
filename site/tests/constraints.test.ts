import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FAQ_ITEMS } from "@/content/faq";
import { homePageJsonLd } from "@/lib/jsonld";

const siteRoot = path.resolve(import.meta.dirname, "..");
const srcRoot = path.join(siteRoot, "src");

async function collectSourceFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectSourceFiles(full)));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

describe("hard content constraints", () => {
  it("has no euro prices or team-training copy in source", async () => {
    const files = await collectSourceFiles(srcRoot);
    const corpus = (
      await Promise.all(files.map((file) => readFile(file, "utf8")))
    ).join("\n");

    expect(corpus).not.toMatch(/€|\bEUR\b|\beuro\b/i);
    expect(corpus).not.toMatch(
      /team[\s-]?schulung|teamschulung|firmenschulung|team[\s-]?training/i,
    );
    expect(corpus).not.toMatch(/\b24\s*\/\s*7\b|rund um die uhr erreichbar/i);
  });

  it("requires appointment wording and emergency notice on the homepage source", async () => {
    const home = await readFile(
      path.join(srcRoot, "components/HomeContent.tsx"),
      "utf8",
    );
    expect(home).toContain("Termine nach Vereinbarung");
    expect(home).toContain("112");
    expect(home).toContain("116 117");
    expect(home).not.toMatch(/notfall(?:dienst|versorgung).*sofort/i);
  });

  it("keeps FAQ and JSON-LD free of euro prices and emergency promises", () => {
    const faqText = FAQ_ITEMS.map((item) => `${item.question} ${item.answer}`).join(
      "\n",
    );
    expect(faqText).not.toMatch(/€|\bEUR\b/);
    expect(faqText).toContain("Termine nach Vereinbarung");
    expect(faqText).toContain("112");
    expect(faqText).toContain("116 117");

    const json = JSON.stringify(homePageJsonLd());
    expect(json).not.toMatch(/€|\bEUR\b|AggregateRating|reviewRating/i);
    expect(json).not.toContain("streetAddress");
    expect(json).not.toContain("Hauptstraße");
    expect(json).toContain('"addressRegion":"BY"');
  });

  it("keeps header region label Miltenberg & Umgebung", async () => {
    const siteConfig = await readFile(path.join(srcRoot, "lib/site.ts"), "utf8");
    expect(siteConfig).toContain("Miltenberg & Umgebung");
  });
});