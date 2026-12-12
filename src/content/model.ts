import type { EntryId, PlaceId } from "./ids";
export type Locale = "en" | "fr";
export type Localized<T> = Record<Locale, T>;
export type SceneId = "ile" | "trone" | "cite" | "labyrinthe" | "fleche";
type Reading = { summary: string; heading: string; body: string };
type Copy = Reading & { name: string; tag: string };
type Base = { links: EntryId[] };
export type Place = Base &
  Localized<Copy> & {
    kind: "place";
    art: string;
    position: { world: 0 | 1; x: number; y: number };
    scene?: SceneId;
    pin?: PlaceId;
  };
export type Character = Base &
  Localized<
    Copy & {
      caption: string;
      alt: string;
      second?: Reading & { alt: string };
    }
  > & {
    kind: "character";
    icon: "Moon" | "Flame" | "Eye" | "Bird" | "Sword";
    film: {
      file: string;
      anchor: string;
      title: string;
      alt: Localized<string>;
    };
    female: boolean;
  };
export type Concept = Base &
  Localized<Copy> & {
    kind: "concept";
    icon: "Moon" | "Sparkles" | "Eclipse" | "DoorOpen" | "Gem";
  };
export type Entry = Place | Character | Concept;
