import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 3,
  timeout: 45000,
  expect: { timeout: 8000 },
  reporter: [
    ["line"],
    ["html", { open: "never" }],
    ["allure-playwright"],
    ["json", { outputFile: "results.json" }],
  ],
  use: {
    baseURL: process.env.BASE_URL || "https://automationexercise.com",
    proxy: process.env.TEST_PROXY
      ? { server: process.env.TEST_PROXY }
      : undefined,
    ignoreHTTPSErrors: process.env.TEST_TLS_LOCAL === "1",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: (["chromium", "firefox", "webkit"] as const).map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
});
