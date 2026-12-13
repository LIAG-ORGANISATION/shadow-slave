import { useState } from "react";
import { ArrowUpRight, LockKeyhole, ScrollText } from "lucide-react";
import { cast, entries, type EntryId } from "../content/catalog";
import {
  episodes,
  bonds,
  paths,
  numerals,
  lexicon,
} from "../content/chronicles";
import { useEdition, useHash } from "../edition";
import { pageUrl } from "../routes";
import { allowed, useProgress } from "../progress";
import { characters } from "../content/characters";
import type { CastId } from "../content/ids";

export function Chronicle() {
  const { lang, media, t } = useEdition(),
    fr = lang === "fr";
  const { limit, change } = useProgress();
  const hash = useHash();
  const requested = Number(hash.match(/^#volume-(\d+)$/)?.[1]);
  const volume = requested >= 1 && requested <= limit ? requested : limit;
  const event = episodes[volume - 1]!;
  const [headline, body] = event[lang];
  const [chosen, setChosen] = useState<CastId>();
  const focus = cast.find((id) => "#" + id === hash);
  const who = chosen ?? focus ?? event.focus;
  const id = allowed(who, volume) ? who : event.focus;
  const person = characters[id];
  const [concept, setConcept] = useState<(typeof lexicon)[number]>("aspect");
  const definition = entries[concept][lang];
  function entryLink(key: EntryId) {
    return (
      <a className="leaf-link" href={pageUrl(key)}>
        {entries[key][lang].name}
        <ArrowUpRight size={17} />
      </a>
    );
  }
  return (
    <article className="wrap chronicles">
      <div className="book-head">
        <div>
          <small>Shadow Slave</small>
          <h1>{t.chronicles}</h1>
        </div>
        <label>
          <LockKeyhole size={15} />
          {fr ? "Dernier volume terminé" : "Last volume finished"}
          <select
            id="progress"
            value={limit}
            onChange={(e) => {
              const value = Number(e.currentTarget.value);
              change(value);
              setChosen(undefined);
              location.hash = "volume-" + value;
            }}
          >
            {numerals.map((roman, i) => (
              <option key={roman} value={i + 1}>
                Volume {roman}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="volume-line"
        role="group"
        aria-label={fr ? "Chronologie" : "Timeline"}
      >
        {numerals.map((roman, i) => (
          <button
            key={roman}
            disabled={i + 1 > limit}
            aria-pressed={i + 1 === volume}
            aria-label={"Volume " + roman}
            onClick={() => {
              setChosen(undefined);
              location.hash = "volume-" + (i + 1);
            }}
          >
            <span>{roman}</span>
            {i + 1 > limit ? <LockKeyhole size={13} /> : <i />}
          </button>
        ))}
      </div>
      <div
        className="chapter"
        data-volume={volume}
        key={volume}
        aria-live="polite"
      >
        <img
          alt=""
          src={
            media +
            (volume === 1
              ? "ile-racines.jpg"
              : characters[event.focus].film.file + ".webp")
          }
        />
        <section>
          <small>Volume {numerals[volume - 1]}</small>
          <h2>{headline}</h2>
          <p>{body}</p>
        </section>
      </div>
      <p className="guard-note">
        {fr
          ? "Les événements et les liens entre personnages s’arrêtent au volume sélectionné. Les titres sont propres à ce guide."
          : "Events and character connections stop at the selected volume. Titles are original to this guide."}
      </p>
      <section className="cohort">
        <h2>{fr ? "La cohorte" : "The cohort"}</h2>
        <div className="cast-choices" role="group" aria-label={t.characters}>
          {cast
            .filter((key) => allowed(key, volume))
            .map((key) => (
              <button
                key={key}
                aria-pressed={id === key}
                onClick={() => setChosen(key)}
              >
                {characters[key][lang].name}
              </button>
            ))}
        </div>
        <div className="branches">
          <div>
            <h3>
              {fr ? "Parcours de " : "Path of "}
              {person[lang].name}
            </h3>
            <ol>
              {paths[id]
                .filter((node) => node.since <= volume)
                .map((node) => (
                  <li key={node.since}>
                    <span>{numerals[node.since - 1]}</span>
                    {node[lang]}
                  </li>
                ))}
            </ol>
            {entryLink(id)}
          </div>
          <div>
            <h3>{fr ? "Liens" : "Relationships"}</h3>
            {bonds
              .filter((b) => b.since <= volume && b.pair.includes(id))
              .map((b) => {
                const peer = b.pair[0] === id ? b.pair[1] : b.pair[0];
                return (
                  <div key={peer + b.since} className="bond">
                    <button onClick={() => setChosen(peer)}>
                      {characters[peer][lang].name} · {numerals[b.since - 1]}{" "}
                      <ArrowUpRight size={14} />
                    </button>
                    <p>{b[lang]}</p>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
      <section className="glossary">
        <small>
          <ScrollText size={16} /> {t.concepts}
        </small>
        <div className="cast-choices" role="group" aria-label={t.concepts}>
          {lexicon.map((key) => (
            <button
              key={key}
              aria-pressed={concept === key}
              onClick={() => setConcept(key)}
            >
              {entries[key][lang].name}
            </button>
          ))}
        </div>
        <p>{definition.summary}</p>
        {entryLink(concept)}
      </section>
    </article>
  );
}
