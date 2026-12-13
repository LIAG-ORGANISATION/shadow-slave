// These keys are permanent URLs and storage identifiers. Display names may change.
export const placeIds = [
  "cite-sombre",
  "fleche-cramoisie",
  "arbre-devoreur",
  "labyrinthe-de-corail",
  "colosse-dechu",
  "mer-obscure",
  "peripherie",
  "academie-des-eveilles",
  "centre-ville",
  "ashen-barrow",
  "chateau-lumineux",
] as const;
export const cast = ["sunny", "nephis", "cassie", "effie", "kai"] as const;
export const conceptIds = [
  "premier-cauchemar",
  "aspect",
  "defaut",
  "porte",
  "souvenir",
  "echo",
  "attribut",
] as const;
export const entryIds = [...placeIds, ...cast, ...conceptIds] as const;
export type PlaceId = (typeof placeIds)[number];
export type CastId = (typeof cast)[number];
export type ConceptId = (typeof conceptIds)[number];
export type EntryId = (typeof entryIds)[number];
