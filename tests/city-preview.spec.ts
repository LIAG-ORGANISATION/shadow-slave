import { test, expect } from "@playwright/test";

test("the V4 comparison opens the selected view and light in the requested language", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  await page.goto("preview/cite-v4/");
  await expect(page.locator("h1")).toHaveText("Dark City");
  const explore = page.locator("#visit");
  await expect(explore).toHaveAttribute("href", "visite.html?lang=en#toits");
  await page.getByRole("link", { name: "FR" }).click();
  await expect(page.locator("h1")).toHaveText("La Cité sombre");
  await page.evaluate(() => document.fonts.ready);
  await page.setViewportSize({ width: 375, height: 720 });
  for (const [label, filename, params] of [
    ["Porte", "Porte", "#porte"],
    ["Remparts", "Remparts", "#remparts"],
    ["Toits", "Toits", "#toits"],
    ["Nuit", "PorteNuit", "&nuit=1#porte"],
  ] as const) {
    const tab = page.getByRole("button", { name: label, exact: true });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(explore).toHaveAttribute(
      "href",
      "visite.html?lang=fr" + params,
    );
    await expect(page.locator("#old")).toHaveAttribute(
      "src",
      "V3-" + filename + ".jpg",
    );
    await expect(page.locator("#new")).toHaveAttribute(
      "src",
      "V4-" + filename + ".jpg",
    );
    await page.evaluate(() =>
      Promise.all(Array.from(document.images, (img) => img.decode())),
    );
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  const slider = page.getByRole("slider");
  await slider.press("End");
  await expect(slider).toHaveValue("100");
  await explore.click();
  await expect(page.locator(".ready nav .on")).toHaveText("Porte", {
    timeout: 30000,
  });
  await expect(page.getByRole("button", { name: "Jour" })).toBeVisible();
  await page.getByRole("button", { name: "Toits" }).click();
  await expect(page.locator(".on")).toHaveText("Toits");
  expect(errors).toEqual([]);
});
