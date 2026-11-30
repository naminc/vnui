import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 3,
  use: {
    baseURL: "http://127.0.0.1:4188",
    browserName: "chromium",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node scripts/preview.mjs 4188",
    url: "http://127.0.0.1:4188",
    reuseExistingServer: !process.env.CI,
  },
});
