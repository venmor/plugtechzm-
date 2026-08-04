import { expect, test } from "@playwright/test";

test("search and category URL navigation show valid non-featured products", async ({ page }) => {
  await page.goto("/?q=Canon#catalog");
  await expect(page.getByRole("button", { name: "All products" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#catalog").getByRole("heading", { name: "Canon EOS M50 Mark II Kit" })).toBeVisible();
  await expect(page.getByText("1 product found")).toBeVisible();

  await page.goto("/?category=smart-watches#catalog");
  await expect(page.getByRole("button", { name: "All products" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#catalog").getByRole("heading", { name: "Apple Watch Series 8 GPS 45mm" })).toBeVisible();
  await expect(page.getByText("1 product found")).toBeVisible();

  await page.goto("/?category=cameras#catalog");
  await expect(page.locator("#catalog").getByRole("heading", { name: "Canon EOS M50 Mark II Kit" })).toBeVisible();
  await expect(page.getByText("1 product found")).toBeVisible();

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByRole("button", { name: "Featured" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#catalog").getByRole("heading", { name: "iPhone 14 Pro 256GB" })).toBeVisible();
});

test("mobile sticky header stays compact and avoids horizontal overflow", async ({ page }) => {
  const viewports = [
    { width: 320, height: 568 },
    { width: 375, height: 667 },
    { width: 390, height: 844 },
    { width: 430, height: 844 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/");

    const stickyHeader = page.getByTestId("storefront-sticky-header");
    const stickyBox = await stickyHeader.boundingBox();
    expect(stickyBox?.height ?? 0).toBeLessThanOrEqual(Math.ceil(viewport.height * 0.25));

    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(horizontalOverflow).toBeLessThanOrEqual(1);
    await expect(page.getByRole("searchbox", { name: "Search PlugTechZM products" })).toBeVisible();
    await expect(page.locator("#catalog")).toBeVisible();
  }
});

test("product card title opens details and recently viewed appears after a product view", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#recently-viewed")).toHaveCount(0);

  await page.goto("/?category=cameras#catalog");
  await page.locator("#catalog").getByRole("link", { name: "Canon EOS M50 Mark II Kit" }).first().click();
  await expect(page).toHaveURL(/\/products\/canon-eos-m50-ex-display$/);
  await expect(page.getByRole("heading", { name: "Canon EOS M50 Mark II Kit" })).toBeVisible();

  await page.goto("/");
  await expect(page.locator("#recently-viewed")).toBeVisible();
  await expect(page.locator("#recently-viewed").getByRole("heading", { name: "Canon EOS M50 Mark II Kit" })).toBeVisible();
});
