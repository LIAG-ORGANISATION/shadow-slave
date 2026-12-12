const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ");
const key = "rivage-favoris";
function favorites() {
  try {
    return new Set(JSON.parse(localStorage.getItem(key)) || []);
  } catch {
    return new Set();
  }
}
let fav = favorites(),
  filter = -1,
  position = 0,
  timer;
function notice(msg) {
  $("#notice").textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#notice").textContent = ""), 2400);
}
function update() {
  $$("[data-save]").forEach((b) => {
    const saved = fav.has(b.dataset.save);
    b.setAttribute("aria-pressed", String(saved));
    b.title = saved ? "Retirer des favoris" : "Ajouter aux favoris";
  });
  if (!$(".archive")) return;
  let count = 0;
  $$(".card").forEach((c) => {
    c.hidden =
      (filter !== -1 && filter !== +c.dataset.cat) ||
      ($(".archive").hasAttribute("data-favorites") && !fav.has(c.dataset.id));
    if (!c.hidden) count++;
  });
  $("#empty").hidden = count > 0;
  $$("[data-filter]").forEach((b) =>
    b.setAttribute("aria-pressed", String(+b.dataset.filter === filter)),
  );
}
update();
for (const event of ["pageshow", "storage"])
  window.addEventListener(event, () => {
    fav = favorites();
    update();
  });
