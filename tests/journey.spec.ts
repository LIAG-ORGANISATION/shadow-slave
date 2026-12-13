import { test, expect } from "@playwright/test";
test("relief atlas keeps coordinates, reveals lore and opens the indicated place", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text().slice(-300));
  });
  await page.goto("fr/atlas.html");
  await expect(page.locator(".map canvas")).toBeVisible({ timeout: 10000 });
  await page.locator('.map [data-pin="cite-sombre"]').click();
  await expect(page.locator(".discovery h2")).toContainText("Cité");
  await page.locator(".discovery .visit").click();
  await expect(page.locator("#viewer")).toHaveAttribute("data-scene", "cite");
  await page.keyboard.press("Escape");
  await page.locator(".map-tools button").last().click();
  await expect(page.locator(".map canvas")).toHaveCount(0);
  await page.locator('.map [data-pin="fleche-cramoisie"]').click();
  await expect(page.locator(".discovery h2")).toContainText("Flèche");
  expect(errors).toEqual([]);
});
test("the viewer starts silent, changes ambience and returns from clean view", async ({
  page,
}) => {
  await page.goto("cite-sombre.html?visite=cite");
  const sound = page.getByRole("button", { name: "Soundscape" });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Hide interface" }).click();
  const viewer = page.locator("#viewer");
  await expect(viewer.locator(".rail")).toBeHidden();
  await expect(page.frameLocator("iframe").locator("main")).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(viewer.locator(".rail")).toBeVisible();
  await viewer.locator("a[href*='visite=trone']").click();
  await expect(viewer).toHaveAttribute("data-scene", "trone");
  await expect(viewer.locator("iframe")).toHaveAttribute("data-ready", "true", {
    timeout: 30000,
  });
  await expect(viewer.locator(".arrival")).toHaveCount(0);
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
});
test("completed volumes limit both languages, shared links, profiles and direct visits", async ({
  page,
}) => {
  await page.goto("fr/");
  await page.getByRole("link", { name: "Chroniques", exact: true }).click();
  const progress = page.locator("#progress");
  await expect(progress).toHaveValue("2");
  await expect(
    page.getByRole("button", { name: "Volume VII", exact: true }),
  ).toBeDisabled();
  await progress.selectOption("7");
  await page.getByRole("button", { name: "Volume VII", exact: true }).click();
  await expect(page.locator(".chapter h2")).toContainText("fleuve");
  await page.getByRole("link", { name: "English" }).click();
  await expect(progress).toHaveValue("7");
  await expect(page.locator(".chapter h2")).toContainText("river");
  await progress.selectOption("1");
  await expect(page.locator(".chapter h2")).not.toContainText("river");
  await page.goto("fr/chroniques.html#volume-9");
  await expect(page.locator(".chapter")).toHaveAttribute("data-volume", "1");
  await expect(page.locator(".chronicles")).not.toContainText("Kai");
  await page.goto("fr/sunny.html#volume-2");
  await expect(page.locator("[data-reading]")).toHaveAttribute(
    "data-reading",
    "1",
  );
  await expect(page.locator("#pair")).toHaveCount(0);
  await page.goto("fr/fleche-cramoisie.html?visite=fleche&vue=porte");
  await expect(page.locator(".locked")).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
});
test("mobile visitors can travel across the shore without reopening the atlas", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 710 });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("fr/ashen-barrow.html?visite=ile");
  await page.getByRole("button", { name: "Changer de lieu" }).click();
  await page.locator("#destinations button[data-target='fleche']").click();
  await expect(page.locator("#viewer")).toHaveAttribute("data-scene", "fleche");
  expect(
    await page
      .locator(".rail")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
});
test("an unsupported atlas keeps its runes, glossary and progression links usable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("atlas.html#ashen-barrow");
  await expect(page.getByText(/WebGL unavailable/)).toBeVisible();
  await expect(page.locator(".map canvas")).toHaveCount(0);
  await page.locator(".discovery a[href='#arbre-devoreur']").click();
  await expect(page.locator(".discovery h2")).toHaveText("Soul Devourer");
  await page.getByRole("link", { name: "Chronicles", exact: true }).click();
  await page.locator("#progress").selectOption("9");
  await page.getByRole("button", { name: "Cassie", exact: true }).click();
  await expect(page.locator(".branches li")).toHaveCount(4);
  await page.locator(".bond button").first().click();
  await expect(page.locator(".branches h3").first()).toContainText("Sunny");
  await page.getByRole("button", { name: "Echo", exact: true }).click();
  await expect(page.locator(".glossary a")).toHaveAttribute(
    "href",
    "echo.html",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
