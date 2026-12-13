import { allowed, useProgress } from "../progress";
import { useState } from "react";
import { BookOpen, MapPin, Play, Search, X } from "lucide-react";
import { cast, entries, type EntryId } from "../content/catalog";
import type { Character } from "../content/model";
import { Back, icons, Title, Related } from "../components/Entries";
import { Modal } from "../components/Modal";
import { useEdition, useHash } from "../edition";
import { pageUrl } from "../routes";

export function Profile({ entry, id }: { entry: Character; id: EntryId }) {
  const { lang, media, t } = useEdition();
  const hash = useHash();
  const [mode, setMode] = useState<"one" | "both" | null>(null);
  const copy = entry[lang];
  const { limit } = useProgress();
  const { name, alt, second } = copy;
  const city = !second || (limit >= 2 && hash === "#volume-2");
  const volume = city ? 2 : 1;
  const reading = city && second ? second : copy;
  const suffix = city ? "#volume-2" : "";
  const link = "duo.html?de=" + id + suffix;
  const image = media + entry.film.file + ".webp";
  const Icon = icons[entry.icon];
  const playing = t.film + " · 7 s";
  const text = (
    <>
      <p>{reading.summary}</p>
      <h2>{reading.heading}</h2>
      <p>{reading.body}</p>
    </>
  );
  const both = limit >= 2 && mode === "both";
  return (
    <article
      className={"wrap " + (second ? "character" : "city-profile")}
      data-volume={volume}
    >
      <div className="cast-head">
        <Back />
        <div className="cast-list" role="navigation" aria-label={t.cast}>
          {cast
            .filter((key) => allowed(key, limit))
            .map((key) => (
              <a
                key={key}
                href={pageUrl(key) + suffix}
                aria-current={key === id ? "page" : undefined}
              >
                {entries[key][lang].name}
              </a>
            ))}
        </div>
      </div>
      <div className="folio">
        {second ? (
          <div className="art-stack">
            <button
              id="enlarge"
              aria-label={t.enlargeFor + " " + name}
              onClick={() => setMode("one")}
            >
              <span
                className={"diptych art-" + id}
                role="img"
                aria-label={reading.alt}
              />
              <span className="lens">
                <Search /> {t.enlarge}
              </span>
            </button>
          </div>
        ) : (
          <a
            className="art-stack city-portrait"
            href={link}
            aria-label={t.viewFilm + " " + name}
          >
            <img src={image} alt={alt} />
            <span className="lens">
              <Play /> {playing}
            </span>
          </a>
        )}
        <div className="dossier">
          <small>
            <Icon /> {entry.female ? t.female : t.male} ·{" "}
            {second ? t.shore : "Volume II · " + t.city}
          </small>
          <Title id={id} />
          <p className="epithet">{copy.tag}</p>
          {second && limit >= 2 && (
            <div className="eras" role="group" aria-label={t.period}>
              <button
                aria-pressed={!city}
                onClick={() => {
                  location.hash = "volume-1";
                }}
              >
                <span>Volume I</span>
                {t.maze}
              </button>
              <button
                aria-pressed={city}
                onClick={() => {
                  location.hash = "volume-2";
                }}
              >
                <span>Volume II</span>
                {t.city}
              </button>
            </div>
          )}
          {second ? (
            <div aria-live="polite">
              <div data-reading={volume}>{text}</div>
            </div>
          ) : (
            text
          )}
          <div className="cast-links">
            {limit >= 2 && (
              <a href={link}>
                <Play />
                {second ? t.film : copy.caption}
              </a>
            )}
            <a href={"chroniques.html#" + id}>
              <BookOpen />
              {t.chronicles}
            </a>
            <a
              id="location"
              href={
                city
                  ? "cite-sombre.html?visite=cite"
                  : "labyrinthe-de-corail.html?visite=labyrinthe"
              }
            >
              <MapPin />
              <span>{city ? t.visitCity : t.visitMaze}</span>
            </a>
            {second && limit >= 2 && (
              <button id="pair" onClick={() => setMode("both")}>
                <BookOpen />
                {t.compare}
              </button>
            )}
          </div>
        </div>
      </div>
      {second && limit >= 2 && (
        <a className="tableau-link" href={link}>
          <img loading="lazy" src={image} alt="" />
          <span>
            <Play />
            {copy.caption}
            <em>{playing}</em>
          </span>
        </a>
      )}
      <Related id={id} />
      {mode && second && (
        <Modal
          id="art-modal"
          onClose={() => setMode(null)}
          className={both ? "both" : ""}
          aria-label={t.portraitsOf + " " + name}
        >
          <div className="art-bar">
            <span>{name}</span>
            <button
              hidden={limit < 2}
              id="swap"
              onClick={() => setMode(both ? "one" : "both")}
            >
              {both ? t.single : t.compare}
            </button>
            <button aria-label={t.closeArt} onClick={() => setMode(null)}>
              <X />
            </button>
          </div>
          <div
            className={"art-wide art-" + id}
            role="img"
            aria-label={both ? alt + " · " + second.alt : reading.alt}
          />
        </Modal>
      )}
    </article>
  );
}
