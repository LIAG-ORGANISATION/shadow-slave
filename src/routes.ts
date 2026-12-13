import { entries, entryIds, cast, type EntryId } from "./content/catalog";
import { characters } from "./content/characters";
import type { Locale, Character } from "./content/model";
import { messages } from "./content/messages";
export const pages = [
  "index",
  "favoris",
  "atlas",
  "chroniques",
  "credits",
  "duo",
  "vestiaire",
  ...entryIds,
] as const;
export type Page = (typeof pages)[number];
export const isPage = (value: string): value is Page =>
  pages.some((id) => id === value);
export const isEntry = (value: unknown): value is EntryId =>
  typeof value === "string" && Object.hasOwn(entries, value);
export const base = (lang: Locale) => (lang === "en" ? "" : "../");
export const pageUrl = (id: Page) => id + ".html";
export const alternate = (page: Page, lang: Locale, target: Locale) =>
  (target === lang ? "" : target === "fr" ? "fr/" : "../") + pageUrl(page);
export function metadata(page: Page, lang: Locale) {
  const t = messages[lang];
  if (isEntry(page)) {
    const { name, summary } = entries[page][lang];
    return { title: name, description: summary };
  }
  const titles = {
    index: t.encyclopedia,
    favoris: t.favorites,
    atlas: "Atlas",
    chroniques: t.chronicles,
    credits: t.credits,
    duo: t.gallery,
    vestiaire: t.gallery,
  };
  return { title: titles[page], description: t.description };
}

export type CastId = (typeof cast)[number];
export function character(id: CastId): Character {
  return characters[id];
}
export function galleryId(param: string | null) {
  return cast.find((id) => id === param) ?? cast[0];
}
export function adjacent(id: CastId, step: 1 | -1) {
  return cast[(cast.indexOf(id) + step + cast.length) % cast.length] ?? cast[0];
}
