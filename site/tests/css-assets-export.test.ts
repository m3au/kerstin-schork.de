import { existsSync } from "node:fs";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Every asset referenced via url(...) in the exported stylesheets (webfonts
// under /_next/static/media/*.woff2, images, ...) must exist in the export and
// be non-empty. HTML-only link checks missed the missing woff2 files.

const siteRoot = path.resolve(import.meta.dirname, "..");
const outDir = path.join(siteRoot, "out");

async function walk(dir: string, predicate: (name: string) => boolean): Promise<string[]> {
  if (!existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full, predicate)));
    else if (predicate(entry.name)) files.push(full);
  }
  return files;
}

function cssUrls(css: string): string[] {
  return [...css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)'"\s][^)]*?))\s*\)/gi)].map(
    (m) => (m[1] ?? m[2] ?? m[3] ?? "").trim(),
  );
}

function resolveRef(cssFile: string, root: string, ref: string): string | null {
  if (!ref || ref.startsWith("data:") || ref.startsWith("#")) return null;
  if (/^(?:[a-z]+:)?\/\//i.test(ref)) return null;
  const clean = ref.split(/[?#]/)[0]!;
  if (!clean) return null;
  if (clean.startsWith("/")) return path.join(root, decodeURIComponent(clean.slice(1)));
  return path.resolve(path.dirname(cssFile), decodeURIComponent(clean));
}

async function missingCssAssets(root: string): Promise<{ refs: number; fonts: number; missing: string[] }> {
  const cssFiles = await walk(path.join(root, "_next", "static"), (n) => n.endsWith(".css"));
  const missing: string[] = [];
  let refs = 0;
  let fonts = 0;
  for (const cssFile of cssFiles) {
    const css = await readFile(cssFile, "utf8");
    for (const ref of cssUrls(css)) {
      const target = resolveRef(cssFile, root, ref);
      if (!target) continue;
      refs += 1;
      if (/\.woff2?$/i.test(target)) fonts += 1;
      try {
        const s = await stat(target);
        if (!s.isFile() || s.size === 0) missing.push(`${path.relative(root, cssFile)} -> ${ref} (empty)`);
      } catch {
        missing.push(`${path.relative(root, cssFile)} -> ${ref} (missing)`);
      }
    }
  }
  return { refs, fonts, missing, cssCount: cssFiles.length } as never;
}

describe.skipIf(!existsSync(path.join(outDir, "index.html")))("exported CSS asset references", () => {
  it("every url(...) in out/_next/static/**/*.css resolves to a non-empty file in out/", async () => {
    const result = (await missingCssAssets(outDir)) as unknown as {
      refs: number;
      fonts: number;
      missing: string[];
      cssCount: number;
    };
    expect(result.cssCount).toBeGreaterThan(0);
    expect(result.fonts, "expected the exported CSS to reference the self-hosted webfonts").toBeGreaterThanOrEqual(10);
    expect(result.missing).toEqual([]);
  });

  it("every referenced webfont is a real WOFF2 file", async () => {
    const mediaDir = path.join(outDir, "_next", "static", "media");
    const cssFiles = await walk(path.join(outDir, "_next", "static", "css"), (n) => n.endsWith(".css"));
    const referenced = new Set<string>();
    for (const cssFile of cssFiles) {
      for (const ref of cssUrls(await readFile(cssFile, "utf8"))) {
        if (ref.includes("/_next/static/media/")) referenced.add(path.basename(ref.split(/[?#]/)[0]!));
      }
    }
    expect(referenced.size).toBeGreaterThanOrEqual(10);
    for (const name of referenced) {
      const bytes = await readFile(path.join(mediaDir, name));
      expect(bytes.subarray(0, 4).toString("latin1"), `${name} magic`).toBe("wOF2");
    }
  });
});


// base.css (captured from an earlier next/font build) defines --font-source and
// --font-fraunces only on the Next font classes .__variable_bea9d5 /
// .__variable_c6479f, which no page carries. They must also be defined on
// :root, otherwise --font-sans / --font-serif are invalid and no webfont loads.

function ruleBodies(css: string, selector: RegExp): string[] {
  const bodies: string[] = [];
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (selector.test(m[1]!.trim())) bodies.push(m[2]!);
  }
  return bodies;
}

function declaration(bodies: string[], prop: string): string | null {
  for (const body of bodies) {
    const m = body.match(new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`));
    if (m) return m[1]!.trim();
  }
  return null;
}

function normalizeFamily(value: string): string {
  // CSS escapes such as "Source Sans\\ 3" in @font-face become "source sans 3".
  return value.replace(/\\(\s)/g, "$1").replace(/["']/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

describe.skipIf(!existsSync(path.join(outDir, "index.html")))("exported CSS font variables", () => {
  it("defines --font-source and --font-fraunces on :root with the @font-face family names", async () => {
    const cssFiles = await walk(path.join(outDir, "_next", "static", "css"), (n) => n.endsWith(".css"));
    const css = (await Promise.all(cssFiles.map((f) => readFile(f, "utf8")))).join("\n");

    const rootBodies = ruleBodies(css, /(^|,)\s*(:root|html)\s*(,|$)/);
    expect(rootBodies.length).toBeGreaterThan(0);

    const faceFamilies = new Set(
      [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)]
        .map((m) => m[1]!.match(/font-family\s*:\s*([^;]+)/)?.[1] ?? "")
        .map(normalizeFamily),
    );

    for (const [variable, family] of [
      ["--font-source", "source sans 3"],
      ["--font-fraunces", "fraunces"],
    ] as const) {
      const value = declaration(rootBodies, variable);
      expect(value, `${variable} must be defined on :root`).not.toBeNull();
      const first = normalizeFamily(value!.split(",")[0]!);
      expect(first, `${variable} should start with ${family}`).toBe(family);
      expect(faceFamilies.has(first), `${variable} must match an @font-face family`).toBe(true);
    }

    // --font-sans / --font-serif must resolve through those variables.
    expect(declaration(rootBodies, "--font-sans")).toContain("var(--font-source)");
    expect(declaration(rootBodies, "--font-serif")).toContain("var(--font-fraunces)");
  });
});
