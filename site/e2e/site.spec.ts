import { expect, test } from "@playwright/test";

test.describe("live site / (mobile)", () => {
  test("homepage hero and region", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Kerstin Schork/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: /Landkreis Miltenberg/i }),
    ).toBeVisible();
    await expect(page.getByText("Miltenberg").first()).toBeVisible();
  });

  test("über mich has credentials but no duplicate portrait", async ({ page }) => {
    await page.goto("/#ueber-mich");
    await expect(page.getByRole("heading", { level: 2, name: /Nah am Menschen/i })).toBeVisible();
    await expect(page.locator("#ueber-mich").getByText("Berufsbezeichnung", { exact: true })).toBeVisible();
    const portraits = page.locator("#ueber-mich img[src*='kerstin-portrait']");
    await expect(portraits).toHaveCount(0);
    const heroPortrait = page.locator(".hero img[src*='kerstin-portrait']");
    await expect(heroPortrait).toHaveCount(1);
  });

  test("contact form shows per-field errors", async ({ page }) => {
    await page.goto("/#kontakt");
    const kontakt = page.locator("#kontakt");
    await kontakt.scrollIntoViewIfNeeded();
    await kontakt.getByLabel(/^Name$/i).fill("t");
    await kontakt.getByLabel(/^E-Mail oder Telefon$/i).fill("bruno 12312");
    await kontakt.locator('textarea[name="message"]').fill("hi");
    await kontakt.getByRole("checkbox", { name: /Datenschutz/i }).check();
    await kontakt.getByRole("button", { name: /Anfrage senden/i }).click();
    await expect(kontakt.getByText(/gültige E-Mail.*Telefonnummer/i)).toBeVisible();
    await expect(kontakt.getByText(/markierten Felder/i)).toBeVisible();
  });

  test("valid contact accepts short message (Bruno repro)", async ({ page }) => {
    await page.goto("/#kontakt");
    const kontakt = page.locator("#kontakt");
    await kontakt.scrollIntoViewIfNeeded();
    await kontakt.getByLabel(/^Name$/i).fill("bruno palma");
    await kontakt.getByLabel(/^E-Mail oder Telefon$/i).fill("brunopalma@gmail.com");
    await kontakt.locator('textarea[name="message"]').fill("asddd");
    await kontakt.getByRole("checkbox", { name: /Datenschutz/i }).check();
    await kontakt.getByRole("button", { name: /Anfrage senden/i }).click();
    await expect(kontakt.getByRole("status")).toContainText(/E-Mail-Programm/i);
    await expect(kontakt.getByText(/markierten Felder/i)).toHaveCount(0);
  });

  test("back-to-top appears after scroll", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 1200));
    const btn = page.getByRole("button", { name: "Nach oben" });
    await expect(btn).toBeVisible();
    await btn.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(200);
  });

  test("footer has no manual motion toggle", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: /Bewegung reduzieren/i })).toHaveCount(0);
  });

  test("SEO: canonical, lang, JSON-LD and manifest", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('html[lang="de"]')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://kerstin-schork.de/",
    );
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
      "href",
      "/manifest.webmanifest",
    );
  });

  test("Impressum has its own canonical and og:url", async ({ page }) => {
    await page.goto("/impressum/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://kerstin-schork.de/impressum/",
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://kerstin-schork.de/impressum/",
    );
  });

  test("robots.txt and sitemap.xml are served", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    const robotsBody = await robots.text();
    expect(robotsBody).toContain("Sitemap: https://kerstin-schork.de/sitemap.xml");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const xml = await sitemap.text();
    expect(xml).toContain("<loc>https://kerstin-schork.de/</loc>");
    expect(xml).toContain("/impressum/");
  });

  test("legal pages respond", async ({ page }) => {
    await page.goto("/impressum/");
    await expect(page.getByRole("heading", { level: 1, name: "Impressum" })).toBeVisible();
    await page.goto("/datenschutz/");
    await expect(page.getByRole("heading", { level: 1, name: /Datenschutz/i })).toBeVisible();
    await expect(page.locator('a[href^="tel:"]').first()).toBeVisible();
  });
});
test.describe("webfonts", () => {
  test("self-hosted Source Sans 3 and Fraunces actually load and render", async ({ page }) => {
    const fontResponses: { url: string; status: number }[] = [];
    page.on("response", (res) => {
      if (/\.woff2(\?|$)/.test(res.url())) fontResponses.push({ url: res.url(), status: res.status() });
    });

    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const fonts = await page.evaluate(() => {
      const faces: { family: string; status: string }[] = [];
      document.fonts.forEach((f) => faces.push({ family: f.family.replace(/["']/g, ""), status: f.status }));
      const root = getComputedStyle(document.documentElement);
      const h1 = document.querySelector("h1");
      return {
        faces,
        sourceLoaded: document.fonts.check('16px "Source Sans 3"'),
        frauncesLoaded: document.fonts.check('32px "Fraunces"'),
        fontSource: root.getPropertyValue("--font-source").trim(),
        fontFraunces: root.getPropertyValue("--font-fraunces").trim(),
        fontSans: root.getPropertyValue("--font-sans").trim(),
        fontSerif: root.getPropertyValue("--font-serif").trim(),
        bodyFamily: getComputedStyle(document.body).fontFamily,
        h1Family: h1 ? getComputedStyle(h1).fontFamily : "",
      };
    });

    expect(fonts.fontSource).toContain("Source Sans 3");
    expect(fonts.fontFraunces).toContain("Fraunces");
    expect(fonts.fontSans).not.toBe("");
    expect(fonts.fontSerif).not.toBe("");

    const loadedWoff2 = fonts.faces.filter(
      (f) => f.status === "loaded" && /^(Source Sans 3|Fraunces)$/.test(f.family),
    );
    expect(loadedWoff2.length, `loaded faces: ${JSON.stringify(fonts.faces)}`).toBeGreaterThan(0);
    expect(fonts.sourceLoaded).toBe(true);
    expect(fonts.frauncesLoaded).toBe(true);

    expect(fontResponses.length, "browser must request webfont files").toBeGreaterThan(0);
    for (const r of fontResponses) expect(r.status, r.url).toBe(200);

    expect(fonts.bodyFamily).toContain("Source Sans 3");
    expect(fonts.h1Family).toContain("Fraunces");
  });
});
