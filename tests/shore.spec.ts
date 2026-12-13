import { test, expect } from "@playwright/test";

test("the shore slider preserves the selected shot across languages and links into the same 3D view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("preview/rivage/?scene=ile&vue=racines&lang=fr");
  await expect(page.locator("h1")).toHaveText("L’Arbre dévoreur");
  const range = page.getByRole("slider");
  await range.press("End");
  await expect(range).toHaveValue("100");
  await page.getByRole("button", { name: "Canopée" }).click();
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page.getByRole("button", { name: "Canopy" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  for (const [scene, shot, file] of [
    ["Dark City", "Roofs", "cite-toits"],
    ["Throne Room", "Throne", "trone-trone"],
    ["Coral Labyrinth", "Flood", "labyrinthe-submersion"],
  ] as const) {
    await page.getByRole("link", { name: scene, exact: true }).click();
    await page.getByRole("button", { name: shot, exact: true }).click();
    await expect(page.locator("#before")).toHaveAttribute("src", file + ".jpg");
    await expect(page.locator("#after")).toHaveAttribute(
      "src",
      "../../media/" + file + ".jpg",
    );
    await page.evaluate(() =>
      Promise.all(Array.from(document.images, (img) => img.decode())),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  }
  await page.getByRole("link", { name: "Explore in 3D" }).click();
  const frame = page.frameLocator("iframe");
  await expect(frame.locator(".ready nav .on")).toHaveText("Flood", {
    timeout: 30000,
  });
  await expect(frame.getByRole("button", { name: /^Day/ })).toBeVisible();
});

for (const scene of ["cite", "ile", "trone", "labyrinthe", "fleche"]) {
  test("matching stills without WebGL for " + scene, async ({ page }) => {
    await page.context().addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    const still = await page.context().newPage();

    await page.goto("preview/rivage/?lang=fr&scene=" + scene);
    const buttons = page.locator("#views button");
    await expect(buttons).toHaveCount(scene === "fleche" ? 7 : 4);
    for (const button of await buttons.all()) {
      await button.click();
      await page.evaluate(() =>
        Promise.all(Array.from(document.images, (img) => img.decode())),
      );
      const image = await page.locator("#before").getAttribute("src");
      const href = await page
        .locator("#visit")
        .evaluate((el) => (el as HTMLAnchorElement).href);
      await still.goto(href);
      await expect(still.locator(".fallback img")).toHaveAttribute(
        "src",
        "../media/" + image,
      );
    }
  });
}
