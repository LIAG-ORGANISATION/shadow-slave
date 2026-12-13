import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { allowed, useProgress } from "../progress";
import { entries, archiveOrder, slides as allSlides } from "../content/catalog";
import type { Entry } from "../content/model";
import { useEdition } from "../edition";
import { Cards, Picture } from "../components/Entries";
import { useFavorites } from "../components/Favorites";
import { VisitButton } from "../scenes/Visit";
import { pageUrl } from "../routes";

const count = (n: number) => String(n).padStart(2, "0");
function Featured() {
  const { lang, t, media } = useEdition();
  const { limit } = useProgress();
  const slides = allSlides.filter(([id]) => allowed(id, limit));
  const [position, setIndex] = useState(0);
  const index = position % slides.length;
  const move = (step: number) =>
    setIndex((i) => (i + slides.length + step) % slides.length);
  return (
    <section className="hero" aria-label={t.featured}>
      <div className="prologue" aria-hidden="true">
        <img src={media + "sceau.svg"} alt="" />
        <span>Shadow Slave</span>
        <small>{t.shore}</small>
      </div>
      <div aria-live="polite">
        {slides.map(([id, text], i) => (
          <div className="slide" key={id} hidden={i !== index}>
            <Picture id={id} />
            <div className="wrap intro">
              <small>{t.shore}</small>
              <h1>{entries[id][lang].name}</h1>
              <p>{t[text]}</p>
              <div className="actions">
                <a className="gold" href={pageUrl(id)}>
                  {t.read} <ArrowRight />
                </a>
                <VisitButton id={id} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="slideNav" hidden={slides.length < 2}>
        <span id="counter">{count(index + 1)}</span>
        <i />
        {count(slides.length)}
        <button aria-label={t.prevPlace} onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <button aria-label={t.nextPlace} onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
export function Archive() {
  const { page, t } = useEdition();
  const favorites = page === "favoris";
  const { ids } = useFavorites();
  const { limit } = useProgress();
  const [filter, setFilter] = useState<Entry["kind"] | "all">("all");
  const list = archiveOrder.filter(
    (id) =>
      allowed(id, limit) &&
      (!favorites || ids.has(id)) &&
      (filter === "all" || entries[id].kind === filter),
  );
  const filters = {
    all: t.all,
    place: t.places,
    character: t.characters,
    concept: t.concepts,
  };
  return (
    <>
      {!favorites && <Featured />}
      <section className="wrap archive" id="archives">
        <div className="tabs">
          {favorites ? <h1>{t.myFavorites}</h1> : <h2>{t.archives}</h2>}
          <div className="filters">
            {(["all", "place", "character", "concept"] as const).map((key) => (
              <button
                key={key}
                aria-pressed={key === filter}
                onClick={() => setFilter(key)}
              >
                {filters[key]}
              </button>
            ))}
          </div>
        </div>
        <Cards ids={list} />
        {!list.length && (
          <p id="empty">
            {t.empty} <a href="index.html#archives">{t.browse} →</a>
          </p>
        )}
      </section>
    </>
  );
}
