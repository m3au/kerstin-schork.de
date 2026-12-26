# kerstin-schork.de — source

Next.js static export for [kerstin-schork.de](https://kerstin-schork.de). The deployed GitHub Pages files at the repository root are generated from `site/out` via `npm run export:sync`.

```bash
npm ci
npm test
npm run build
npm run test:e2e
npm run check:links
npm run export:sync   # copies out/ to repo root (run from site/)
```