import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowLeft, ArrowRight, Maximize, Pause, Play } from "lucide-react";
import { Languages, useEdition, useHash } from "../edition";
import { cast } from "../content/catalog";
import {
  adjacent,
  character,
  galleryId,
  pageUrl,
  type CastId,
} from "../routes";

function usePlayback() {
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = "connection" in navigator ? navigator.connection : null;
    const saveData =
      connection &&
      typeof connection === "object" &&
      "saveData" in connection &&
      connection.saveData;
    const sync = () => setMotion(!reduced.matches && !saveData);
    const visibility = () => setVisible(!document.hidden);
    sync();
    visibility();
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return { motion, setMotion, visible };
}

type PaintingProps = {
  id: CastId;
  motion: boolean;
  visible: boolean;
  onError: () => void;
  onBlocked: () => void;
};
function Painting({ id, motion, visible, onError, onBlocked }: PaintingProps) {
  const { media, lang } = useEdition();
  const film = character(id).film;
  const file = media + film.file;
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!ready || !motion || !visible) {
      player.pause();
      return;
    }
    let active = true;
    if (!player.hasAttribute("src")) player.src = file + ".mp4";
    player.play().catch(() => {
      if (active && !player.error) onBlocked();
    });
    return () => {
      active = false;
      player.pause();
    };
  }, [ready, motion, visible, file, onBlocked]);
  return (
    <figure
      className={ready ? "current" : ""}
      style={{ "--anchor": film.anchor } as CSSProperties}
    >
      <img
        src={file + ".webp"}
        alt={film.alt[lang]}
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
      />
      <video
        ref={video}
        className={playing && motion ? "ready" : ""}
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onError={() => {
          setPlaying(false);
          onError();
        }}
      />
    </figure>
  );
}

export function Gallery() {
  const { t, lang, media } = useEdition();
  const hash = useHash();
  const [id, setId] = useState<CastId>();
  const [failed, setFailed] = useState<CastId>();
  const [full, setFull] = useState(false);
  const [previous, setPrevious] = useState<CastId>();
  const { motion, setMotion, visible } = usePlayback();
  const restore = useRef<HTMLButtonElement>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const current = id ?? cast[0];
  const person = character(current);
  const prev = adjacent(current, -1),
    next = adjacent(current, 1);
  useEffect(() => {
    setId(galleryId(new URLSearchParams(location.search).get("de")));
  }, []);
  useEffect(() => {
    if (!id) return;
    const url = new URL(location.href);
    url.searchParams.set("de", id);
    history.replaceState(null, "", url);
    setQuery(url.search);
    document.title = character(id)[lang].name + " · " + t.city;
  }, [id, lang, t]);
  useEffect(() => {
    if (!previous) return;
    const timer = setTimeout(() => setPrevious(undefined), 950);
    return () => clearTimeout(timer);
  }, [previous]);
  function change(target: CastId) {
    setPrevious(current);
    setId(target);
    setFailed(undefined);
  }
  function toggleFull(on: boolean) {
    setFull(on);
    requestAnimationFrame(() =>
      (on ? restore : expand).current?.focus({ preventScroll: true }),
    );
  }
  const handleKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    if (e.key === "ArrowRight") change(next);
    if (e.key === "ArrowLeft") change(prev);
    if (e.key.toLowerCase() === "h") toggleFull(!full);
    if (e.key === "Escape" && full) toggleFull(false);
  });
  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  const name = (key: CastId) => character(key)[lang].name;
  const pause = useCallback(() => setMotion(false), [setMotion]);
  return (
    <main className={full ? "full" : ""}>
      <div id="wall">
        {previous && (
          <figure
            aria-hidden
            className="current"
            style={
              { "--anchor": character(previous).film.anchor } as CSSProperties
            }
          >
            <img src={media + character(previous).film.file + ".webp"} alt="" />
          </figure>
        )}
        {id && (
          <Painting
            key={id}
            id={id}
            motion={motion}
            visible={visible}
            onBlocked={pause}
            onError={() => setFailed(id)}
          />
        )}
      </div>
      <div className="shade" />
      <header>
        <a
          id="back"
          href={pageUrl(current) + (hash === "#volume-2" ? hash : "")}
        >
          <ArrowLeft />
          {t.profile}
        </a>
        <div className="tools">
          <Languages query={query} />
          <button
            id="animate"
            hidden={failed === current}
            onClick={() => setMotion(!motion)}
          >
            {motion ? <Pause /> : <Play />}
            <span>{motion ? "Pause" : t.play}</span>
          </button>
          <button
            ref={expand}
            id="expand"
            aria-label={t.full}
            title={t.full + " (H)"}
            onClick={() => toggleFull(true)}
          >
            <Maximize />
          </button>
        </div>
      </header>
      <section aria-live="polite" aria-atomic>
        <p>
          <i /> {t.city}
        </p>
        <h1>{id && name(id)}</h1>
        <em>{id && person.film.title}</em>
      </section>
      <nav aria-label={t.other}>
        <button
          id="prev"
          aria-label={t.viewPortrait + " " + name(prev)}
          onClick={() => change(prev)}
        >
          <ArrowLeft />
          <span>{name(prev)}</span>
        </button>
        <button
          id="switch"
          aria-label={t.viewPortrait + " " + name(next)}
          onClick={() => change(next)}
        >
          <span>{name(next)}</span>
          <ArrowRight />
        </button>
      </nav>
      <button
        ref={restore}
        id="restore"
        hidden={!full}
        aria-label={t.restore}
        onClick={() => toggleFull(false)}
      >
        <span>{t.back}</span>
      </button>
      <noscript>
        {cast.map((key) => (
          <a key={key} href={media + character(key).film.file + ".webp"}>
            {name(key)}
          </a>
        ))}
      </noscript>
    </main>
  );
}
