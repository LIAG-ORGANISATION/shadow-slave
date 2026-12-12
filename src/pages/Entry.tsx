import { Box, Map } from "lucide-react";
import { entries, type EntryId } from "../content/catalog";
import { useEdition } from "../edition";
import { Back, Title, Picture, Related } from "../components/Entries";
import { VisitButton } from "../scenes/Visit";
import { Profile } from "./Profile";
export function EntryPage({ id }: { id: EntryId }) {
  const { lang, t } = useEdition();
  const entry = entries[id];
  if (entry.kind === "character") return <Profile entry={entry} id={id} />;
  const { tag, summary, heading, body } = entry[lang];
  return (
    <article className="wrap">
      <Back />
      <div className="page">
        <div className="plate">
          <Picture id={id} />
          <VisitButton id={id} />
        </div>
        <div className="copy">
          <small>
            {entry.kind === "place" ? t.places : t.concepts} &nbsp; / &nbsp;{" "}
            {tag}
          </small>
          <Title id={id} />
          <p className="lead">{summary}</p>
          <h2>{heading}</h2>
          <p>{body}</p>
          {(id === "fleche-cramoisie" || id === "porte") && (
            <a
              className="maplink"
              href="fleche-cramoisie.html?visite=fleche&vue=interieur"
            >
              <Box /> {t.interior}
            </a>
          )}
          {entry.kind === "place" && (
            <a className="maplink" href={"atlas.html#" + id}>
              <Map /> {t.locate}
            </a>
          )}
        </div>
      </div>
      <Related id={id} />
    </article>
  );
}
