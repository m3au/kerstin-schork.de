import { expect, test } from "@playwright/test";

test.describe("live site / (mobile)", () => {
  test("homepage hero and region", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Kerstin Schork/i }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /Zu Hause im Raum Miltenberg/i })).toBeVisible();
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

  test("reduced-motion toggle updates document attribute", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Bewegung reduzieren/i }).first().click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.getAttribute("data-reduced-motion")))
      .toBe("true");
  });

  test("legal pages respond", async ({ page }) => {
    await page.goto("/impressum/");
    await expect(page.getByRole("heading", { level: 1, name: "Impressum" })).toBeVisible();
    await page.goto("/datenschutz/");
    await expect(page.getByRole("heading", { level: 1, name: /Datenschutz/i })).toBeVisible();
    await expect(page.locator('a[href^="tel:"]').first()).toBeVisible();
  });
});