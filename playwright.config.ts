import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const baseURL = "http://127.0.0.1:4189/shadow-slave/";
const executablePath =
  process.env.CHROMIUM ||
  (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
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
    launchOptions: {
      ...(executablePath ? { executablePath } : {}),
      args: ["--enable-unsafe-swiftshader"],
    },
  },
});
