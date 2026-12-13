import { useEffect, useRef, useState } from "react";
import { allowed, useProgress } from "../progress";
import { ChevronRight, Minus, Plus, Scan, Layers } from "lucide-react";
import { entries, worlds } from "../content/catalog";
import { placeIds } from "../content/ids";
import { places } from "../content/places";
import { isEntry, pageUrl } from "../routes";
import { useEdition, useHash } from "../edition";
import { VisitButton } from "../scenes/Visit";
import type { mount } from "../scenes/relief";
const anchors = ["#royaume-des-reves", "#monde-eveille"];
export function Atlas() {
  const { lang, t, media } = useEdition();
  const { limit } = useProgress();
  const hash = useHash();
  const id = hash.slice(1);
  const selected =
    isEntry(id) && allowed(id, limit) && entries[id].kind === "place"
      ? placeIds.find((key) => key === id)
      : undefined;
  const place = selected ? places[selected] : undefined;
  const pin = place?.pin ?? selected;
  const active = place?.position.world ?? Number(hash === anchors[1]);
  const fr = lang === "fr";
  const map = useRef<HTMLDivElement>(null);
  const relief = useRef<ReturnType<typeof mount> | undefined>(undefined);
  const [mode, setMode] = useState<"relief" | "flat" | "fallback">("relief");
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    setZoom(selected && active === 0 ? 1.77 : 1);
  }, [selected, active]);
  const position = place?.position;
  useEffect(() => {
    if (!map.current || active !== 0 || mode !== "relief") return;
    const root = map.current,
      img = root.querySelector("img")!;
    let canceled = false;
    const failed = () => {
      if (!canceled) setMode("fallback");
    };
    async function load() {
      const context = document.createElement("canvas").getContext("webgl2");
      if (!context) {
        failed();
        return;
      }
      context.getExtension("WEBGL_lose_context")?.loseContext();
      const url = new URL(media + "relief.js", location.href);
      const [module] = await Promise.all([
        import(url.href) as Promise<typeof import("../scenes/relief")>,
        img.decode(),
      ]);
      if (!canceled) {
        relief.current = module.mount(root, img, failed);
        const chosen = root.querySelector<HTMLAnchorElement>(".here");
        if (chosen)
          relief.current.focus(
            Number(chosen.dataset.x),
            Number(chosen.dataset.y),
            1.77,
          );
      }
    }
    load().catch(failed);
    return () => {
      canceled = true;
      relief.current?.dispose();
      relief.current = undefined;
    };
  }, [media, active, mode, limit]);
  useEffect(() => {
    relief.current?.focus(position?.x, position?.y, zoom);
  }, [position, zoom, mode]);
  const world = worlds[active]!;
  const points = placeIds.filter(
    (key) =>
      allowed(key, limit) &&
      places[key].position.world === active &&
      !places[key].pin,
  );
  return (
    <section className="wrap atlas">
      <div className="tabs">
        <h1>Atlas</h1>
        <div className="filters">
          {worlds.map((w, i) => (
            <button
              key={w.image}
              aria-pressed={i === active}
              onClick={() => {
                location.hash = anchors[i] ?? "";
              }}
            >
              {w[lang].title}
            </button>
          ))}
        </div>
      </div>
      <div className="realm">
        <div>
          <div
            className="map"
            key={world.image}
            ref={map}
            data-zoomed={zoom > 1}
          >
            <img alt={world[lang].name} src={media + world.image + ".png"} />
            {points.map((key, n) => {
              const { x, y } = places[key].position;
              const name = places[key][lang].name;
              return (
                <a
                  key={key}
                  className={pin === key ? "here" : undefined}
                  aria-current={pin === key ? "location" : undefined}
                  data-pin={key}
                  data-x={x}
                  data-y={y}
                  href={"#" + key}
                  aria-label={name}
                  onClick={() => setZoom(1.77)}
                  style={{ left: x + "%", top: y + "%" }}
                >
                  <b>{n + 1}</b>
                  <span>{name}</span>
                </a>
              );
            })}
          </div>
          {active === 0 && (
            <div className="map-tools">
              {mode === "relief" && (
                <>
                  <button
                    aria-label={fr ? "Réduire" : "Zoom out"}
                    disabled={zoom <= 1}
                    onClick={() => setZoom(Math.max(1, zoom - 0.55))}
                  >
                    <Minus />
                  </button>
                  <button
                    aria-label={fr ? "Agrandir" : "Zoom in"}
                    disabled={zoom >= 3.2}
                    onClick={() => setZoom(Math.min(3.2, zoom + 0.55))}
                  >
                    <Plus />
                  </button>
                  <button
                    aria-label={fr ? "Vue d’ensemble" : "Reset view"}
                    onClick={() => {
                      setZoom(1);
                      location.hash = anchors[0]!;
                    }}
                  >
                    <Scan />
                  </button>
                  <span>
                    {zoom > 1
                      ? fr
                        ? "Glisse pour te déplacer"
                        : "Drag to move"
                      : fr
                        ? "Choisis une rune"
                        : "Select a rune"}
                  </span>
                </>
              )}
              {mode === "fallback" ? (
                <span>
                  {fr
                    ? "Carte illustrée · WebGL indisponible"
                    : "Illustrated map · WebGL unavailable"}
                </span>
              ) : (
                <button
                  aria-label={mode === "relief" ? "2D" : "3D"}
                  onClick={() => setMode(mode === "relief" ? "flat" : "relief")}
                >
                  <Layers />
                  {mode === "relief" ? "2D" : "3D"}
                </button>
              )}
            </div>
          )}
        </div>
        <div className="legend">
          <small>{world[lang].name}</small>
          {selected && place ? (
            <div className="discovery" aria-live="polite">
              <h2>{place[lang].name}</h2>
              <p>{place[lang].summary}</p>
              <div className="actions">
                <VisitButton id={selected} />
              </div>
              <a href={pageUrl(selected)}>
                {t.read}
                <ChevronRight />
              </a>
              {placeIds
                .filter(
                  (key) =>
                    allowed(key, limit) &&
                    key !== selected &&
                    (places[key].pin ?? key) === pin,
                )
                .map((key) => (
                  <a key={key} href={"#" + key}>
                    {places[key][lang].name}
                    <ChevronRight />
                  </a>
                ))}
              <a href={anchors[active]}>
                {fr ? "Tous les lieux" : "All locations"}
              </a>
            </div>
          ) : (
            points.map((key, n) => (
              <a key={key} href={active === 0 ? "#" + key : pageUrl(key)}>
                <b>{String(n + 1).padStart(2, "0")}</b>
                {places[key][lang].name}
                <ChevronRight />
              </a>
            ))
          )}
        </div>
      </div>
      <p>{t.mapNote}</p>
    </section>
  );
}