$$("[data-save]").forEach(
  (b) =>
    (b.onclick = () => {
      const id = b.dataset.save;
      fav.has(id) ? fav.delete(id) : fav.add(id);
      try {
        localStorage.setItem(key, JSON.stringify([...fav]));
        notice(fav.has(id) ? "Ajouté aux favoris" : "Retiré des favoris");
      } catch {
        notice("Stockage local indisponible");
      }
      update();
    }),
);
$$("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      filter = +b.dataset.filter;
      update();
    }),
);
$$("[data-step]").forEach(
  (b) =>
    (b.onclick = () => {
      const slides = $$(".slide");
      position =
        (position + slides.length + Number(b.dataset.step)) % slides.length;
      slides.forEach((s, i) => (s.hidden = position !== i));
      $("#counter").textContent = "0" + (position + 1);
    }),
);
const field = $("#finder input");
function search() {
  const term = norm(field.value.trim());
  const hits = fiches
    .filter((e) => norm(e.title + " " + e.txt).includes(term))
    .sort(
      (a, b) =>
        Number(norm(b.title).includes(term)) -
        Number(norm(a.title).includes(term)),
    );
  const r = $("#results");
  r.textContent = hits.length ? "" : "Aucune fiche trouvée.";
  for (const e of hits) {
    const a = document.createElement("a"),
      t = document.createElement("span");
    a.href = e.path;
    a.textContent = e.title;
    t.textContent = e.type;
    a.append(t);
    r.append(a);
  }
  r.scrollTop = 0;
}
field.oninput = search;
field.onkeydown = (e) => {
  if (e.key === "Enter") $("#results a")?.click();
};
$("#search").onclick = () => {
  field.value = "";
  search();
  $("#finder").showModal();
  field.focus();
};
window.addEventListener("keydown", (e) => {
  if (e.key === "/" && !$("dialog[open]")) {
    e.preventDefault();
    $("#search").click();
  }
});
$$("[data-close]").forEach(
  (b) => (b.onclick = () => b.closest("dialog").close()),
);
$("#finder").onclick = (e) => {
  if (e.target === $("#finder")) e.target.close();
};
const viewer = $("#viewer");
const railLinks = $$("#viewer .rail a");
const islandLinks = railLinks.map((a) => [a.getAttribute("href"), a.lastChild.textContent]);
const visits = {
  fleche: {
    name: "Flèche cramoisie", artwork: "spire-art", label: "La Flèche cramoisie au bout du Labyrinthe",
    links: [
      ["fleche-cramoisie.html", " Lire la fiche"],
      ["labyrinthe-de-corail.html?visite=labyrinthe", "Le dédale"],
      ["cite-sombre.html?visite=cite", "La cité"],
    ],
  },
  labyrinthe: {
    name: "Labyrinthe de corail", artwork: "maze-art", label: "La bifurcation à marée basse, entre les parois de corail rouge",
    links: [
      ["labyrinthe-de-corail.html", " Lire la fiche"],
      ["cite-sombre.html?visite=cite", "La cité"],
      ["fleche-cramoisie.html?visite=fleche", "La Flèche"],
    ],
  },
  ile: {
    name: "Ashen Barrow", artwork: "tree", label: "Concept art du grand arbre écarlate sur son île",
    links: islandLinks,
  },
  trone: {
    name: "Salle du trône", artwork: "hall", label: "Concept art de la salle du trône",
    links: [
      ["chateau-lumineux.html", " Lire la fiche"],
      ["cite-sombre.html?visite=cite", "La cité"],
      ["ashen-barrow.html?visite=ile", "L’île"],
    ],
  },
  cite: {
    name: "Cité sombre", artwork: "shore-map", label: "Carte du Rivage oublié. La Cité sombre se trouve au nord du Labyrinthe, à l’ouest de la Flèche cramoisie.",
    links: [
      ["cite-sombre.html", " Lire la fiche"],
      ["chateau-lumineux.html?visite=trone", "Le trône"],
      ["fleche-cramoisie.html?visite=fleche", "La Flèche"],
    ],
  },
};
$$("[data-visit]").forEach(
  (b) =>
    (b.onclick = () => {
      const file = b.dataset.visit || "ile";
      const { name, artwork, label, links } = visits[file];
      const horizon = file === "cite" && new URLSearchParams(location.search).get("vue") === "horizon";
      const interior = file === "fleche" && new URLSearchParams(location.search).get("vue") === "interieur";
      viewer.dataset.scene = file;
      viewer.dataset.angle = interior ? "4" : "0";
      viewer.setAttribute("aria-label", name + " en trois dimensions");
      const art = viewer.querySelector(".reference .pic");
      art.className = "pic " + artwork;
      art.setAttribute("aria-label", interior ? "Escalier de la Flèche cramoisie" : label);
      reference(false);
      links.forEach(([url, label], i) => {
        railLinks[i].href = url;
        railLinks[i].lastChild.textContent = label;
      });
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) {
        const fallback = document.createElement("div");
        fallback.className = "fallback";
        fallback.innerHTML =
          `<img src="../media/${interior ? "fleche-interieur" : horizon ? "cite-horizon" : file}.jpg" alt="${name}"><p>Vue fixe · ${name}. La visite en 3D demande un navigateur avec WebGL 2.</p>`;
        viewer.append(fallback);
        viewer.showModal();
        return;
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      const frame = document.createElement("iframe");
      frame.title = name + " en trois dimensions";
      frame.src = `../media/${file}.html?lang=fr${interior ? "#interieur" : horizon ? "#horizon" : ""}`;
      viewer.append(frame);
      viewer.showModal();
    }),
);
const compare = $("#compare");
function reference(on){
  viewer.querySelector(".reference").hidden = !on;
  compare.setAttribute("aria-pressed",String(on));
  compare.textContent = on ? "Retour" : viewer.dataset.scene === "cite" ? "Carte" : "Concept art";
  const frame=viewer.querySelector("iframe");
  if (frame) {
    frame.inert=on;
    if(location.protocol!=="file:")frame.contentWindow.postMessage({conceptVisible:on},location.origin);
  }
}
compare.onclick=()=>reference(viewer.querySelector(".reference").hidden);
viewer.onclose=()=>{
 viewer.querySelector("iframe,.fallback")?.remove();
 reference(false);
};
window.addEventListener("message", (e) => {
  const view = e.data?.spireView;
  if (viewer.dataset.scene !== "fleche" || e.origin !== location.origin ||
      !e.source || e.source !== viewer.querySelector("iframe")?.contentWindow ||
      !Number.isInteger(view) || view < 0 || view > 6) return;
  viewer.dataset.angle = String(view);
  const [href, label] = view === 6 ? ["porte.html", "La Porte"] : visits.fleche.links[1];
  railLinks[1].href = href;
  railLinks[1].lastChild.textContent = label;
  viewer.querySelector(".reference .pic").setAttribute("aria-label", [
    visits.fleche.label, "Veine de cristal entre les contreforts",
    "Marches inondées devant l’entrée de la Flèche", "Le Rivage oublié vu depuis le sommet",
    "Escalier au pied de la veine cramoisie", "L’abîme vu depuis la corniche",
    "Un rayon d’or jaillit du socle de la Porte"
  ][view]);
});
const visit = new URLSearchParams(location.search).get("visite");
if (visit === "fleche") $('[data-visit="fleche"]')?.click();
if (visit === "labyrinthe") $('[data-visit="labyrinthe"]')?.click();
if (visit === "ile") $('[data-visit=""]')?.click();
if (visit === "cite") $('[data-visit="cite"]')?.click();
if (visit === "trone") $('[data-visit="trone"]')?.click();
function world(active) {
  $$(".realm").forEach((el, i) => (el.hidden = i !== active));
  $$("[data-world]").forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === active)),
  );
}
function locate() {
  const pin = location.hash
    .slice(1)
    .replace(/^arbre-devoreur$/, "ashen-barrow")
    .replace(/^chateau-lumineux$/, "cite-sombre");
  let w = pin === "monde-eveille" ? 1 : 0;
  $$("[data-pin]").forEach((a) => {
    const match = a.dataset.pin === pin;
    a.classList.toggle("here", match);
    if (match) w = $$(".realm").indexOf(a.closest(".realm"));
  });
  world(w);
}
if ($(".realm")) {
  locate();
  window.addEventListener("hashchange", locate);
  $$("[data-world]").forEach(
    (b) =>
      (b.onclick = () => {
        location.hash = Number(b.dataset.world)
          ? "monde-eveille"
          : "royaume-des-reves";
      }),
  );
}

