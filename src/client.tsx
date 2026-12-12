import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { isPage } from "./routes";
const {
  lang,
  dataset: { page },
} = document.documentElement;
if (!page || !isPage(page) || (lang !== "en" && lang !== "fr"))
  throw new Error("Invalid page metadata");
hydrateRoot(document, <App lang={lang} page={page} />);
