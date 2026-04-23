import { expect, test } from "@playwright/test";

test("homepage exposes the main SEO and navigation entry points", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/^Pragmata Mods$/);
  await expect(page.locator("h1")).toHaveText("Pragmata Mods");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /pragmata mods/i);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://pragmatamods.lol/");
  await expect(page.getByRole("link", { name: /Explore the watch list/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Follow the install guide/i })).toBeVisible();

  const imagesLoaded = await page.evaluate(() =>
    Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0)
  );
  expect(imagesLoaded).toBe(true);
});

test("internal pages link together and expose content-rich sections", async ({ page }) => {
  await page.goto("/best-pragmata-mods/");
  await expect(page.getByRole("heading", { name: /Best Pragmata Mods to Watch First/i })).toBeVisible();
  await expect(page.getByText("FOV and Camera Tweaks")).toBeVisible();

  await page.getByRole("link", { name: /Install safely/i }).click();
  await expect(page).toHaveURL(/\/how-to-install-pragmata-mods\/$/);
  await expect(page.getByRole("heading", { name: /How to Install Pragmata Mods/i })).toBeVisible();
  await expect(page.getByText("Record your baseline build")).toBeVisible();

  await page.getByRole("link", { name: /Check the FAQ/i }).click();
  await expect(page).toHaveURL(/\/pragmata-mods-faq\/$/);
  await expect(page.getByRole("heading", { name: /Pragmata Mods FAQ/i })).toBeVisible();
  await expect(page.getByText("Does this website host Pragmata mod downloads?")).toBeVisible();
});

test("mobile layout stays within the viewport", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true
  });
  const page = await context.newPage();

  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Pragmata Mods");
  await page.getByRole("link", { name: /Explore the watch list/i }).click();
  await expect(page).toHaveURL(/\/best-pragmata-mods\/$/);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);

  await context.close();
});
