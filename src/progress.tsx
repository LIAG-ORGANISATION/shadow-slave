import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { EntryId } from "./content/ids";
import { useEdition } from "./edition";
import { numerals } from "./content/chronicles";

const preference = "rivage-reader-v1";
export const defaultLimit = 2;
export function parseLimit(raw: string | null) {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= numerals.length
    ? n
    : defaultLimit;
}
const later = new Set<EntryId>([
  "effie",
  "kai",
  "cite-sombre",
  "fleche-cramoisie",
  "chateau-lumineux",
  "porte",
]);
export function allowed(id: EntryId, limit: number) {
  return limit >= 2 || !later.has(id);
}

const Reader = createContext({
  limit: defaultLimit,
  change: (_value: number) => {},
});
export function Progress({ children }: { children: ReactNode }) {
  const [limit, set] = useState(defaultLimit);
  useEffect(() => {
    function sync() {
      try {
        set(parseLimit(localStorage.getItem(preference)));
      } catch {
        /* per-page state only */
      }
    }
    sync();
    function receive(e: StorageEvent) {
      if (e.key === preference || !e.key) sync();
    }
    window.addEventListener("storage", receive);
    return () => window.removeEventListener("storage", receive);
  }, []);
  useEffect(() => {
    if (limit === 1)
      document.documentElement.removeAttribute("data-reading-pending");
  }, [limit]);
  function change(value: number) {
    const next = parseLimit(String(value));
    set(next);
    try {
      localStorage.setItem(preference, String(next));
    } catch {
      /* local state remains usable */
    }
  }
  return (
    <Reader.Provider value={{ limit, change }}>{children}</Reader.Provider>
  );
}
export const useProgress = () => useContext(Reader);
// Prevent a flash of volume II on older, pre-rendered pages during hydration.
export const readerBoot = `try{if(localStorage.getItem("${preference}")==="1")document.documentElement.setAttribute("data-reading-pending","")}catch{}`;

export function Locked() {
  const { lang } = useEdition();
  return (
    <section className="locked wrap">
      <h1>{lang === "fr" ? "Lecture protégée" : "Spoiler protection"}</h1>
      <p>
        {lang === "fr"
          ? "Cette page contient des éléments du volume II."
          : "This page contains material from Volume II."}
      </p>
      <a href="chroniques.html">
        {lang === "fr" ? "Régler ma progression" : "Set reading progress"}
      </a>
    </section>
  );
}
