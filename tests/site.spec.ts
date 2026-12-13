import { test as base, expect } from "@playwright/test";
import { entryIds, entries } from "../src/content/catalog";
import { scenes } from "../src/scenes/config";

const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

test("carousel, favorites, filters and stored language", async ({ page }) => {
  const requested: string[] = [];
  page.on("request", (req) => requested.push(req.url()));
  await page.goto("./");
  const cards = page.locator(".card");
  await expect(cards).toHaveCount(entryIds.length);
  await page.getByRole("button", { name: "Next place" }).click();
  await expect(page.locator("h1:visible")).toHaveText("Bright Castle");
  await page.getByRole("button", { name: "Previous place" }).click();
  const visit = page.getByRole("button", { name: "Explore in 3D" });
  await visit.hover();
  // Only the clipped pseudo-elements should paint the button's silhouette.
  await expect(visit).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.getByRole("button", { name: "Characters" }).click();
  await expect(cards).toHaveCount(5);
  await page.getByRole("button", { name: "Favorite · Sunny" }).click();
  await page.getByRole("link", { name: "Favorites", exact: true }).click();
  await expect(cards).toHaveCount(1);
  await cards.locator("a").click();
  await page.locator(".eras button").last().click();
  await page.getByRole("link", { name: "Français" }).click();
  await expect(page).toHaveURL(/fr\/sunny.html#volume-2$/);
  await expect(
    page.getByRole("button", { name: "Favori · Sunny" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.goto("./");
  await expect(page).toHaveURL(/fr\/index.html$/);
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/shadow-slave\/index.html$/);
  expect(
    requested.some((s) => s.includes("media/ile.html") || s.endsWith(".mp4")),
  ).toBeFalsy();
});

test("cross-language search, keyboard navigation and shared atlas pins", async ({
  page,
}) => {
  for (const [url, term] of [
    ["fr/", "soul devourer"],
    ["./", "arbre devoreur"],
  ] as const) {
    await page.goto(url);
    await expect(page.locator("#search")).toBeEnabled();
    await page.keyboard.press("/");
    await page.getByRole("searchbox").fill(term);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/arbre-devoreur.html$/);
    await page.locator(".maplink").click();
    await expect(page.locator(".map .here")).toHaveAttribute(
      "data-pin",
      "ashen-barrow",
    );
  }
  await page.getByRole("button", { name: "Waking World" }).click();
  await page.locator(".legend:visible a").first().click();
  await expect(page).toHaveURL(/peripherie.html$/);
  await page.locator(".maplink").click();
  await expect(page.locator(".map .here")).toHaveAttribute(
    "data-pin",
    "peripherie",
  );
});

test("volume comparison, linked profiles and gallery controls", async ({
  page,
}) => {
  await page.goto("sunny.html#volume-2");
  await expect(page.locator("[data-reading] h2")).toHaveText("A face to hide");
  await page.locator("#pair").click();
  await expect(page.locator("#art-modal.both")).toBeVisible();
  await page.locator("#swap").click();
  await expect(page.locator("#swap")).toHaveText("Compare volumes");
  await page.keyboard.press("Escape");
  await page.locator(".cast-list a", { hasText: "Kai" }).click();
  await page.locator(".city-portrait").click();
  await expect(page.locator("h1")).toHaveText("Kai");
  await expect(page.locator("figure.current")).toBeVisible();
  await expect(page.locator("video")).not.toHaveAttribute("src", /.+/);
  await page.keyboard.press("h");
  await expect(page.locator("#restore")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/duo.html\?de=sunny#volume-2$/);
  await page.getByRole("link", { name: "Français" }).click();
  await expect(page).toHaveURL(/fr\/duo.html\?de=sunny#volume-2$/);
  await page.getByRole("button", { name: "Lecture" }).click();
  await expect(page.locator("video")).toHaveAttribute(
    "src",
    /tableau-Sunny.mp4/,
  );
  await expect(page.locator("video")).toHaveClass("ready");
  await page.locator("#animate").click();
  await expect(page.locator("#animate")).toHaveText("Lecture");
  await page.locator("#back").click();
  await expect(page).toHaveURL(/fr\/sunny.html#volume-2$/);
});

test("WebGL scene loads on demand, compares and releases the iframe", async ({
  page,
}) => {
  await page.goto("ashen-barrow.html");
  await page.getByRole("button", { name: "Explore in 3D" }).click();
  const f = page.frameLocator("iframe");
  await expect(f.locator(".ready nav")).toBeVisible({ timeout: 30000 });
  await f.getByText("Roots", { exact: true }).click();
  await f.getByText("Night", { exact: true }).click();
  await expect(f.getByText("Day", { exact: true })).toBeVisible();
  await page.locator("#compare").click();
  await expect(page.locator(".reference")).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Close scene" }).click();
  await expect(page.locator("iframe")).toHaveCount(0);
});

test("all deep links have a fallback when WebGL is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  for (const [scene, { entry }] of Object.entries(scenes)) {
    const view =
      scene === "cite" ? "horizon" : scene === "fleche" ? "interieur" : "";
    await page.goto("fr/" + entry + ".html?visite=" + scene + "&vue=" + view);
    const image = page.locator(".fallback img");
    await expect(image).toHaveAttribute(
      "src",
      "../media/" + scene + (view ? "-" + view : "") + ".jpg",
    );
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.locator("#compare").click();
    await expect(page.locator(".reference")).toBeVisible();
  }
});

for (const lang of ["en", "fr"] as const)
  test(
    "pre-rendered content and mobile layout in " + lang,
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 820 });
      const prefix = lang === "fr" ? "fr/" : "";
      for (const id of ["index", "atlas", ...entryIds] as const) {
        await page.goto(prefix + id + ".html");
        await page.evaluate(() => document.fonts.ready);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          id,
        ).toBe(true);
        if (id !== "index" && id !== "atlas")
          await expect(page.locator("h1")).toHaveText(entries[id][lang].name);
      }
    },
  );

