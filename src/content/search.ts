import { entries, entryIds } from "./catalog";
import type { Locale } from "./model";
export const normalize = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ");
const index = entryIds.map((id) => {
  const entry = entries[id];
  const titles = normalize(entry.en.name + " " + entry.fr.name);
  const text = (lang: Locale, includeSecond = true) => {
    const { tag, summary, heading, body } = entry[lang];
    const second =
      entry.kind === "character" && includeSecond ? entry[lang].second : null;
    return [
      tag,
      summary,
      heading,
      body,
      second?.summary,
      second?.heading,
      second?.body,
    ].join(" ");
  };
  const film = entry.kind === "character" ? entry.film.title : "";
  return {
    id,
    titles,
    early: normalize([titles, text("en", false), text("fr", false)].join(" ")),
    full: normalize([titles, text("en"), text("fr"), film].join(" ")),
  };
});
export function search(input: string, limit = 2) {
  const term = normalize(input);
  return index
    .filter((e) => (limit < 2 ? e.early : e.full).includes(term))
    .sort(
      (a, b) =>
        Number(b.titles.includes(term)) - Number(a.titles.includes(term)),
    )
    .map((e) => e.id);
}
