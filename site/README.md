# kerstin-schork.de (site source)

Next.js static export for the live site at `/` on GitHub Pages.

```bash
cd site
npm ci
npm test
npm run build
npm run export:sync   # copies export to repo root (/)
npm run test:e2e
npm run check:links
```

Production HTML is committed at the repository root; `site/` is the editable source.