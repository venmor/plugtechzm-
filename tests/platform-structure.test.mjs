import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function exists(path) {
  try {
    await access(new URL(path, root));
    return true;
  } catch {
    return false;
  }
}

test("version 4 separates customer storefront from business admin", async () => {
  assert.equal(await exists("index.html"), false, "root single-page HTML must not be the app entry point");
  assert.equal(await exists("styles.css"), false, "root single CSS file must not exist");
  assert.equal(await exists("script.js"), false, "root single JS file must not exist");

  const customerPage = await readFile(new URL("apps/web/src/app/page.tsx", root), "utf8");
  const customerExplorer = await readFile(new URL("apps/web/src/components/customer/ProductExplorer.tsx", root), "utf8");
  const customerHeader = await readFile(new URL("apps/web/src/components/shared/SiteHeader.tsx", root), "utf8");
  const customerFooter = await readFile(new URL("apps/web/src/components/shared/SiteFooter.tsx", root), "utf8");
  const sitemap = await readFile(new URL("apps/web/src/app/sitemap.ts", root), "utf8");
  const adminPage = await readFile(new URL("apps/web/src/app/admin/page.tsx", root), "utf8");

  assert.match(customerPage, /ProductExplorer/);
  assert.match(customerExplorer, /Shop catalogue/);
  assert.match(customerPage, /CategoryShortcuts/);
  assert.match(customerPage, /ProductRecommendations/);
  assert.match(customerPage, /ReviewCarousel/);
  assert.match(customerPage, /CommonQuestions/);
  assert.doesNotMatch(customerPage, /CustomerGuide/);
  assert.doesNotMatch(customerPage, /Operations dashboard/);
  assert.doesNotMatch(customerHeader, /\/admin|Business Admin/);
  assert.doesNotMatch(customerFooter, /\/admin|Admin dashboard|Business/);
  assert.doesNotMatch(sitemap, /\/admin/);
  assert.match(adminPage, /Operations dashboard/);
  assert.match(adminPage, /ProductAdminTable/);
  assert.match(adminPage, /ManagementSettingsPanel/);
});

test("styling is modularized into feature css modules", async () => {
  const cssModules = await findCssModules(new URL("apps/web/src/", root));
  assert.ok(cssModules.length >= 8, "expected multiple CSS modules instead of one stylesheet");

  const globals = await readFile(new URL("apps/web/src/app/globals.css", root), "utf8");
  assert.match(globals, /--primary/);
  assert.doesNotMatch(globals, /product-card/);
});

test("whatsapp number is updated across platform code", async () => {
  const brand = await readFile(new URL("packages/shared/src/brand.ts", root), "utf8");
  const env = await readFile(new URL(".env.example", root), "utf8");
  const customerHeader = await readFile(new URL("apps/web/src/components/shared/SiteHeader.tsx", root), "utf8");
  const customerFooter = await readFile(new URL("apps/web/src/components/shared/SiteFooter.tsx", root), "utf8");
  const hero = await readFile(new URL("apps/web/src/components/customer/Hero.tsx", root), "utf8");
  const allFiles = [
    brand,
    env,
    customerHeader,
    await readFile(new URL("apps/api/src/modules/notifications/notifications.service.ts", root), "utf8"),
  ].join("\n");

  assert.match(brand, /0770848728/);
  assert.match(brand, /260770848728/);
  assert.doesNotMatch(env, /NEXT_PUBLIC_WHATSAPP_NUMBER|PUBLIC_WHATSAPP_NUMBER/);
  assert.doesNotMatch([customerHeader, customerFooter, hero].join("\n"), /0770848728|260770848728/);
  assert.doesNotMatch(allFiles, /260977000000|0770000000|0977000000/);
});

test("nestjs api modules, settings management, and prisma models exist", async () => {
  const appModule = await readFile(new URL("apps/api/src/app.module.ts", root), "utf8");
  const prismaSchema = await readFile(new URL("prisma/schema.prisma", root), "utf8");

  for (const moduleName of ["AuthModule", "CatalogModule", "InventoryModule", "OrdersModule", "LaybyModule", "NotificationsModule", "AuditModule", "SettingsModule", "ReviewsModule"]) {
    assert.match(appModule, new RegExp(moduleName));
  }

  for (const modelName of ["Product", "InventoryItem", "Order", "LaybyAccount", "AuditLog", "Role", "Permission", "ManagementSetting"]) {
    assert.match(prismaSchema, new RegExp(`model ${modelName}`));
  }
});

test("version 4 branding assets and customer education exist", async () => {
  assert.equal(await exists("apps/web/public/plugtech2nd.png"), true, "expected the supplied PlugTechZM logo in public assets");

  const guide = await readFile(new URL("apps/web/src/components/customer/CustomerGuide.tsx", root), "utf8");
  const whatsappAction = await readFile(new URL("apps/web/src/components/customer/WhatsAppAction.tsx", root), "utf8");
  const settingsPanel = await readFile(new URL("apps/web/src/components/admin/ManagementSettingsPanel.tsx", root), "utf8");

  assert.match(guide, /Layby/);
  assert.match(guide, /IMEI or serial check/);
  assert.match(whatsappAction, /contact\/whatsapp/);
  assert.match(settingsPanel, /Save settings/);
});

test("customer storefront prioritizes commerce discovery", async () => {
  const header = await readFile(new URL("apps/web/src/components/shared/SiteHeader.tsx", root), "utf8");
  const hero = await readFile(new URL("apps/web/src/components/customer/Hero.tsx", root), "utf8");
  const explorer = await readFile(new URL("apps/web/src/components/customer/ProductExplorer.tsx", root), "utf8");
  const card = await readFile(new URL("apps/web/src/components/customer/ProductCard.tsx", root), "utf8");
  const recommendations = await readFile(new URL("apps/web/src/components/customer/ProductRecommendations.tsx", root), "utf8");
  const prompt = await readFile(new URL("apps/web/src/components/customer/NewArrivalsPrompt.tsx", root), "utf8");
  const reviews = await readFile(new URL("packages/shared/src/reviews.ts", root), "utf8");

  assert.match(header, /role="search"/);
  assert.match(header, /Deals/);
  assert.match(header, /New arrivals/);
  assert.match(hero, /getHeroProducts/);
  assert.match(explorer, /Show more products/);
  assert.match(explorer, /Max budget/);
  assert.match(card, /getAvailabilityMessage/);
  assert.match(recommendations, /readRecentlyViewed/);
  assert.match(recommendations, /Recommended for you/);
  assert.match(prompt, /PROMPT_DELAY_MS = 12000/);
  assert.match(reviews, /source: "seed-demo"/);
  assert.doesNotMatch(card, /branch\\.city/);
});

async function findCssModules(directoryUrl) {
  const entries = await readdir(directoryUrl, { withFileTypes: true });
  const matches = [];

  for (const entry of entries) {
    const entryUrl = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directoryUrl);
    if (entry.isDirectory()) {
      matches.push(...(await findCssModules(entryUrl)));
    } else if (entry.name.endsWith(".module.css")) {
      matches.push(entryUrl.pathname);
    }
  }

  return matches;
}
