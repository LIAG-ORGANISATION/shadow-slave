import { expect, test } from "@playwright/test";
import { character } from "../src/routes";
import { cast } from "../src/content/catalog";

test("the five profiles and gallery use the matching upright artwork", async ({
  page,
}) => {
  for (const id of cast) {
    await page.goto(id + ".html");
    const picture = page.locator(".art-stack img");
    await expect(picture).toHaveAttribute(
      "src",
      "media/" + character(id).film.file + ".webp",
    );
    await expect(picture).toHaveAttribute("alt", character(id).film.alt.en);
    expect(
      await picture.evaluate(async (el: HTMLImageElement) => {
        await el.decode();
        return el.naturalHeight > el.naturalWidth;
      }),
    ).toBe(true);
    await page.locator(".cast-links a[href^='duo']").click();
    await expect(page.locator("figure.current img")).toHaveAttribute(
      "src",
      "media/" + character(id).film.file + ".webp",
    );
    await expect(page.locator("video")).not.toHaveAttribute("src", /.+/);
    await page.locator("#animate").click();
    const video = page.locator("video");
    await expect(video).toHaveClass("ready");
    expect(
      await video.evaluate((v: HTMLVideoElement) => [
        v.videoHeight > v.videoWidth,
        v.duration,
        v.loop,
      ]),
    ).toEqual([true, 7, true]);
    await page.locator("#animate").click();
    await expect(video).toHaveJSProperty("paused", true);
  }
});

test("linked portrait thumbnails resolve inside both editions of the site", async ({
  page,
  baseURL,
}) => {
  for (const path of ["fr/sunny.html", "sunny.html"]) {
    await page.goto(path);
    const card = page.locator('.card a[href="nephis.html"] .pic');
    const image = await card.evaluate(
      (element) => getComputedStyle(element).backgroundImage,
    );
    expect(image).toContain(new URL("media/tableau-Nephis.webp", baseURL).href);
    await page.locator("#enlarge").click();
    await expect(page.locator("#art-modal img")).toHaveAttribute(
      "src",
      /tableau-Sunny.webp$/,
    );
    await page.keyboard.press("Escape");
  }
});

test("the moving gallery keeps one looping player through repeated transitions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  const player = page.locator("video");
  const requests = new Set<string>();
  page.on("request", (r) => {
    if (r.url().endsWith(".mp4")) requests.add(r.url());
  });
  await page.goto("fr/duo.html?de=sunny");
  for (let i = 0; i < 5; i++) {
    await expect(player).toHaveClass("ready");
    await page.keyboard.press(i % 2 ? "ArrowLeft" : "ArrowRight");
  }
  await expect(page.locator("h1")).toHaveText("Nephis");
  await expect(player).toHaveClass("ready");
  await expect(page.locator("#wall figure")).toHaveCount(1);
  await expect
    .poll(() => player.evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0.1);
  expect([...requests].map((url) => url.split("/").pop()).sort()).toEqual([
    "tableau-Nephis.mp4",
    "tableau-Sunny.mp4",
  ]);
  await page.locator("#animate").click();
  await expect(player).toHaveJSProperty("paused", true);
  await page.locator("#animate").click();
  await expect(player).toHaveJSProperty("paused", false);
});

test("an unavailable animation leaves the artwork visible and the next portrait playable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route("**/tableau-Effie.mp4", (route) => route.abort());
  await page.goto("fr/duo.html?de=effie");
  await expect(page.locator("#animate")).toBeHidden();
  await expect(page.locator("figure.current img")).toBeVisible();
  await page.locator("#switch").click();
  await expect(page.locator("#animate")).toBeVisible();
  await expect(page.locator("video")).toHaveClass("ready");
});
