import { useEffect } from "react";
import { Progress, useProgress, allowed, readerBoot, Locked } from "./progress";
import { Chronicle } from "./pages/Chronicle";
import { Header } from "./components/Header";
import { FavoritesProvider } from "./components/Favorites";
import { VisitProvider } from "./scenes/Visit";
import { Archive } from "./pages/Archive";
import { EntryPage } from "./pages/Entry";
import { Atlas } from "./pages/Atlas";
import { Gallery } from "./pages/Gallery";
import { Credits } from "./pages/Credits";
import { type Edition, EditionContext, useEdition } from "./edition";
import { isEntry, base, metadata, alternate } from "./routes";

function LegacyGallery() {
  const { t } = useEdition();
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("de");
    location.replace(
      id === "sunny" || id === "nephis" ? "duo.html?de=" + id : "cassie.html",
    );
  }, []);
  return <a href="cassie.html">{t.gallery}</a>;
}
function Content() {
  const { page } = useEdition();
  const { limit } = useProgress();
  if (isEntry(page))
    return allowed(page, limit) ? <EntryPage id={page} /> : <Locked />;
  switch (page) {
    case "atlas":
      return <Atlas />;
    case "chroniques":
      return <Chronicle />;
    case "credits":
      return <Credits />;
    case "index":
    case "favoris":
      return <Archive />;
    case "duo":
      return <Gallery />;
    case "vestiaire":
      return <LegacyGallery />;
  }
}
function Layout() {
  const { page, t } = useEdition();
  const { limit } = useProgress();
  if (page === "duo" || page === "vestiaire")
    return limit < 2 ? <Locked /> : <Content />;
  return (
    <FavoritesProvider>
      <VisitProvider>
        <Header />
        <main>
          <Content />
        </main>
        <footer>
          <div className="wrap">
            <span>{t.footer}</span>
            <a href="credits.html">{t.credits}</a>
          </div>
        </footer>
      </VisitProvider>
    </FavoritesProvider>
  );
}
export function App({ lang, page }: Edition) {
  const { title, description } = metadata(page, lang);
  const prefix = base(lang);
  return (
    <html suppressHydrationWarning lang={lang} data-page={page}>
      <head>
        <meta charSet="utf-8" />
        <script dangerouslySetInnerHTML={{ __html: readerBoot }} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <title>{title + " · Shadow Slave"}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#0b0c10" />
        <link rel="icon" href={prefix + "media/sceau.svg"} />
        <link
          rel="stylesheet"
          href={prefix + (page === "duo" ? "tableaux.css" : "style.css")}
        />
        <link rel="stylesheet" href={prefix + "runes.css"} />
        <link rel="stylesheet" href={prefix + "journey.css"} />
        {(["en", "fr"] as const).map((target) => (
          <link
            key={target}
            rel="alternate"
            hrefLang={target}
            href={alternate(page, lang, target)}
          />
        ))}
      </head>
      <body>
        <EditionContext.Provider value={{ lang, page }}>
          <Progress>
            <Layout />
          </Progress>
        </EditionContext.Provider>
        <script type="module" src={prefix + "app.js"} />
      </body>
    </html>
  );
}
