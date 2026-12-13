import { scenes, sceneAssets } from "./config";
import { pageUrl } from "../routes";
import type { SceneId } from "../content/model";

const params = new URLSearchParams(location.search);
const fr = params.get("lang") === "fr";
const lang = fr ? "fr" : "en";
const editions = [
  {
    id: "cite",
    name: fr ? "La Cité sombre" : "Dark City",
    shots: {
      "": fr ? "Remparts" : "Ramparts",
      toits: fr ? "Toits" : "Roofs",
      porte: fr ? "Porte" : "Gate",
      horizon: "Horizon",
    },
  },
  {
    id: "ile",
    name: fr ? "L’Arbre dévoreur" : "Soul Devouring Tree",
    shots: {
      "": fr ? "Marée" : "Tide",
      rivage: fr ? "Rivage" : "Shore",
      racines: fr ? "Racines" : "Roots",
      canopee: fr ? "Canopée" : "Canopy",
    },
  },
  {
    id: "trone",
    name: fr ? "Salle du trône" : "Throne Room",
    shots: {
      "": fr ? "Marches" : "Steps",
      nef: fr ? "Nef" : "Nave",
      trone: fr ? "Trône" : "Throne",
      galerie: fr ? "Galerie" : "Gallery",
    },
  },
  {
    id: "labyrinthe",
    name: fr ? "Labyrinthe de corail" : "Coral Labyrinth",
    shots: {
      "": "Passage",
      bifurcation: fr ? "Bifurcation" : "Fork",
      hauteurs: fr ? "Hauteurs" : "Heights",
      submersion: fr ? "Submersion" : "Flood",
    },
  },
  {
    id: "fleche",
    name: fr ? "Flèche cramoisie" : "Crimson Spire",
    shots: {
      "": fr ? "Approche" : "Approach",
      pied: fr ? "Au pied" : "Base",
      entree: fr ? "Entrée" : "Entrance",
      sommet: fr ? "Sommet" : "Summit",
      interieur: fr ? "Escalier" : "Stairs",
      abime: fr ? "Abîme" : "Abyss",
      porte: fr ? "Porte" : "Gateway",
    },
  },
] as const satisfies readonly {
  id: SceneId;
  name: string;
  shots: Record<string, string>;
}[];

const scene =
  editions.find((item) => item.id === params.get("scene")) ?? editions[0];
document.documentElement.lang = lang;
document.querySelector<HTMLAnchorElement>(".brand")!.href = fr
  ? "../../fr/"
  : "../../";
const labelBefore = fr ? "Avant" : "Before";
const labelAfter = fr ? "Après" : "After";
document.title =
  scene.name + " · " + labelBefore + " / " + labelAfter + " · Shadow Slave";
document.querySelector("h1")!.textContent = scene.name;
const nav = document.querySelector("nav")!;
nav.setAttribute("aria-label", fr ? "Lieux" : "Places");
for (const item of editions) {
  const link = document.createElement("a");
  link.href = "?lang=" + lang + "&scene=" + item.id;
  link.textContent = item.name;
  if (item === scene) link.setAttribute("aria-current", "page");
  nav.append(link);
}
const other = document.querySelector<HTMLAnchorElement>("#language")!;
other.textContent = fr ? "EN" : "FR";
const visit = document.querySelector<HTMLAnchorElement>("#visit")!;
visit.textContent = fr ? "Explorer en 3D" : "Explore in 3D";
document.querySelector("#hint")!.textContent = fr
  ? "Fais glisser la ligne pour comparer les rendus."
  : "Drag the line to compare the renders.";
const before = document.querySelector<HTMLImageElement>("#before")!;
const after = document.querySelector<HTMLImageElement>("#after")!;
const range = document.querySelector("input")!;
document.querySelector("#left")!.textContent = labelBefore;
document.querySelector("#right")!.textContent = labelAfter;
range.setAttribute(
  "aria-label",
  fr ? "Part du rendu précédent" : "Share of previous render",
);
function slide() {
  range.parentElement!.style.setProperty("--split", range.value + "%");
  range.setAttribute(
    "aria-valuetext",
    range.value +
      "% " +
      labelBefore +
      ", " +
      (100 - range.valueAsNumber) +
      "% " +
      labelAfter,
  );
}
range.oninput = slide;
slide();
const group = document.querySelector("#views")!;
group.setAttribute("aria-label", fr ? "Cadrages" : "Views");
const buttons = Object.entries(scene.shots).map(([id, name]) => {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => select(id);
  group.append(button);
  return { id, button };
});
function select(view: string) {
  for (const { id, button } of buttons)
    button.setAttribute("aria-pressed", String(id === view));
  const query = "&scene=" + scene.id + (view ? "&vue=" + view : "");
  const image = sceneAssets(scene.id, lang, view).still;
  before.src = image;
  after.src = "../../media/" + image;
  const title =
    scene.name + " · " + buttons.find((b) => b.id === view)!.button.textContent;
  before.alt = title + " · " + labelBefore;
  after.alt = title + " · " + labelAfter;
  other.href = "?lang=" + (fr ? "en" : "fr") + query;
  visit.href =
    "../../" +
    (fr ? "fr/" : "") +
    pageUrl(scenes[scene.id].entry) +
    "?visite=" +
    scene.id +
    (view ? "&vue=" + view : "");
  history.replaceState(null, "", "?lang=" + lang + query);
}
select(buttons.find((b) => b.id === params.get("vue"))?.id ?? "");
