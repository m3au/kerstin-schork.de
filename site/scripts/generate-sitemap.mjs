import { writeFile } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://kerstin-schork.de";
const lastmod = new Date().toISOString().slice(0, 10);

const routes = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/impressum/", changefreq: "yearly", priority: "0.3" },
  { loc: "/datenschutz/", changefreq: "yearly", priority: "0.3" },
  { loc: "/barrierefreiheit/", changefreq: "yearly", priority: "0.3" },
];

const body = routes
  .map(
    ({ loc, changefreq, priority }) => `  <url>
    <loc>${ORIGIN}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

const target = path.resolve(import.meta.dirname, "../public/sitemap.xml");
await writeFile(target, xml, "utf8");
console.log(`Wrote sitemap (${lastmod}) -> ${target}`);