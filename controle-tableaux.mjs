import assert from "node:assert/strict";
import { readFileSync as file, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";
const script = file("docs/tableaux.js", "utf8");
const names = ["Sunny", "Nephis", "Cassie", "Effie", "Kai"];
const at = i => names[(i + names.length) % names.length];
for (const first of names)
  for (const reduced of [true, false]) {
    const els = {},
      events = {},
      figures = [];
    let video;
    class Element {
      dataset = {};
      style = { setProperty() {} };
      classList = { add() {}, remove() {}, toggle() {} };
      setAttribute(k, v) {
        this[k] = v;
      }
      getAttribute(k) {
        return this[k];
      }
      append() {}
      focus() {}
      remove() {}
      querySelector(k) {
        return (els[k] ??= new Element());
      }
      pause() {
        this.paused = true;
      }
      async play() {
        this.paused = false;
        this.onplaying();
      }
    }
    const document = new Element(),
      body = new Element();
    document.body = body;
    document.addEventListener = (k, v) => (events[k] = v);
    document.createElement = (t) => {
      const el = new Element();
      if (t === "video") video = el;
      if (t === "figure") figures.push(el);
      return el;
    };
    document.querySelectorAll = () => figures;
    const location = {
      href: "https://example.test/duo?de=" + first.toLowerCase() + "#volume-2",
    };
    location.search = new URL(location.href).search;
    document.querySelector("#restore").hidden = true;
    runInNewContext(script, {
      document,

      location,
      navigator: {},
      URL,
      URLSearchParams,
      history: {
        replaceState(a, b, u) {
          location.href = u;
        },
      },
      Image: class extends Element {
        set src(p) {
          assert(existsSync("docs/" + p));
          this.onload();
        }
      },
      matchMedia: () => ({ matches: reduced, addEventListener() {} }),
      requestAnimationFrame: (f) => f(),
      setTimeout: (f) => f(),
    });
    function verify(index, playing) {
      const name = at(index),
        key = name.toLowerCase();
      assert.equal(els.h1.textContent, name);
      assert.equal(els["#back"].href, key + ".html#volume-2");
      assert(location.href.includes("de=" + key + "#volume-2"));
      assert.equal(els["#switch span"].textContent, at(index + 1));
      assert.equal(els["#prev span"].textContent, at(index - 1));
      if (playing) {
        assert(video.loop && video.muted && video.playsInline && !video.paused);
        assert.equal(video.src, "media/tableau-" + name + ".mp4");
        assert(existsSync("docs/" + video.src));
      } else assert(!video.src);
    }
    let index = names.indexOf(first);
    verify(index, !reduced);
    if (reduced) els["#animate"].onclick();
    verify(index, true);
    els["#animate"].onclick();
    assert(video.paused);
    els["#switch"].onclick();
    verify(index + 1, false);
    els["#animate"].onclick();
    verify(index + 1, true);
    els["#prev"].onclick();
    verify(index, true);
    events.keydown({ key: "ArrowLeft" });
    verify(index - 1, true);
    events.keydown({ key: "h" });
    assert(!els["#restore"].hidden);
    events.keydown({ key: "Escape" });
    assert(els["#restore"].hidden);
    events.keydown({ key: "ArrowRight" });
    verify(index, true);
    video.onerror();
    assert(els["#animate"].hidden);
  }
console.log(
  "Lecture, pause, changement de tableau, vue entière, repli et mouvement réduit validés par simulation.",
);
