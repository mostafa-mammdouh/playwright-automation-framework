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
