import { Fragment } from "react";
import { useEdition } from "../edition";
import { entries } from "../content/catalog";
export function Credits() {
  const { lang, t, media } = useEdition();
  const prefix = lang === "fr" ? "" : "EN-";
  const links = [
    [prefix + "Credits.txt", "Ashen Barrow " + t.in3dShort],
    [prefix + "Credits-trone.txt", t.throne + " " + t.in3dShort],
    [
      prefix + "Credits-cite.txt",
      entries["cite-sombre"][lang].name + " " + t.in3dShort,
    ],
    [prefix + "Credits-labyrinthe.txt", t.maze3d],
    [
      prefix + "Credits-fleche.txt",
      entries["fleche-cramoisie"][lang].name + " " + t.in3dShort,
    ],
    ["LICENSE-three", "Three.js"],
    ["LICENSE-react", "React"],
    ["lucide.txt", "Lucide"],
    ["cinzel.txt", "Cinzel"],
    ["cinzel-decorative.txt", "Cinzel Decorative"],
    ["cormorant-garamond.txt", "Cormorant Garamond"],
    ["spectral.txt", "Spectral"],
    ["ibm-plex-sans.txt", "IBM Plex Sans"],
  ] as const;
  return (
    <article className="wrap credits">
      <h1>{t.credits}</h1>
      <p>
        {t.attribution} <em>Shadow Slave</em> {t.scope}
      </p>
      <p>{t.artNotes}</p>
      <p>{t.privacy}</p>
      <p>
        {links.map(([path, text], index) => (
          <Fragment key={path}>
            {index > 0 && " · "}
            <a href={media + path}>{text}</a>
          </Fragment>
        ))}
      </p>
    </article>
  );
}
