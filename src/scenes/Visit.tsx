import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { allowed, useProgress } from "../progress";
import { createScore } from "./score";
import {
  BookOpen,
  Compass,
  X,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
} from "lucide-react";
import type { SceneId } from "../content/model";
import { entries, slides, type EntryId } from "../content/catalog";
import { useEdition } from "../edition";
import { Modal } from "../components/Modal";
import { isEntry, pageUrl } from "../routes";
import { scenes, sceneFor, sceneAssets, linkUrl, spireAngle } from "./config";

const SceneContext = createContext<(id: SceneId) => void>(() => {});
export function VisitProvider({ children }: { children: ReactNode }) {
  const { page } = useEdition();
  const { limit } = useProgress();
  const [active, setActive] = useState<SceneId>();
  useEffect(() => {
    const param = new URLSearchParams(location.search).get("visite");
    if (!param) return;
    const available = isEntry(page)
      ? [sceneFor(page)]
      : page === "index"
        ? slides.map(([key]) => sceneFor(key))
        : [];
    setActive(available.find((scene) => scene === param));
  }, [page]);
  return (
    <SceneContext.Provider value={setActive}>
      {children}
      {active && allowed(scenes[active].entry, limit) && (
        <Viewer id={active} close={() => setActive(undefined)} />
      )}
    </SceneContext.Provider>
  );
}
export function VisitButton({ id }: { id: EntryId }) {
  const { t } = useEdition();
  const open = useContext(SceneContext);
  const scene = sceneFor(id);
  if (!scene) return null;
  return (
    <button className="visit" onClick={() => open(scene)}>
      <svg
        className="rune"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M12 1v22M4 10l8-7 8 7-8 11zM2 5l10 9L22 5M3 15l4 5m14-5-4 5" />
        <path d="m12 7 3 4-3 4-3-4z" fill="currentColor" />
      </svg>
      {t.explore}
    </button>
  );
}
function supportsWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
}

