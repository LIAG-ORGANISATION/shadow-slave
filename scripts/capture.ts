import { chromium, type Page } from "@playwright/test";
import { once } from "node:events";
import { mkdir, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { scenes } from "../src/scenes/config";
import { launchOptions } from "./chromium";
import { prefix, createSiteServer } from "./server";

const {
  values: { label = String(Date.now()), fallback = false },
} = parseArgs({
  options: { label: { type: "string" }, fallback: { type: "boolean" } },
});
if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(label))
  throw new Error(
    "Use a short label with letters, digits, underscores or dashes",
  );
const directory = ".captures/" + label;
await mkdir(".captures", { recursive: true });
await mkdir(directory);

const desktop = { width: 1280, height: 800 };
const mobile = { width: 390, height: 844 };
const deviceScaleFactor = 1;
const reducedMotion = "reduce";
const server = createSiteServer();
server.listen(0, "127.0.0.1");
await once(server, "listening");
try {
  const address = server.address();
  if (!address || typeof address === "string")
    throw new Error("Missing local server port");
  const baseURL = "http://127.0.0.1:" + address.port + prefix;
  const browser = await chromium.launch(launchOptions);
  try {
    const shots: {
      file: string;
      route: string;
      viewport: typeof desktop;
      mode: string;
    }[] = [];
    async function capture(
      name: string,
      route: string,
      viewport: typeof desktop,
      prepare: (page: Page) => Promise<string>,
    ) {
      const page = await browser.newPage({
        baseURL,
        viewport,
        deviceScaleFactor,
        reducedMotion,
      });
      try {
        if (fallback)
          await page.addInitScript(() => {
            HTMLCanvasElement.prototype.getContext = () => null;
          });
        await page.goto(route);
        const mode = await prepare(page);
        for (const frame of page.frames())
          await frame.evaluate(async () => {
            await document.fonts.ready;
          });
        const file = name + ".png";
        await page.screenshot({
          path: directory + "/" + file,
          animations: "disabled",
        });
        shots.push({ file, route, viewport, mode });
        console.log(file, mode);
      } finally {
        await page.close();
      }
    }
    await capture("home-hover", "./", desktop, async (page) => {
      await page.locator("#search:enabled").waitFor({ state: "attached" });
      await page.getByRole("button", { name: "Explore in 3D" }).hover();
      return "hover";
    });
    await capture("home-fr", "fr/", mobile, async (page) => {
      await page.locator("#search:enabled").waitFor({ state: "attached" });
      return "mobile";
    });
    await capture("gallery", "duo.html?de=kai", desktop, async (page) => {
      await page
        .locator("figure.current img")
        .first()
        .evaluate(async (img) => {
          if (img instanceof HTMLImageElement) await img.decode();
        });
      return "portrait";
    });
    for (const [id, { entry }] of Object.entries(scenes)) {
      const route = entry + ".html?visite=" + id;
      await capture(id, route, desktop, sceneReady);
      if (id === "cite")
        await capture(
          "cite-horizon",
          route + "&vue=horizon",
          desktop,
          sceneReady,
        );
    }
    async function sceneReady(page: Page) {
      const still = page.locator(".fallback img");
      await page.locator("iframe").or(still).waitFor();
      if (await still.isVisible()) {
        await still.evaluate(async (img) => (img as HTMLImageElement).decode());
        return "fallback";
      }
      await page.frameLocator("iframe").locator(".ready nav").waitFor();
      return "webgl";
    }
    const manifest = {
      label,
      chromium: browser.version(),
      deviceScaleFactor,
      reducedMotion,
      forcedFallback: fallback,
      shots,
    };
    await writeFile(
      directory + "/manifest.json",
      JSON.stringify(manifest, null, 2) + "\n",
    );
    console.log(directory);
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
