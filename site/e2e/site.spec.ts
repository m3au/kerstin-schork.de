import { expect, test } from "@playwright/test";

const V2 = "/v2";

test.describe("production / (unchanged)", () => {
  test("root homepage is still the current live site", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Kerstin Schork/i }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).not.toHaveText(
      /Mobile Wundversorgung in Miltenberg und Umgebung/i,
    );
  });

  test("root legal page responds", async ({ page }) => {
    await page.goto("/impressum/");
    await expect(page.getByRole("heading", { level: 1, name: "Impressum" })).toBeVisible();
  });
});

test.describe("preview /v2 (mobile)", () => {
  test("v2 pages are noindex", async ({ page }) => {
    await page.goto(`${V2}/`);
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toMatch(/noindex/i);
  });

  test("hero answers who/what/where and shows phone CTA", async ({ page }) => {
    await page.goto(`${V2}/`);
    await expect(
      page.getByRole("heading", { level: 1, name: /Mobile Wundversorgung in Miltenberg/i }),
    ).toBeVisible();
    await expect(page.getByText("Kerstin Schork").first()).toBeVisible();
    const phoneBtn = page.getByRole("link", { name: /Jetzt anrufen/i }).first();
    await expect(phoneBtn).toBeVisible();
    await expect(phoneBtn).toHaveAttribute("href", "tel:+4915224855342");
  });

  test("contact form shows field-level error for invalid phone/email", async ({ page }) => {
    await page.goto(`${V2}/#kontakt`);
    await page.getByLabel(/^Name$/i).fill("test");
    await page.getByLabel(/^Telefon oder E-Mail$/i).fill("bruno 12312");
    await page.getByLabel(/^Kurze Nachricht$/i).fill("testing kontakt form in website");
    await page.getByRole("checkbox", { name: /Datenschutz/i }).check();
    await page.getByRole("button", { name: /Anfrage senden/i }).click();
    await expect(page.getByRole("alert").filter({ hasText: /E-Mail|Telefon/i })).toBeVisible();
    await expect(page.getByText(/markierten Felder/i)).toBeVisible();
  });

  test("valid contact flow prepares mailto", async ({ page }) => {
    await page.goto(`${V2}/#kontakt`);
    await page.getByLabel(/^Name$/i).fill("Maria Test");
    await page.getByLabel(/^Telefon oder E-Mail$/i).fill("+49 152 24855342");
    await page.getByLabel(/^Kurze Nachricht$/i).fill("Bitte um Rückruf wegen Hausbesuch.");
    await page.getByRole("checkbox", { name: /Datenschutz/i }).check();
    await page.getByRole("button", { name: /Anfrage senden/i }).click();
    await expect(page.locator("#kontakt").getByRole("status")).toContainText(/E-Mail-Programm/i);
  });

  test("back-to-top appears after scroll", async ({ page }) => {
    await page.goto(`${V2}/`);
    await page.evaluate(() => window.scrollTo(0, 1200));
    const btn = page.getByRole("button", { name: "Nach oben" });
    await expect(btn).toBeVisible();
    await btn.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(200);
  });

  test("reduced-motion toggle updates document attribute", async ({ page }) => {
    await page.goto(`${V2}/`);
    await page.getByRole("button", { name: /Bewegung reduzieren/i }).first().click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.getAttribute("data-reduced-motion")))
      .toBe("true");
  });

  test("v2 legal pages stay under /v2/ and tel links resolve", async ({ page }) => {
    await page.goto(`${V2}/impressum/`);
    await expect(page.getByRole("heading", { level: 1, name: "Impressum" })).toBeVisible();
    const brand = page.getByRole("link", { name: /Kerstin Schork/i }).first();
    await expect(brand).toHaveAttribute("href", /\/v2\/?$/);
    await page.goto(`${V2}/datenschutz/`);
    await expect(page.getByRole("heading", { level: 1, name: /Datenschutz/i })).toBeVisible();
    await expect(page.locator('a[href^="tel:"]').first()).toBeVisible();
  });
});