// The scene lives in an isolated document and owns its WebGL context until unmount.
function Viewer({ id, close }: { id: SceneId; close: () => void }) {
  const { media, t, lang } = useEdition();
  const open = useContext(SceneContext);
  const { limit } = useProgress();
  const scene = scenes[id];
  const initialScene = useRef(id);
  const assets = sceneAssets(
    id,
    lang,
    initialScene.current === id
      ? new URLSearchParams(location.search).get("vue")
      : null,
  );
  const [webgl] = useState(supportsWebGL);
  const [angle, setAngle] = useState(assets.initial);
  const [compare, setCompare] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const name = id === "trone" ? t.throne : entries[scene.entry][lang].name;
  const title = name + " " + t.in3d;
  const [silent, setSilent] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const score = useRef<ReturnType<typeof createScore> | undefined>(undefined);
  const [immersive, setImmersive] = useState(false);
  const restore = useRef<HTMLButtonElement>(null);
  const show = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const compass = useRef<HTMLButtonElement>(null);
  const destinations = (Object.keys(scenes) as SceneId[]).filter(
    (key) => key !== id && allowed(scenes[key].entry, limit),
  );
  const menuName = lang === "fr" ? "Changer de lieu" : "Change location";
  function sound() {
    if (score.current) {
      score.current.close();
      score.current = undefined;
      setSilent(true);
    } else {
      try {
        score.current = createScore();
        score.current.play(id);
        setSilent(false);
      } catch {
        score.current?.close();
        score.current = undefined;
        setUnavailable(true);
      }
    }
  }
  useEffect(
    () => () => {
      score.current?.close();
    },
    [],
  );
  useEffect(() => {
    score.current?.play(id);
  }, [id]);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ immersive }, location.origin);
    if (immersive) restore.current?.focus();
  }, [immersive]);
  function exit() {
    setImmersive(false);
    requestAnimationFrame(() => show.current?.focus());
  }
  function changeScene(next: SceneId) {
    setMenu(false);
    setReady(false);
    setCompare(false);
    compass.current?.focus();
    setAngle(
      sceneAssets(
        next,
        lang,
        initialScene.current === next
          ? new URLSearchParams(location.search).get("vue")
          : null,
      ).initial,
    );
    open(next);
  }

  useEffect(() => {
    function receive(e: MessageEvent<unknown>) {
      if (
        e.origin !== location.origin ||
        !e.source ||
        e.source !== frame.current?.contentWindow
      )
        return;
      if (!e.data || typeof e.data !== "object") return;
      if ("sceneReady" in e.data && e.data.sceneReady === true) setReady(true);
      if ("restoreInterface" in e.data && e.data.restoreInterface === true)
        exit();
      if (id !== "fleche") return;
      const value = spireAngle(e.data);
      if (value !== undefined) setAngle(value);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [id]);
  function toggle() {
    setMenu(false);
    setCompare(!compare);
    frame.current?.contentWindow?.postMessage(
      { conceptVisible: !compare },
      location.origin,
    );
  }
  const spire = [
    t.spireAlt,
    t.vein,
    t.steps,
    t.summit,
    t.staircase,
    t.abyss,
    t.light,
  ];
  const description =
    (id === "fleche" ? spire[angle] : undefined) ?? t[scene.label];
  return (
    <Modal
      id="viewer"
      data-scene={id}
      data-angle={angle}
      aria-label={title}
      data-immersive={immersive}
      onCancel={(e) => {
        if (immersive) {
          e.preventDefault();
          exit();
        } else if (menu) {
          e.preventDefault();
          setMenu(false);
          compass.current?.focus();
        }
      }}
      onClose={close}
    >
      {immersive && (
        <button
          ref={restore}
          className="restore"
          onClick={exit}
          aria-label={
            lang === "fr" ? "Afficher les commandes" : "Show interface"
          }
        >
          <Minimize />
        </button>
      )}
      <div className="rail" hidden={immersive}>
        <a href={pageUrl(scene.entry)}>
          <BookOpen /> {t.read}
        </a>
        {scene.links
          .filter((link) => allowed(link.id, limit))
          .map((link, index) =>
            angle === 6 && index === 0 ? (
              <a key="gateway" href="porte.html">
                {t.gateway}
              </a>
            ) : (
              <a
                key={link.id}
                href={linkUrl(link)}
                onClick={(e) => {
                  if (
                    !link.visit ||
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    e.altKey
                  )
                    return;
                  e.preventDefault();
                  changeScene(link.visit);
                }}
              >
                {t[link.label]}
              </a>
            ),
          )}
        {!!destinations.length && (
          <button
            ref={compass}
            className="compass"
            aria-expanded={menu}
            title={menuName}
            aria-label={menuName}
            onClick={() => setMenu(!menu)}
          >
            <Compass />
          </button>
        )}
        <button
          className="sound-toggle"
          disabled={unavailable}
          aria-pressed={!silent}
          onClick={sound}
          aria-label={lang === "fr" ? "Ambiance sonore" : "Soundscape"}
          title={
            unavailable
              ? lang === "fr"
                ? "Son indisponible"
                : "Audio unavailable"
              : lang === "fr"
                ? "Ambiance sonore"
                : "Soundscape"
          }
        >
          {silent ? <VolumeX /> : <Volume2 />}
        </button>
        {webgl && (
          <button
            ref={show}
            className="expand"
            disabled={compare}
            onClick={() => {
              setMenu(false);
              setImmersive(true);
            }}
            aria-label={
              lang === "fr" ? "Masquer les commandes" : "Hide interface"
            }
            title={lang === "fr" ? "Mode contemplatif" : "Hide interface"}
          >
            <Maximize />
          </button>
        )}
        <button id="compare" aria-pressed={compare} onClick={toggle}>
          {compare ? t.back : id === "cite" ? t.map : "Concept art"}
        </button>
        <button data-close="" aria-label={t.closeScene} onClick={close}>
          <X />
        </button>
      </div>
      {menu && (
        <section id="destinations" aria-label={menuName}>
          <small>{menuName}</small>
          {destinations.map((key) => (
            <button
              data-target={key}
              key={key}
              onClick={() => changeScene(key)}
            >
              <img alt="" src={media + key + ".jpg"} />
              {key === "trone"
                ? t.throne
                : entries[scenes[key].entry][lang].name}
            </button>
          ))}
        </section>
      )}
      <div className="reference" hidden={!compare}>
        <div
          className={"pic " + scene.art}
          role="img"
          aria-label={description}
        />
      </div>
      {webgl && !ready && (
        <div className="arrival" key={"arrival-" + id}>
          <img alt="" src={media + assets.still} />
          <span>{name}</span>
        </div>
      )}
      {webgl ? (
        <iframe
          key={id}
          ref={frame}
          data-ready={ready}
          title={title}
          src={media + assets.frame}
          inert={compare}
          onLoad={() => {
            frame.current?.contentWindow?.postMessage(
              { immersive },
              location.origin,
            );
            if (compare)
              frame.current?.contentWindow?.postMessage(
                { conceptVisible: true },
                location.origin,
              );
          }}
        />
      ) : (
        <div className="fallback">
          <img src={media + assets.still} alt={name} />
          <p>
            {t.still} · {name}. {t.webgl}
          </p>
        </div>
      )}
    </Modal>
  );
}