const character = $(".character");
if (character) {
  const modal = $("#art-modal"), print = $(".diptych"), canvas = $(".art-wide");
  function volume(v) {
    character.dataset.volume = v;
    print.setAttribute("aria-label",v === "2" ? print.dataset.second : print.dataset.first);
    $$("[data-era]").forEach(b=>b.setAttribute("aria-pressed",String(v===b.dataset.era)));
    $$("[data-reading]").forEach(p=>p.hidden=v!==p.dataset.reading);
    $("#location").href=v==="2"?"cite-sombre.html?visite=cite":"labyrinthe-de-corail.html?visite=labyrinthe";
    $("#location span").textContent=v==="2"?"Visiter la Cité sombre":"Visiter le Labyrinthe";
    $$('.character a[href^="duo.html"]').forEach(a=>a.hash=v==="2"?"volume-2":"");
    $$("[data-cast]").forEach(a=>a.href=a.dataset.cast+".html"+(v==="2"?"#volume-2":""));
  }
  function showPrint(both) {
    modal.classList.toggle("both",both);
    canvas.setAttribute("aria-label",both?print.dataset.first+" · "+print.dataset.second:print.getAttribute("aria-label"));
    $("#swap").textContent=both?"Portrait seul":"Comparer les volumes";
    if(!modal.open)modal.showModal();
  }
  $("#enlarge").onclick=()=>showPrint(false);
  $("#pair").onclick=()=>showPrint(true);
  $("#swap").onclick=()=>showPrint(!modal.classList.contains("both"));
  const readPeriod=()=>volume(location.hash==="#volume-2"?"2":"1");
  $$("[data-era]").forEach(b=>b.onclick=()=>{
    location.hash="volume-"+b.dataset.era;
    volume(b.dataset.era);
  });
  window.addEventListener("hashchange",readPeriod);
  readPeriod();
}
