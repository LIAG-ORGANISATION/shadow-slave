import { ChevronRight } from "lucide-react";
import { entries, entryIds, worlds } from "../content/catalog";
import { isEntry, pageUrl } from "../routes";
import { useEdition, useHash } from "../edition";
const anchors = ["#royaume-des-reves", "#monde-eveille"];
export function Atlas() {
  const { lang, t, media } = useEdition();
  const hash = useHash();
  const id = hash.slice(1);
  const place = isEntry(id) ? entries[id] : null;
  const pin = place?.kind === "place" ? (place.pin ?? id) : null;
  const active =
    place?.kind === "place"
      ? place.position.world
      : Number(hash === anchors[1]);
  return (
    <section className="wrap atlas">
      <div className="tabs">
        <h1>Atlas</h1>
        <div className="filters">
          {worlds.map((world, i) => (
            <button
              key={world.image}
              aria-pressed={active === i}
              onClick={() => {
                location.hash = anchors[i] ?? "";
              }}
            >
              {world[lang].title}
            </button>
          ))}
        </div>
      </div>
      {worlds.map((world, i) => {
        const points = entryIds.flatMap((key) => {
          const entry = entries[key];
          if (entry.kind !== "place" || entry.position.world !== i || entry.pin)
            return [];
          return [
            {
              key,
              name: entry[lang].name,
              position: entry.position,
              link: {
                href: pageUrl(key),
                "data-pin": key,
                className: pin === key ? "here" : undefined,
              },
            },
          ];
        });
        return (
          <div className="realm" key={world.image} hidden={i !== active}>
            <div className="map">
              <img alt={world[lang].name} src={media + world.image + ".png"} />
              {points.map(({ key, name, position, link }, n) => (
                <a
                  key={key}
                  {...link}
                  aria-label={name}
                  style={{ left: position.x + "%", top: position.y + "%" }}
                >
                  <b>{n + 1}</b>
                  <span>{name}</span>
                </a>
              ))}
            </div>
            <div className="legend">
              <small>{world[lang].name}</small>
              {points.map(({ key, name, link }, n) => (
                <a key={key} {...link}>
                  <b>{String(n + 1).padStart(2, "0")}</b>
                  {name}
                  <ChevronRight />
                </a>
              ))}
            </div>
          </div>
        );
      })}
      <p>{t.mapNote}</p>
    </section>
  );
}
