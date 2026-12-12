import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Bookmark } from "lucide-react";
import { useEdition } from "../edition";
import { entries, type EntryId } from "../content/catalog";
import { isEntry } from "../routes";
const key = "rivage-favoris";
export function readFavorites(): Set<EntryId> {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(ids)) return new Set(ids.filter(isEntry));
  } catch {
    /* Blocked storage or invalid legacy data. */
  }
  return new Set();
}
type Favorites = { ids: ReadonlySet<EntryId>; toggle: (id: EntryId) => void };
const Context = createContext<Favorites | null>(null);
export function useFavorites() {
  const state = useContext(Context);
  if (!state) throw new Error("Missing FavoritesProvider");
  return state;
}
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { t } = useEdition();
  const [ids, setIds] = useState(new Set<EntryId>());
  const [notice, setNotice] = useState<{ message: string }>();
  useEffect(() => {
    const refresh = () => setIds(readFavorites());
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(undefined), 2400);
    return () => clearTimeout(timer);
  }, [notice]);
  function toggle(id: EntryId) {
    const next = new Set(ids);
    if (!next.delete(id)) next.add(id);
    setIds(next);
    try {
      localStorage.setItem(key, JSON.stringify([...next]));
      setNotice({ message: next.has(id) ? t.added : t.removed });
    } catch {
      setNotice({ message: t.unavailable });
    }
  }
  return (
    <Context.Provider value={{ ids, toggle }}>
      {children}
      <div id="notice" role="status">
        {notice?.message}
      </div>
    </Context.Provider>
  );
}
export function Save({ id }: { id: EntryId }) {
  const { t, lang } = useEdition();
  const { ids, toggle } = useFavorites();
  const saved = ids.has(id);
  return (
    <button
      className="save"
      aria-label={t.favorite + " " + entries[id][lang].name}
      title={saved ? t.remove : t.add}
      aria-pressed={saved}
      onClick={() => toggle(id)}
    >
      <Bookmark />
    </button>
  );
}
