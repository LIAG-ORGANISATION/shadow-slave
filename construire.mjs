import {publish,resources} from "./editions.mjs";
import {profile,hasPortrait} from "./portraits.mjs";
import { readFileSync as read } from "node:fs";
import { places, people, terms, worlds, details, liens } from "./contenu.mjs";
const I = JSON.parse(read("icons.json"));
const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ /g, "-");
const page = (s) => slug(s) + ".html";
const island = "Ashen Barrow",
  tree = "Arbre dévoreur",
  castle = "Château lumineux";
const pics = {
  [island]: "tree",
  [tree]: "tree",
  [castle]: "hall",
  Sunny: "art-sunny",
  Nephis: "art-nephis",
  Cassie: "art-cassie",
  Effie: "art-effie",
  Kai: "art-kai",
  "Cité sombre": "fort",
  "Flèche cramoisie": "tower",
  "Mer obscure": "sea",
  "Labyrinthe de corail": "coral",
  "Colosse déchu": "giant",
  "Académie des Éveillés": "academy",
  Périphérie: "edge",
  "Centre-ville": "town",
  Porte: "dream",
};
const icons = {
  Sunny: "Moon",
  Nephis: "Flame",
  Cassie: "Eye",
  Effie: "Sword",
  Kai: "Bird",
  Aspect: "Sparkles",
  Défaut: "Eclipse",
  "Premier Cauchemar": "Moon",
  Souvenir: "Gem",
  Porte: "DoorOpen",
};
const categories = ["Lieux", "Personnages", "Notions"];
const all = [
  ...places.map(([name, icon, world, x, y, text, links]) => ({
    name,
    icon,
    world,
    x,
    y,
    text,
    links,
    cat: 0,
    tag: worlds[world][1],
  })),
  ...[people, terms].flatMap((data, k) =>
    data.map(([name, tag, text]) => ({
      name,
      tag,
      text,
      cat: k + 1,
      icon: icons[name],
      links: liens[name],
    })),
  ),
];
const find = (name) => all.find((e) => e.name === name);
const first = [
  "Sunny",
  "Cité sombre",
  castle,
  "Flèche cramoisie",
  island,
  "Académie des Éveillés",
  "Colosse déchu",
  "Mer obscure",
];
const ordered = [
  ...first.map(find),
  ...all.filter((e) => !first.includes(e.name)),
];
const picture = (e) =>
  '<div aria-hidden="true" class="pic ' +
  (pics[e.name] || "sigil") +
  '">' +
  (pics[e.name] ? "" : I[e.icon]) +
  "</div>";
const save = (e) =>
  '<button class="save" aria-label="Favori · ' +
  e.name +
  '" title="Ajouter aux favoris" aria-pressed="false" data-save="' +
  slug(e.name) +
  '">' +
  I.Bookmark +
  "</button>";
const card = (e) =>
  `<div class="card" data-cat="${e.cat}" data-id="${slug(e.name)}"><a href="${page(e.name)}">${picture(e)}<div class="label"><small>${I[["MapPin", "UserRound", "BookOpen"][e.cat]]} ${["Lieu", "Personnage", "Notion"][e.cat]}</small><h3>${e.name}</h3></div></a>${save(e)}</div>`;
