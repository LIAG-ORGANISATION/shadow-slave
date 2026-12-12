# Shadow Slave

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the development and release workflow. The [skill catalogue](SKILLS.md) maps tasks to local instructions. Select only skills relevant to the request.

- For features use `$implement` and `$tdd`. Reproduce defects with `$diagnosing-bugs`. Review the diff with `$code-review`.
- For React and CSS use `$shadow-frontend`. Keep static markup and hydration consistent. Preserve English and French, existing deep links, keyboard controls, reduced motion and lazy loading.
- For scene work start with `$threejs-reference-reading` and compare using `$threejs-visual-validation`. Check whether the original scene sources are available. This repo ships compiled Three.js exports in `docs/media/`.
- Use Node 24, npm and strict TypeScript. Run `npm run check` for site changes. The browser suite tests the last build in `docs/`. Keep generated changes with their sources. Never clear `docs/` as it also contains original assets and CSS.
- Use `npm run skills:check` for skill changes. Treat upstream examples as references. External services, publishing, commits and delegation depend on the actual task and permissions.
