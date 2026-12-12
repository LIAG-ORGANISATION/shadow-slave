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
  const text = (lang: Locale) => {
    const { tag, summary, heading, body } = entry[lang];
    const second = entry.kind === "character" ? entry[lang].second : null;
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
    full: normalize([titles, text("en"), text("fr"), film].join(" ")),
  };
});
export function search(input: string) {
  const term = normalize(input);
  return index
    .filter((e) => e.full.includes(term))
    .sort(
      (a, b) =>
        Number(b.titles.includes(term)) - Number(a.titles.includes(term)),
    )
    .map((e) => e.id);
}
