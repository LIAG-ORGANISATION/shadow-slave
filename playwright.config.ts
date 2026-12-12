import { defineConfig } from "@playwright/test";
import { launchOptions } from "./scripts/chromium";
const baseURL = "http://127.0.0.1:4189/shadow-slave/";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  timeout: 45000,
  webServer: {
    command: "node --import tsx scripts/serve.ts",
    url: baseURL,
    env: { PORT: "4189", NODE_ENV: "production" },
  },
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions,
  },
});
