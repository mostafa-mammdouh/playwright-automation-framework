import { test as base, Page, expect } from "@playwright/test";
export const product = { id: 1, name: "Blue Top", price: "Rs. 500" };
export class Shop {
  constructor(readonly page: Page) {}
  async open(path: string) {
    await this.page.goto(path, { waitUntil: "domcontentloaded" });
    await this.page
      .getByRole("button", { name: "Consent", exact: true })
      .click({ timeout: 600 })
      .catch(() => {});
  }
  async add(qty: number) {
    await this.open("/product_details/" + product.id);
    await this.page.locator("#quantity").fill(String(qty));
    await this.page.locator("button.cart").click();
    await this.page.getByText("View Cart", { exact: true }).first().click();
    await expect(this.page.locator("#product-1")).toContainText(product.name);
  }
}
export const test = base.extend<{ shop: Shop }>({
  shop: async ({ page }, use) => {
    await page.route(/doubleclick|googlesyndication|google-analytics/, (r) =>
      r.abort(),
    );
    await use(new Shop(page));
  },
});
export { expect };
