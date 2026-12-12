import { existsSync } from "node:fs";
const executablePath =
  process.env.CHROMIUM ||
  (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
export const launchOptions = {
  ...(executablePath ? { executablePath } : {}),
  args: ["--enable-unsafe-swiftshader"],
};
