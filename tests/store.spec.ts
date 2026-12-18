import { test, expect, product } from "../shop";
test("product search", async ({ shop, page }, info) => {
  await shop.open("/products");
  await page.fill("#search_product", product.name);
  await page.click("#submit_search");
  await expect(page.locator(".productinfo").first()).toContainText(
    product.name,
  );
  await page.screenshot({ path: info.outputPath("search.png") });
});
test("guest checkout requires login", async ({ shop, page }) => {
  await shop.add(2);
  await expect(page.locator(".cart_total_price")).toContainText("1000");
  await page.locator(".check_out").click();
  await expect(page.locator("#checkoutModal")).toContainText("Register");
});
test("invalid login", async ({ shop, page }) => {
  await shop.open("/login");
  await page.fill("[data-qa=login-email]", "qa.invalid@example.invalid");
  await page.fill("[data-qa=login-password]", crypto.randomUUID());
  await page.click("[data-qa=login-button]");
  await expect(page.locator(".login-form")).toContainText("incorrect");
});
test("required email", async ({ shop, page }) => {
  await shop.open("/login");
  await page.click("[data-qa=login-button]");
  expect(
    await page
      .locator("[data-qa=login-email]")
      .evaluate((el: HTMLInputElement) => el.validity.valueMissing),
  ).toBe(true);
});
test("catalog API", async ({ request }) => {
  const r = await request.get("/api/productsList");
  expect(r.ok()).toBeTruthy();
  expect((await r.json()).products).toContainEqual(
    expect.objectContaining(product),
  );
});
test.describe("Signed-in shopper", () => {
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
    await expect(page).toHaveURL(
      /^https:\/\/automationexercise\.com\/login\/?$/,
    );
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
});