test("spire camera and French deep link update the comparison and exit", async ({
  page,
}) => {
  await page.goto("fr/fleche-cramoisie.html?visite=fleche&vue=interieur");
  const viewer = page.locator("#viewer");
  const frame = page.frameLocator("iframe");
  await expect(viewer).toHaveAttribute("data-angle", "4");
  await expect(frame.locator(".ready nav")).toBeVisible({ timeout: 30000 });
  await frame.getByRole("button", { name: "Porte", exact: true }).click();
  await expect(viewer).toHaveAttribute("data-angle", "6", { timeout: 10000 });
  await expect(viewer.getByRole("link", { name: "La Porte" })).toHaveAttribute(
    "href",
    "porte.html",
  );
  await page.locator("#compare").click();
  await expect(viewer.getByRole("img")).toHaveAccessibleName(/rayon d’or/);
});
test("legacy links remain usable", async ({ page }) => {
  await page.goto("fr/vestiaire.html?de=nephis");
  await expect(page).toHaveURL(/fr\/duo.html\?de=nephis$/);
  await expect(page.locator("h1")).toHaveText("Nephis");
  await page.goto("vestiaire.html");
  await expect(page).toHaveURL(/\/cassie.html$/);
});
test("old favorite IDs survive migration and edits sync across tabs", async ({
  page,
  context,
}) => {
  await page.goto("./");
  await page.evaluate(() =>
    localStorage.setItem(
      "rivage-favoris",
      JSON.stringify(["sunny", "stale", 42]),
    ),
  );
  await page.goto("favoris.html");
  await expect(page.locator(".card h3")).toHaveText("Sunny");
  const other = await context.newPage();
  try {
    await other.goto("fr/sunny.html");
    const favorite = other.getByRole("button", { name: "Favori · Sunny" });
    await expect(favorite).toHaveAttribute("aria-pressed", "true");
    await favorite.click();
    await expect(page.locator("#empty")).toBeVisible();
  } finally {
    await other.close();
  }
});

test("Dark City opens at the horizon, switches light and returns to the ramparts", async ({
  page,
}) => {
  await page.goto("cite-sombre.html?visite=cite&vue=horizon");
  const frame = page.frameLocator("iframe");
  const view = (name: string) =>
    frame.getByRole("button", { name, exact: true });
  await expect(frame.locator(".ready nav")).toBeVisible({ timeout: 30000 });
  await expect(view("Horizon")).toHaveAttribute("aria-pressed", "true");
  await view("Night").click();
  await expect(view("Day")).toBeVisible();
  await view("Ramparts").click();
  await expect(view("Ramparts")).toHaveAttribute("aria-pressed", "true");
  await view("Day").click();
  await expect(view("Night")).toBeVisible();
});
