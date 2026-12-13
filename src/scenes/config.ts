import { entries, type EntryId } from "../content/catalog";
import type { PlaceId } from "../content/ids";
import type { SceneId, Locale } from "../content/model";
import type { Messages } from "../content/messages";
import { pageUrl } from "../routes";

type Link = { id: EntryId; label: keyof Messages; visit?: SceneId };
type Scene = {
  entry: PlaceId;
  art: string;
  label: keyof Messages;
  links: [Link, Link];
};
export const scenes: Record<SceneId, Scene> = {
  ile: {
    entry: "ashen-barrow",
    art: "tree",
    label: "islandAlt",
    links: [
      { id: "arbre-devoreur", label: "tree" },
      { id: "mer-obscure", label: "sea" },
    ],
  },
  cite: {
    entry: "cite-sombre",
    art: "shore-map",
    label: "mapAlt",
    links: [
      { id: "chateau-lumineux", label: "theThrone", visit: "trone" },
      { id: "fleche-cramoisie", label: "theSpire", visit: "fleche" },
    ],
  },
  trone: {
    entry: "chateau-lumineux",
    art: "hall",
    label: "throneAlt",
    links: [
      { id: "cite-sombre", label: "theCity", visit: "cite" },
      { id: "ashen-barrow", label: "theIsland", visit: "ile" },
    ],
  },
  labyrinthe: {
    entry: "labyrinthe-de-corail",
    art: "maze-art",
    label: "mazeAlt",
    links: [
      { id: "cite-sombre", label: "theCity", visit: "cite" },
      { id: "fleche-cramoisie", label: "theSpire", visit: "fleche" },
    ],
  },
  fleche: {
    entry: "fleche-cramoisie",
    art: "spire-art",
    label: "spireAlt",
    links: [
      { id: "labyrinthe-de-corail", label: "theMaze", visit: "labyrinthe" },
      { id: "cite-sombre", label: "theCity", visit: "cite" },
    ],
  },
};
export const sceneFor = (id: EntryId) => {
  const entry = entries[id];
  return entry.kind === "place" ? entry.scene : undefined;
};
const cameraIds: Partial<Record<SceneId, readonly string[]>> = {
  cite: ["horizon", "toits", "porte"],
  ile: ["rivage", "racines", "canopee"],
  trone: ["nef", "trone", "galerie"],
  labyrinthe: ["bifurcation", "hauteurs", "submersion"],
  fleche: ["pied", "entree", "sommet", "interieur", "abime", "porte"],
};
export function sceneAssets(id: SceneId, lang: Locale, view: string | null) {
  const angle = view && cameraIds[id]?.includes(view) ? view : "";
  return {
    frame:
      id +
      ".html" +
      (lang === "fr" ? "?lang=fr" : "") +
      (angle ? "#" + angle : ""),
    still: id + (angle ? "-" + angle : "") + ".jpg",
    initial:
      id === "fleche" && angle
        ? (cameraIds.fleche?.indexOf(angle) ?? -1) + 1
        : 0,
  };
}
export const linkUrl = ({ id, visit }: Link) =>
  pageUrl(id) + (visit ? "?visite=" + visit : "");
export function spireAngle(data: unknown) {
  if (!data || typeof data !== "object" || !("spireView" in data)) return;
  const angle = data.spireView;
  if (
    typeof angle === "number" &&
    Number.isInteger(angle) &&
    angle >= 0 &&
    angle <= 6
  )
    return angle;
  return undefined;
}