const rune = `<svg class="rune" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 1v22M4 10l8-7 8 7-8 11zM2 5l10 9L22 5M3 15l4 5m14-5-4 5"/><path d="m12 7 3 4-3 4-3-4z" fill="currentColor"/></svg>`;
const scene = `<button class="visit" data-visit>${rune}Explorer en 3D</button>`;
const searchIndex = all.map((e) => ({
  path: page(e.name),
  title: e.name,
  txt: [
    e.tag,
    e.text,
    details[e.name][1],
    e.name === tree
      ? "Soul Devourer"
      : e.name === island
        ? "Forgotten Shore"
        : e.name === "Sunny"
          ? "Lost from Light"
          : "",
  ].join(" "),
  type: categories[e.cat],
}));
resources(searchIndex);
function doc(
  file,
  title,
  body,
  section = 0,
  description = "Encyclopédie indépendante du roman Shadow Slave de Guiltythree. Atlas, personnages et lieux du Rivage oublié.",
) {
  publish(
    file,
    `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Shadow Slave</title><meta name="description" content="${description}"><meta name="theme-color" content="#0b0c10">
<link rel="icon" href="media/sceau.svg"><link rel="stylesheet" href="style.css">
<script defer src="index-recherche.js"></script><script defer src="navigation.js"></script></head>
<body><header><div class="wrap bar">
<a class="brand" href="index.html"><img src="media/sceau.svg" alt="" width="43" height="43">Shadow Slave</a>
<nav>${["Encyclopédie", "Atlas", "Favoris"].map((n, i) => `<a ${i === section ? 'aria-current="page"' : ""} href="${["index", "atlas", "favoris"][i]}.html">${I[["BookOpen", "Map", "Bookmark"][i]]}${n}</a>`).join("")}</nav>
<button id="search" aria-label="Rechercher une fiche">${I.Search}<span>Rechercher…</span><kbd>/</kbd></button>
</div></header>
<main>${body}</main>
<footer><div class="wrap"><span>Projet de fans non officiel · Shadow Slave de Guiltythree</span><a href="credits.html">Crédits</a></div></footer>
<dialog id="finder" aria-label="Recherche"><div class="find">${I.Search}<input type="search" placeholder="Lieu, personnage, notion…" aria-label="Rechercher"><button data-close aria-label="Fermer">${I.X}</button></div><div id="results"></div></dialog>
<dialog id="viewer" aria-label="Exploration de l’île"><div class="rail"><a href="ashen-barrow.html">${I.BookOpen} Lire la fiche</a><a href="arbre-devoreur.html">L’arbre</a><a href="mer-obscure.html">La mer</a><button id="compare" aria-pressed="false">Concept art</button><button data-close aria-label="Fermer la scène">${I.X}</button></div><div class="reference" hidden><div class="pic tree" role="img" aria-label="Concept art du grand arbre écarlate sur son île"></div></div></dialog>
<div id="notice" role="status"></div>
</body></html>`,
  );
}
const throne = `<button class="visit" data-visit="trone">${rune}Explorer en 3D</button>`;
const spire = `<button class="visit" data-visit="fleche">${rune}Explorer en 3D</button>`;
const maze = `<button class="visit" data-visit="labyrinthe">${rune}Explorer en 3D</button>`;
const ramparts = `<button class="visit" data-visit="cite">${rune}Explorer en 3D</button>`;
const featured = [
  [
    island,
    "Au cœur de la mer noire, un arbre écarlate veille sur une île de cendres. Un refuge pour trois Dormeurs épuisés.",
  ],
  [
    castle,
    "Au sommet de la Cité sombre, derrière des murs que la marée ne peut atteindre, Gunlaug règne sur les Dormeurs.",
  ],
  [
    "Cité sombre",
    "Depuis les remparts du Château lumineux, suis la grande avenue jusqu’à la porte. Au-delà des murs, le corail attend la marée.",
  ],
  [
    "Flèche cramoisie",
    "Sa silhouette découpe l’horizon bien au-delà des murs de la ville. Pour les Dormeurs, elle incarne l’espoir du retour.",
  ],
];
const hero = `<section class="hero" aria-label="À la une"><div aria-live="polite">${featured.map(([n, txt], i) => `<div class="slide" ${i ? "hidden" : ""}>${picture(find(n))}<div class="wrap intro"><small>Le Rivage oublié</small><h1>${n}</h1><p>${txt}</p><div class="actions"><a class="gold" href="${page(n)}">Lire la fiche ${I.ArrowRight}</a>${n === "Flèche cramoisie" ? spire : n === castle ? throne : n === "Cité sombre" ? ramparts : i ? '<a class="visit" href="atlas.html">' + I.Map + "Voir l’atlas</a>" : scene}</div></div></div>`).join("")}</div>
<div class="slideNav"><span id="counter">01</span><i></i>${String(featured.length).padStart(2, "0")}<button aria-label="Lieu précédent" data-step="-1">${I.ChevronLeft}</button><button aria-label="Lieu suivant" data-step="1">${I.ChevronRight}</button></div></section>`;
function list(fav = false) {
  return `<section class="wrap archive" id="archives" ${fav ? "data-favorites" : ""}><div class="tabs">${fav ? "<h1>Mes favoris</h1>" : "<h2>Les archives</h2>"}<div class="filters">${["Tout", ...categories].map((n, i) => `<button data-filter="${i - 1}" aria-pressed="${!i}">${n}</button>`).join("")}</div></div>
 <div class="grid">${ordered.map(card).join("")}</div><p hidden id="empty">Aucun favori dans cette sélection. <a href="index.html#archives">Parcourir les archives →</a></p></section>`;
}
doc("index.html", "Encyclopédie", hero + list());
doc("favoris.html", "Favoris", list(true), 2);
for (const e of all) {
  if(hasPortrait(e.name)){
    doc(page(e.name),e.name,profile(e,{I,details,card,find,save,page,slug}),0,e.text);
    continue;
  }
  const [heading, body] = details[e.name];
  doc(
    page(e.name),
    e.name,
    `<article class="wrap">
 <a class="back" href="index.html#archives">${I.ArrowLeft} Les archives</a>
 <div class="page"><div class="plate">${picture(e)}${e.name === "Flèche cramoisie" ? spire : e.name === "Labyrinthe de corail" ? maze : e.name === castle ? throne : e.name === "Cité sombre" ? ramparts : [island, tree, "Mer obscure"].includes(e.name) ? scene : ""}</div>
 <div class="copy"><small>${categories[e.cat]} &nbsp; / &nbsp; ${e.tag}</small><div class="title"><h1>${e.name}</h1>${save(e)}</div><p class="lead">${e.text}</p><h2>${heading}</h2><p>${body}</p>${["Flèche cramoisie","Porte"].includes(e.name) ? `<a class="maplink" href="fleche-cramoisie.html?visite=fleche&amp;vue=interieur">${I.Box} Explorer l’intérieur de la Flèche</a>` : ""}
 ${e.cat === 0 ? `<a class="maplink" href="atlas.html#${slug(e.name)}">${I.Map} Situer sur la carte</a>` : ""}</div></div>
 <h2 class="related">Fiches liées</h2><div class="grid">${e.links.map((n) => card(find(n))).join("")}</div></article>`,
    0,
    e.text,
  );
}
doc(
  "atlas.html",
  "Atlas",
  `<section class="wrap atlas"><div class="tabs"><h1>Atlas</h1><div class="filters">${worlds.map(([w], i) => `<button data-world="${i}" aria-pressed="${!i}">${w}</button>`).join("")}</div></div>
${worlds
  .map(([, name, image], i) => {
    const entries = all.filter(
      (e) => e.world === i && e.name !== tree && e.name !== castle,
    );
    return `<div class="realm" ${i ? "hidden" : ""}><div class="map"><img alt="${name}" src="media/${image}.png">
 ${entries.map((e, k) => `<a href="${page(e.name)}" aria-label="${e.name}" data-pin="${slug(e.name)}" style="left:${e.x}%;top:${e.y}%"><b>${k + 1}</b><span>${e.name}</span></a>`).join("")}</div>
 <div class="legend"><small>${name}</small>${entries.map((e, k) => `<a data-pin="${slug(e.name)}" href="${page(e.name)}"><b>0${k + 1}</b>${e.name}${I.ChevronRight}</a>`).join("")}</div></div>`;
  })
  .join(
    "",
  )}<p>Cartographie interprétative · Positions approximatives</p></section>`,
  1,
);
doc(
  "credits.html",
  "Crédits",
  `<article class="wrap credits"><h1>Crédits</h1><p>Encyclopédie de fans indépendante, inspirée du roman <em>Shadow Slave</em> de Guiltythree. Les résumés couvrent les premiers arcs, jusqu’au Rivage oublié inclus. Les cartes et illustrations générées par IA proposent une interprétation libre des lieux et des personnages.</p><p>Les six portraits du Labyrinthe et de la Cité sombre sont des interprétations créées avec OpenAI ImageGen. Les costumes et les accessoires comportent des choix artistiques. Les tableaux de Sunny, Nephis, Cassie, Effie et Kai dans la Cité sombre ont été créés avec OpenAI ImageGen. Les portraits du site ont servi de références pour Sunny et Nephis. Les apparences de Cassie, Effie et Kai s’inspirent de planches de dessins fournies par le lecteur. Les effets de pluie, de brume, de lumière et de reflets sur la mer sont animés par calcul. Ces scènes sont des interprétations libres.</p><p>Les favoris restent dans ce navigateur. Ce site ne demande aucun compte.</p><p><a href="media/Credits.txt">Ashen Barrow en 3D</a> · <a href="media/Credits-trone.txt">Salle du trône en 3D</a> · <a href="media/Credits-cite.txt">Cité sombre en 3D</a> · <a href="media/Credits-labyrinthe.txt">Labyrinthe en 3D</a> · <a href="media/Credits-fleche.txt">Flèche cramoisie en 3D</a> · <a href="media/LICENSE-three">Three.js</a> · <a href="media/lucide.txt">Lucide</a> · <a href="media/cinzel.txt">Cinzel</a> · <a href="media/cinzel-decorative.txt">Cinzel Decorative</a> · <a href="media/cormorant-garamond.txt">Cormorant Garamond</a> · <a href="media/spectral.txt">Spectral</a> · <a href="media/ibm-plex-sans.txt">IBM Plex Sans</a></p></article>`,
  3,
);
