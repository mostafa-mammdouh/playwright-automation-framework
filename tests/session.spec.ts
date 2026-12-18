import { test, expect } from "../shop";
// Traces, recordings and screenshots could include the demo session.
test.use({ trace: "off", screenshot: "off", video: "off" });
test("authenticated session survives reload", async ({
  shop,
  page,
  browser,
}) => {
  const { DEMO_EMAIL: email, DEMO_PASSWORD: password } = process.env;
  test.skip(!email || !password, "Requires dedicated demo account");
  await shop.open("/login");
  await expect(page).toHaveURL(/^https:\/\/automationexercise\.com\/login\/?$/);
  await page.fill("[data-qa=login-email]", email!);
  await page.fill("[data-qa=login-password]", password!);
  await page.click("[data-qa=login-button]");
  await expect(page.locator('a[href="/logout"]')).toBeVisible({
    timeout: 15000,
  });
  const restored = await browser.newContext({
    storageState: await page.context().storageState(),
  });
  try {
    const tab = await restored.newPage();
    await tab.goto("https://automationexercise.com/", {
      waitUntil: "domcontentloaded",
    });
    await expect(tab.locator('a[href="/logout"]')).toBeVisible();
    await tab.reload({ waitUntil: "domcontentloaded" });
    await expect(tab.locator('a[href="/logout"]')).toBeVisible();
  } finally {
    await restored.close();
  }
});
