import { mkdir, writeFile } from "node:fs/promises";
import { build } from "esbuild";
import { renderToString } from "react-dom/server";
import { App } from "../src/App";
import { pages, pageUrl } from "../src/routes";

// docs/media contains the original artwork and scene exports. Never clear docs.
const output = process.env.NODE_ENV === "development" ? ".dev" : "docs";
await mkdir(output + "/fr", { recursive: true });
const production = process.env.NODE_ENV !== "development";
await build({
  entryPoints: ["src/scenes/relief.ts"],
  outfile: output + "/media/relief.js",
  bundle: true,
  minify: production,
  format: "esm",
  target: "es2022",
  legalComments: "eof",
});
await build({
  entryPoints: {
    app: "src/client.tsx",
    "media/scene-language": "src/scenes/controls.ts",
    "preview/rivage/comparison": "src/scenes/comparison.ts",
  },
  outdir: output,
  bundle: true,
  minify: production,
  format: "iife",
  target: "es2022",
  define: {
    "process.env.NODE_ENV": JSON.stringify(
      production ? "production" : "development",
    ),
  },
  legalComments: "eof",
  logLevel: "info",
});
for (const lang of ["en", "fr"] as const) {
  const folder = lang === "en" ? output : output + "/fr";
  for (const page of pages) {
    const html = renderToString(<App lang={lang} page={page} />);
    await writeFile(
      folder + "/" + pageUrl(page),
      "<!doctype html>" + html + "\n",
    );
  }
}
console.log(pages.length * 2 + " pages generated.");
