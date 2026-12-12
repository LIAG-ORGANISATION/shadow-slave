import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { messages } from "./content/messages";
import type { Locale } from "./content/model";
import { alternate, base, type Page } from "./routes";

export type Edition = { lang: Locale; page: Page };
export const EditionContext = createContext<Edition>({
  lang: "en",
  page: "index",
});
export function useEdition() {
  const { lang, page } = useContext(EditionContext);
  return { lang, page, t: messages[lang], media: base(lang) + "media/" };
}

function onHashChange(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
export function useHash() {
  return useSyncExternalStore(
    onHashChange,
    () => location.hash,
    () => "",
  );
}

const preference = "rivage-language";
export function Languages({ query }: { query?: string }) {
  const { lang, page, t } = useEdition();
  const hash = useHash();
  const [search, setSearch] = useState("");
  useEffect(() => {
    setSearch(location.search);
    if (
      page !== "index" ||
      lang !== "en" ||
      location.search ||
      location.hash ||
      document.referrer.startsWith(location.origin + "/")
    )
      return;
    try {
      if (localStorage.getItem(preference) === "fr")
        location.replace(alternate(page, lang, "fr"));
    } catch {
      /* Storage is optional. */
    }
  }, [page, lang]);
  return (
    <div className="languages" role="group" aria-label={t.language}>
      {(["en", "fr"] as const).map((code) => {
        const name = code === "en" ? "English" : "Français";
        return (
          <Fragment key={code}>
            {code === "fr" && <i aria-hidden="true" />}
            <a
              lang={code}
              hrefLang={code}
              aria-label={name}
              title={name}
              aria-current={lang === code ? true : undefined}
              href={alternate(page, lang, code) + (query ?? search) + hash}
              onClick={(e) => {
                if (lang === code) e.preventDefault();
                try {
                  localStorage.setItem(preference, code);
                } catch {
                  /* The link still works. */
                }
              }}
            >
              {code.toUpperCase()}
            </a>
          </Fragment>
        );
      })}
    </div>
  );
}
