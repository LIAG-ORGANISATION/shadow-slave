import { entryIds, type EntryId, type PlaceId } from "./ids";
import type { Entry } from "./model";
import type { Messages } from "./messages";
import { places } from "./places";
import { characters } from "./characters";
import { concepts } from "./concepts";
export { entryIds, cast, type EntryId } from "./ids";
export const entries: Record<EntryId, Entry> = {
  ...places,
  ...characters,
  ...concepts,
};

export const archiveOrder = [
  ...new Set<EntryId>([
    "sunny",
    "cite-sombre",
    "chateau-lumineux",
    "fleche-cramoisie",
    "ashen-barrow",
    "academie-des-eveilles",
    "colosse-dechu",
    "mer-obscure",
    ...entryIds,
  ]),
];
export const slides = [
  ["ashen-barrow", "islandIntro"],
  ["chateau-lumineux", "castleIntro"],
  ["cite-sombre", "cityIntro"],
  ["fleche-cramoisie", "spireIntro"],
] as const satisfies readonly [PlaceId, keyof Messages][];

export const worlds = [
  {
    fr: {
      title: "Royaume des Rêves",
      name: "Le Rivage oublié",
    },
    en: {
      title: "Dream Realm",
      name: "Forgotten Shore",
    },
    image: "shore",
  },
  {
    fr: {
      title: "Monde éveillé",
      name: "Quadrant Nord",
    },
    en: {
      title: "Waking World",
      name: "Northern Quadrant",
    },
    image: "city",
  },
] as const;
