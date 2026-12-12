# Shadow Slave · Forgotten Shore

An unofficial fan encyclopedia inspired by Guiltythree’s *Shadow Slave*. Explore 21 entries in English or French, five interactive Three.js scenes and a gallery of animated portraits. The atlas and illustrations are artistic interpretations of the early volumes.

[English edition](docs/index.html) · [Édition française](docs/fr/index.html) · [Credits](docs/credits.html)

## Run locally

Serve the static files with `python3 -m http.server 3000 --bind 127.0.0.1 --directory docs` and open <http://127.0.0.1:3000/>. The site includes its own fonts, videos, illustrations and scene assets. WebGL 2 enables 3D views. Static images are available as a fallback.

## Edit and build

Use Node.js 22 or later. No package installation is required to build the site.

- Edit the French entries in `contenu.mjs` and `portraits.mjs`. Update the corresponding English text in `english.mjs`.
- Edit templates in `construire.mjs` and `sources/`. The edition generator in `editions.mjs` builds both search indexes and the localized pages and scripts. Keep the existing file names for incoming links and bookmarks.
- Edit the shared styles in `docs/style.css`, `docs/tableaux.css` and `docs/runes.css`. The language selector lives in `docs/languages.js`. Scene controls use `docs/media/scene-language.js` and `docs/media/scene-runes.css`.
- Run `node construire.mjs` and commit the source changes together with the regenerated files in `docs/`. This folder also contains original assets, so keep it when rebuilding.

## Test

Run the following checks after a build.

```sh
node controle-portraits.mjs
node controle-tableaux.mjs
node visites.mjs
```

For browser tests install Playwright with `npm install --no-save playwright` and `npx playwright install chromium`. Run `node verifier.mjs`. The suite intercepts all requests and serves local files under the project URL. It checks both editions, links, favorites, search, gallery navigation, WebGL and layout from 320 to 1280 pixels. Set `CHROMIUM` to use an existing executable.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, then save. The static root is English and the French version is under `fr/`. Keep the empty `.nojekyll` file. No custom domain or build workflow is required.

## Attribution

This is an independent fan project. The original novel and its characters belong to their respective rights holders. See the [credits](docs/credits.html) and the license files in [docs/media](docs/media) for Three.js, fonts, icons and textures.
