import { useEffect, useState } from "react";
import { allowed, useProgress } from "../progress";
import { BookOpen, ScrollText, Map, Bookmark, Search, X } from "lucide-react";
import { Languages, useEdition } from "../edition";
import { entries } from "../content/catalog";
import { search } from "../content/search";
import { pageUrl, isEntry } from "../routes";
import { Modal } from "./Modal";
function Finder({ close }: { close: () => void }) {
  const { t, lang } = useEdition();
  const [term, setTerm] = useState("");
  const { limit } = useProgress();
  const results = search(term, limit).filter((id) => allowed(id, limit));
  return (
    <Modal
      id="finder"
      aria-label={t.searchTitle}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="find">
        <Search />
        <input
          type="search"
          placeholder={t.searchHint}
          aria-label={t.search}
          value={term}
          onChange={(e) => setTerm(e.currentTarget.value)}
          onKeyDown={(e) => {
            const first = results[0];
            if (first && e.key === "Enter" && !e.nativeEvent.isComposing)
              location.assign(pageUrl(first));
          }}
        />
        <button aria-label={t.close} onClick={close}>
          <X />
        </button>
      </div>
      <div id="results" key={term}>
        {results.length
          ? results.map((id) => {
              const entry = entries[id];
              return (
                <a href={pageUrl(id)} key={id}>
                  {entry[lang].name}
                  <span>
                    {entry.kind === "character"
                      ? t.characters
                      : entry.kind === "place"
                        ? t.places
                        : t.concepts}
                  </span>
                </a>
              );
            })
          : t.noHits}
      </div>
    </Modal>
  );
}
export function Header() {
  const { t, media, page } = useEdition();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !document.querySelector("dialog[open]")
      ) {
        e.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    setReady(true);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const section = isEntry(page) ? "index" : page;
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="brand" href="index.html">
            <img src={media + "sceau.svg"} alt="" width="43" height="43" />
            Shadow Slave
          </a>
          <nav>
            {(
              [
                ["index", BookOpen, t.encyclopedia],
                ["atlas", Map, "Atlas"],
                ["chroniques", ScrollText, t.chronicles],
                ["favoris", Bookmark, t.favorites],
              ] as const
            ).map(([id, Icon, label]) => (
              <a
                key={id}
                href={pageUrl(id)}
                aria-current={section === id ? "page" : undefined}
              >
                <Icon />
                {label}
              </a>
            ))}
          </nav>
          <Languages />
          <button
            id="search"
            aria-keyshortcuts="/"
            disabled={!ready}
            aria-label={t.openSearch}
            onClick={() => setOpen(true)}
          >
            <Search />
            <span>{t.searchShort}</span>
            <kbd>/</kbd>
          </button>
        </div>
      </header>
      {open && <Finder close={() => setOpen(false)} />}
    </>
  );
}
