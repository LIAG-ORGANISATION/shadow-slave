import { readFileSync as file, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
const duo = file("docs/duo.html", "utf8");
assert(duo.includes('src="tableaux.js"') && !duo.includes("MODEL_DUO"));
for (const name of ["Sunny","Nephis","Cassie","Effie","Kai"]) {
  for (const ext of ["mp4","webp"]) assert(existsSync("docs/media/tableau-" + name + "." + ext));
}
for (const name of ["Effie","Kai"]) {
 const id=name.toLowerCase();
 const page=file("docs/"+id+".html","utf8");
 assert(page.includes('media/tableau-'+name+'.webp'));
 assert.equal(page.split("duo.html?de="+id+"#volume-2").length,3);
 assert(page.includes("Living portrait · 7 s") && !page.includes("undefined"));
 assert(page.includes("cite-sombre.html?visite=cite"));
 assert.equal(page.split("data-cast=").length,6);
 assert(!page.includes('data-era="1"'));
}
const script = file("docs/navigation.js", "utf8");
const fixture = script.slice(script.indexOf("const character ="));
for (const id of ["sunny", "nephis", "cassie"]) {
  const page = file("docs/" + id + ".html", "utf8");
  assert(!page.includes("vestiaire") && !page.includes("Vestiaire"));
  assert.equal(page.split("duo.html?de="+id).length,3);
  assert(page.includes("Living portrait · 7 s") && !page.includes("undefined"));
  assert(existsSync("docs/media/" + id + ".webp"));
  assert(page.includes('data-reading="2" hidden'));
  const nodes = new Map();
  const el = (data = {}) => ({
    dataset: data,
    getAttribute(k) {return this[k]},
    setAttribute(k, v) {
      this[k] = v;
    },
    classList: new Set(),
    showModal() {
      this.open = true;
    },
  });
  const $ = (s) => {
    if (!nodes.has(s)) nodes.set(s, el());
    return nodes.get(s);
  };
  const arrays = {
    "[data-era]": ["1", "2"].map((era) => el({ era })),
    "[data-reading]": ["1", "2"].map((reading) => el({ reading })),
    "[data-cast]": ["sunny","nephis","cassie","effie","kai"].map((cast) => el({ cast })),
  };
  arrays['.character a[href^="duo.html"]']=[el()];
  const $$ = (s) => arrays[s];
  const read = $$("[data-reading]"),
    pick = $$("[data-era]");
  const location = { hash: "" };
  const modal = $("#art-modal");
  modal.classList = {
    toggle(k, v) {
      this[k] = v;
    },
    contains(k) {
      return this[k];
    },
  };
  const handlers = {};
  $(".diptych").dataset = { first: "premier", second: "second" };
  runInNewContext(fixture, {
    $,
    $$,
    location,
    window: {
      addEventListener(k, f) {
        handlers[k] = f;
      },
    },
  });
  for (const n of [0, 1, 0]) {
    pick[n].onclick();
    assert.equal($$('.character a[href^="duo.html"]')[0].hash,n?"volume-2":"");
    assert(!read[n].hidden && read[1 - n].hidden);
    assert.equal(pick[n]["aria-pressed"], "true");
    assert.equal($(".diptych")["aria-label"], n ? "second" : "premier");
    for (const a of $$("[data-cast]")) {
      assert.equal(a.href, a.dataset.cast + ".html" + (n ? "#volume-2" : ""));
    }
    assert(existsSync("docs/" + $("#location").href.split("?")[0]));
    $("#enlarge").onclick();
    assert(modal.open && !modal.classList.both);
    $("#swap").onclick();
    assert(modal.classList.both);
    $("#pair").onclick();
    assert.equal($(".art-wide")["aria-label"], "premier · second");
  }
  location.hash = "#volume-2";
  handlers.hashchange();
  assert(read[0].hidden);
}
assert(existsSync("docs/vestiaire.html"));
console.log(
  "Choix du volume, grand format, comparaison, renvois et accès direct validés.",
);
