import {
  ArrowLeft,
  Bird,
  BookOpen,
  DoorOpen,
  Eclipse,
  Eye,
  Flame,
  Gem,
  MapPin,
  Moon,
  Sparkles,
  Sword,
  UserRound,
} from "lucide-react";
import { entries, type EntryId } from "../content/catalog";
import { pageUrl } from "../routes";
import { useEdition } from "../edition";
import { allowed, useProgress } from "../progress";
import { Save } from "./Favorites";

export const icons = {
  Bird,
  DoorOpen,
  Eclipse,
  Eye,
  Flame,
  Gem,
  Moon,
  Sparkles,
  Sword,
};
const categories = { place: MapPin, character: UserRound, concept: BookOpen };
export function Picture({ id }: { id: EntryId }) {
  const entry = entries[id];
  const { media } = useEdition();
  if (entry.kind === "concept") {
    const Icon = icons[entry.icon];
    return (
      <div aria-hidden className="pic sigil">
        <Icon />
      </div>
    );
  }
  if (entry.kind === "place")
    return <div aria-hidden className={"pic " + entry.art} />;
  return (
    <div
      aria-hidden
      className="pic portrait"
      style={{ backgroundImage: "url(" + media + entry.film.file + ".webp)" }}
    />
  );
}
export function Cards({ ids }: { ids: EntryId[] }) {
  const { lang, t } = useEdition();
  const { limit } = useProgress();
  return (
    <div className="grid">
      {ids
        .filter((id) => allowed(id, limit))
        .map((id) => {
          const entry = entries[id];
          const Icon = categories[entry.kind];
          return (
            <div key={id} className="card">
              <a href={pageUrl(id)}>
                <Picture id={id} />
                <div className="label">
                  <small>
                    <Icon /> {t[entry.kind]}
                  </small>
                  <h3>{entry[lang].name}</h3>
                </div>
              </a>
              <Save id={id} />
            </div>
          );
        })}
    </div>
  );
}
export function Title({ id }: { id: EntryId }) {
  const { lang } = useEdition();
  return (
    <div className="title">
      <h1>{entries[id][lang].name}</h1>
      <Save id={id} />
    </div>
  );
}
export function Back() {
  const { t } = useEdition();
  return (
    <a className="back" href="index.html#archives">
      <ArrowLeft /> {t.archives}
    </a>
  );
}
export function Related({ id }: { id: EntryId }) {
  const { t } = useEdition();
  return (
    <>
      <h2 className="related">{t.related}</h2>
      <Cards ids={entries[id].links} />
    </>
  );
}
