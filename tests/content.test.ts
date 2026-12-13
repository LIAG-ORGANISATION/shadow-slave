import * as spire from "../src/scenes/spire";
import * as hall from "../src/scenes/hall";
import * as barrow from "../src/scenes/barrow";
import * as reef from "../src/scenes/reef";
import * as cityArchitecture from "../src/scenes/city-architecture";
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { entries, entryIds, cast, worlds } from "../src/content/catalog";
import { cityAtmosphere } from "../src/scenes/city-atmosphere";
import { search } from "../src/content/search";
import { sceneAssets, scenes, spireAngle } from "../src/scenes/config";
import {
  alternate,
  adjacent,
  character,
  galleryId,
  pages,
  pageUrl,
} from "../src/routes";

test("all entries, links, map positions and portraits are consistent", () => {
  assert.equal(new Set(pages).size, pages.length);
  for (const id of entryIds) {
    const entry = entries[id];
    for (const key of entry.links)
      assert.ok(entries[key], id + " links to " + key);
    for (const lang of ["en", "fr"] as const) {
      for (const text of Object.values(entry[lang]))
        assert.ok(text, id + " " + lang);
    }
    if (entry.kind === "place") {
      const { world, x, y } = entry.position;
      assert.ok(worlds[world] && x >= 0 && x <= 100 && y >= 0 && y <= 100, id);
      if (entry.pin) {
        const pin = entries[entry.pin];
        assert.ok(
          pin.kind === "place" && !pin.pin && pin.position.world === world,
        );
      }
    }
    if (entry.kind === "character") {
      assert.equal(Boolean(entry.en.second), Boolean(entry.fr.second));
      assert.ok(cast.some((person) => person === id));
      for (const ext of ["webp", "mp4"])
        assert.ok(existsSync("docs/media/" + entry.film.file + "." + ext));
    }
  }
  for (const key of cast) assert.equal(character(key).kind, "character");
});
test("search ranks names in both languages and ignores accents", () => {
  for (const id of entryIds)
    for (const lang of ["en", "fr"] as const)
      assert.equal(search(entries[id][lang].name)[0], id);
  assert.equal(search("ARBRE devoreur")[0], "arbre-devoreur");
  assert.equal(search("Lost from Light")[0], "sunny");
  assert.deepEqual(search("nonexistent term xyz"), []);
});
test("gallery wraps and URLs preserve historical names", () => {
  assert.equal(adjacent("kai", 1), "sunny");
  assert.equal(adjacent("sunny", -1), "kai");
  assert.equal(galleryId("unknown"), "sunny");
  assert.equal(alternate("cite-sombre", "en", "fr"), "fr/cite-sombre.html");
  assert.equal(alternate("duo", "fr", "en"), "../duo.html");
});
test("scene assets and camera messages use the documented contract", () => {
  for (const [id, scene] of Object.entries(scenes)) {
    const entry = entries[scene.entry];
    assert.ok(entry.kind === "place" && entry.scene === id);
    for (const link of scene.links) {
      const target = entries[link.id];
      if (link.visit)
        assert.ok(target.kind === "place" && target.scene === link.visit);
    }
    for (const ext of ["jpg", "html"])
      assert.ok(existsSync("docs/media/" + id + "." + ext));
  }
  assert.equal(
    sceneAssets("fleche", "fr", "interieur").frame,
    "fleche.html?lang=fr#interieur",
  );
  assert.equal(sceneAssets("cite", "en", "horizon").still, "cite-horizon.jpg");
  assert.equal(sceneAssets("ile", "en", "interieur").frame, "ile.html");
  for (const val of [null, undefined, -1, 7, 1.2, "1", NaN])
    assert.equal(spireAngle({ spireView: val }), undefined);
  for (let angle = 0; angle <= 6; angle++)
    assert.equal(spireAngle({ spireView: angle }), angle);
});
test("each generated edition contains real HTML and working relative links", () => {
  for (const lang of ["en", "fr"] as const)
    for (const id of pages) {
      const file = resolve("docs", lang === "fr" ? "fr" : "", pageUrl(id));
      const html = readFileSync(file, "utf8");
      assert.ok(html.includes('lang="' + lang + '"'));
      if (id !== "vestiaire" && id !== "duo")
        assert.ok(html.includes("<h1>"), file);
      for (const [, link] of html.matchAll(/(?:href|src)="([^"#?]+)/g)) {
        assert.ok(
          link &&
            !link.startsWith("/") &&
            existsSync(resolve(dirname(file), link)),
          file + " → " + link,
        );
      }
    }
});

test("the published shore exports contain the latest shaders", () => {
  for (const [id, source] of Object.entries({
    cite: { ...cityAtmosphere, ...cityArchitecture },
    ile: barrow,
    fleche: spire,
    trone: hall,
    labyrinthe: reef,
  })) {
    const scene = readFileSync("docs/media/" + id + ".html", "utf8");
    for (const [name, shader] of Object.entries(source))
      assert.ok(
        scene.includes(shader.trim()),
        "Missing shader revision: " + id + "/" + name,
      );
  }
});

test("the city viewer can start at the stained glass and rejects unknown shots", () => {
  assert.equal(
    sceneAssets("cite", "fr", "toits").frame,
    "cite.html?lang=fr#toits",
  );
  assert.equal(sceneAssets("cite", "en", "porte").still, "cite-porte.jpg");
  assert.equal(sceneAssets("cite", "en", "../toits").frame, "cite.html");
});

test("deep links to the shore select matching 3D and still cameras", () => {
  for (const [id, views] of [
    ["ile", ["rivage", "racines", "canopee"]],
    ["trone", ["nef", "trone", "galerie"]],
    ["labyrinthe", ["bifurcation", "hauteurs", "submersion"]],
  ] as const) {
    for (const view of views) {
      const assets = sceneAssets(id, "fr", view);
      assert.equal(assets.frame, id + ".html?lang=fr#" + view);
      assert.equal(assets.still, id + "-" + view + ".jpg");
      assert.ok(existsSync("docs/media/" + assets.still));
    }
  }
});
test("the seven Crimson Spire cameras keep their own concept and fallback", () => {
  ["", "pied", "entree", "sommet", "interieur", "abime", "porte"].forEach(
    (view, index) => {
      const { frame, still, initial } = sceneAssets("fleche", "fr", view);
      assert.equal(initial, index);
      assert.equal(frame, "fleche.html?lang=fr" + (view ? "#" + view : ""));
      assert.ok(existsSync("docs/media/" + still));
    },
  );
});

import { bonds, episodes, paths, numerals } from "../src/content/chronicles";
import { allowed, parseLimit } from "../src/progress";
test("reading limits and chronology use complete volumes and both languages", () => {
  assert.equal(parseLimit(null), 2);
  assert.equal(parseLimit("10"), 2);
  assert.equal(parseLimit("2.7"), 2);
  assert.equal(parseLimit("9"), 9);
  assert.deepEqual(
    episodes.map((e) => e.volume),
    numerals.map((_, i) => i + 1),
  );
  for (const event of episodes) {
    assert.ok(allowed(event.focus, event.volume));
    for (const lang of ["fr", "en"] as const)
      assert.ok(event[lang].every((text) => text.length > 0));
  }
  for (const bond of bonds) {
    assert.ok(bond.pair.every((id) => allowed(id, bond.since)));
    assert.ok(bond.en && bond.fr);
  }
  for (const stages of Object.values(paths))
    assert.ok(
      stages.every(
        (s, i) => s.since > (stages[i - 1]?.since ?? 0) && s.since <= 9,
      ),
    );
});
