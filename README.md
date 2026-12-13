# Shadow Slave · Forgotten Shore

A bilingual fan encyclopedia of Guiltythree’s *Shadow Slave*. Explore the Forgotten Shore through 23 entries, an interactive relief atlas, five WebGL scenes, a gallery of animated portraits and a bilingual reading timeline.

[English](https://liag-organisation.github.io/shadow-slave/) · [Français](https://liag-organisation.github.io/shadow-slave/fr/) · [Guide de développement en français](CONTRIBUTING.md) · [Agent skills](SKILLS.md)

[Explore the atlas](https://liag-organisation.github.io/shadow-slave/atlas.html) or open the [Chronicles](https://liag-organisation.github.io/shadow-slave/chroniques.html) to select your last completed volume. The timeline covers selected events in volumes I–IX. The default is II. The reading limit applies to the encyclopedia interface. Standalone previews and public assets can contain spoilers.

Inside a visit, the compass switches locations. Enable the speaker for a score and ambience specific to each location. Hide the controls for a clean view and press Escape to bring them back.

## Local development

Use Node.js 24 LTS and npm. The minimum supported Node.js version is 22.18.

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:4173/shadow-slave/>. The development server watches TypeScript files and renders into `.dev/`. Refresh the browser after the rebuild. The site works without API keys or a database.

## Architecture

React renders a full HTML document for each page and locale at build time. The client hydrates the same component tree. Regular links work on GitHub Pages, including bookmarked `.html` addresses. English is the default and French uses `fr/`. The URL carries the selected entry, volume, gallery portrait and scene. Browser storage holds the language preference, favorites and last completed volume.

| Area | Source |
| --- | --- |
| Document, page selection and localized paths | [App.tsx](src/App.tsx), [routes.ts](src/routes.ts), [edition.tsx](src/edition.tsx) |
| Entry IDs, typed data, UI translations and search | [src/content](src/content) |
| Shared navigation, cards, favorites and dialogs | [src/components](src/components) |
| Archives, atlas, profiles, gallery and credits | [src/pages](src/pages) |
| WebGL viewer, fallback images and camera messages | [src/scenes](src/scenes) |
| Static rendering and local HTTP server | [scripts](scripts) |
| Data integrity and browser tests | [tests](tests) |

[Compare all five scenes](https://liag-organisation.github.io/shadow-slave/preview/rivage/?lang=en&scene=fleche&vue=abime) across 23 matching camera angles. Drag the divider or use the arrow keys, then choose **Explore in 3D** to open that view.

The five precompiled Three.js scenes in `docs/media/` load in iframes on demand. The React viewer releases the frame when closed. A still image is available when WebGL 2 is unavailable. The gallery respects reduced motion and loads video for the selected character only.

## Verification

```sh
npx playwright install chromium
npm run check
```

Set `CHROMIUM` to an existing Chromium executable to use it instead. The full check runs Prettier, strict TypeScript, the production build, Node tests and Playwright. Browser tests start their own server on port 4189 under the production path. Use `npm run format` to apply the formatting rules.

### Development workflow and visual checks

Start with one observable behavior. Add a failing test, implement the smallest change that passes, then refactor and run the complete suite. The [contribution guide](CONTRIBUTING.md) includes focused commands and scene review steps.

Run `npm run capture -- --label before` before a visual change and repeat with `--label after` once implemented. Each run builds the site and saves nine PNGs (including the Dark City horizon) with a manifest under `.captures/<label>/`. Pass `--fallback` after the label to exercise the still images without WebGL. Use a new label for each run.

Codex discovers the repository's [skills](SKILLS.md) in `.agents/skills/`. Run `npm run skills:check` to validate the catalogue, local references and pinned file hashes offline.

## Publishing

GitHub Pages serves **main → /docs**. Run `npm run check` and commit the regenerated output together with source changes. Check the production version locally with `npm run preview`. GitHub Pages serves the committed files directly.

- Generated files are `docs/*.html`, `docs/fr/*.html`, `docs/app.js`, `docs/media/scene-language.js`, `docs/media/relief.js` and `docs/preview/rivage/comparison.js`.
- **Keep the rest of `docs/`.** It contains the original styles, illustrations, fonts, video, compiled scenes, license files and `.nojekyll`.

## Credits

This is an independent fan project. The novel and characters belong to their respective rights holders. See the [credits](https://liag-organisation.github.io/shadow-slave/credits.html) and [bundled notices](docs/media) for attribution and third-party licenses.
