import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 3,
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName: browserName as "chromium" | "firefox" | "webkit" },
  })),
  use: {
    baseURL: "http://127.0.0.1:4188",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node scripts/preview.mjs 4188",
    url: "http://127.0.0.1:4188",
    reuseExistingServer: !process.env.CI,
  },
});
