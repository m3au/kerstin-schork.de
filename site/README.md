# kerstin-schork.de — source

Next.js static export for [kerstin-schork.de](https://kerstin-schork.de).

- **Production** (`/`, `/impressum/`, …) stays as committed at the repository root (unchanged by preview builds).
- **Preview** builds with `basePath: /v2` and `npm run export:sync` copies the export into `/v2/` only. Review at `https://kerstin-schork.de/v2/`.

```bash
npm ci
npm test
npm run build
npm run export:sync   # writes preview to ../v2, patches root robots.txt
npm run test:e2e      # serves repo root: tests /v2 + sanity-checks /
npm run check:links
```