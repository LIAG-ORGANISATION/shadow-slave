import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BookOpen, X } from "lucide-react";
import type { SceneId } from "../content/model";
import { entries, slides, type EntryId } from "../content/catalog";
import { useEdition } from "../edition";
import { Modal } from "../components/Modal";
import { isEntry, pageUrl } from "../routes";
import { scenes, sceneFor, sceneAssets, linkUrl, spireAngle } from "./config";

const SceneContext = createContext<(id: SceneId) => void>(() => {});
export function VisitProvider({ children }: { children: ReactNode }) {
  const { page } = useEdition();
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
      {active && <Viewer id={active} close={() => setActive(undefined)} />}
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
  const scene = scenes[id];
  const assets = sceneAssets(
    id,
    lang,
    new URLSearchParams(location.search).get("vue"),
  );
  const [webgl] = useState(supportsWebGL);
  const [angle, setAngle] = useState(assets.initial);
  const [compare, setCompare] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const name = id === "trone" ? t.throne : entries[scene.entry][lang].name;
  const title = name + " " + t.in3d;
  useEffect(() => {
    if (id !== "fleche") return;
    function receive(e: MessageEvent<unknown>) {
      if (
        e.origin !== location.origin ||
        !e.source ||
        e.source !== frame.current?.contentWindow
      )
        return;
      const value = spireAngle(e.data);
      if (value !== undefined) setAngle(value);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [id]);
  function toggle() {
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
      onClose={close}
    >
      <div className="rail">
        <a href={pageUrl(scene.entry)}>
          <BookOpen /> {t.read}
        </a>
        {scene.links.map((link, index) =>
          angle === 6 && index === 0 ? (
            <a key="gateway" href="porte.html">
              {t.gateway}
            </a>
          ) : (
            <a key={link.id} href={linkUrl(link)}>
              {t[link.label]}
            </a>
          ),
        )}
        <button id="compare" aria-pressed={compare} onClick={toggle}>
          {compare ? t.back : id === "cite" ? t.map : "Concept art"}
        </button>
        <button data-close="" aria-label={t.closeScene} onClick={close}>
          <X />
        </button>
      </div>
      <div className="reference" hidden={!compare}>
        <div
          className={"pic " + scene.art}
          role="img"
          aria-label={description}
        />
      </div>
      {webgl ? (
        <iframe
          ref={frame}
          title={title}
          src={media + assets.frame}
          inert={compare}
          onLoad={() => {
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
