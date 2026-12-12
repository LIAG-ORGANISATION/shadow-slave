import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const source = readFileSync("docs/navigation.js", "utf8");
const fixture = source.slice(
  source.indexOf("const viewer ="),
  source.indexOf("function world("),
);
for (const [id, file, link] of [
  ["fleche", "fleche-cramoisie", "labyrinthe-de-corail.html?visite=labyrinthe"],
  ["labyrinthe", "labyrinthe-de-corail", "cite-sombre.html?visite=cite"],
  ["cite", "cite-sombre", "chateau-lumineux.html?visite=trone"],
  ["trone", "chateau-lumineux", "cite-sombre.html?visite=cite"],
  ["ile", "ashen-barrow", "arbre-devoreur.html"],
]) {
  const page = readFileSync("docs/" + file + ".html", "utf8");
  const home = readFileSync("docs/index.html", "utf8");
  const tag = id === "ile" ? "data-visit>" : 'data-visit="' + id + '"';
  assert(page.includes(tag));
  if(id !== "labyrinthe") assert(home.includes(tag));
  assert(existsSync("docs/media/"+id+".html"));
  for (const vue of id === "cite" ? ["", "horizon"] : id === "fleche" ? ["", "interieur"] : [""])
    for (const webgl of [true, false]) {
      if (vue) assert(existsSync("docs/media/"+id+"-"+vue+".jpg"));
      const btn = {
        dataset: { visit: id === "ile" ? "" : id },
        click() {
          this.onclick();
        },
      };
      const rail = ["ashen-barrow", "arbre-devoreur", "mer-obscure"].map(
        (name) => ({
          getAttribute: () => name + ".html",
          lastChild: { textContent: name },
        }),
      );
      let child = null;
      const art = { setAttribute() {} },
        ref = { hidden: true },
        compare = { setAttribute() {} };
      const viewer = {
        dataset: {},
        setAttribute() {},
        append(a) {
          child = a;
        },
        showModal() {
          this.open = true;
        },
        querySelector(s) {
          return s === ".reference"
            ? ref
            : s === ".reference .pic"
              ? art
              : s === "iframe" && !webgl
                ? null
                : child;
        },
      };
      let receive;
      const context = {
        window: { addEventListener(type, cb) { if (type === "message") receive = cb; } },
        URLSearchParams,
        location: {
          search: "?visite=" + id + (vue ? "&vue=" + vue : ""),
          protocol: "https:",
          origin: "https://test.invalid",
        },
        $: (s) =>
          s === "#viewer"
            ? viewer
            : s === "#compare"
              ? compare
              : s === '[data-visit="' + btn.dataset.visit + '"]'
                ? btn
                : null,
        $$: (s) => (s === "[data-visit]" ? [btn] : rail),
        document: {
          createElement: () => ({
            getContext: () => (webgl ? { getExtension: () => null } : null),
            remove: () => (child = null),
            contentWindow: { postMessage() {} },
          }),
        },
      };
      runInNewContext(fixture, context);
      assert(viewer.open);
      assert.equal(viewer.dataset.scene, id);
      assert.equal(rail[1].href, link);
      for (const a of rail) assert(existsSync("docs/" + a.href.split("?")[0]));
      if (webgl)
        assert.equal(
          child.src,
          "media/" + id + ".html" + (vue ? "#" + vue : ""),
        );
      else
        assert(
          child.innerHTML.includes(
            "media/" + (vue ? id + "-" + vue : id) + ".jpg",
          ),
        );
      assert.equal(
        compare.textContent,
        id === "cite" ? "Map" : "Concept art",
      );
      if (webgl && id === "fleche") {
        const event = {origin: context.location.origin, source: child.contentWindow, data: {spireView: 2}};
        receive({...event, origin: "https://other.invalid"});
        receive({...event, source: {}});
        receive({...event, data: {spireView: 7}});
        assert.equal(viewer.dataset.angle,vue ? "4" : "0");
        for (const i of [1,2,3,4,5,6,0]) {
          receive({...event, data: {spireView: i}});
          assert.equal(viewer.dataset.angle,String(i));
          assert.equal(rail[1].href, i === 6 ? "porte.html" : link);
          assert(existsSync("docs/media/fleche-" + i + ".webp"));
        }
      }
      compare.onclick();
      assert(!ref.hidden);
      if (webgl) assert(child.inert);
      compare.onclick();
      assert(ref.hidden);
      if (webgl) assert(!child.inert);
      viewer.onclose();
      assert.equal(child, null);
    }
}
console.log("Visites, liens, cartes et vues fixes validés");
