---
name: implement
description: "Implement a feature or change in this bilingual React and TypeScript encyclopedia. Use for development planning, small end-to-end slices, and progressing from a request or approved issue to verified code."
---

# Implement a change

Adapted from Matt Pocock’s implementation workflow for the static encyclopedia.

1. State the smallest user-observable outcome and how to prove it. Use the existing request, or the issue supplied by the user. For a broad feature, list independently verifiable slices and put the riskiest uncertainty first. A slice might be “open a place in French and return to the same pin”.
2. Inspect `git status -sb`, record `git rev-parse HEAD`, read `CONTRIBUTING.md` and follow a neighboring entry from `src/content/` through `src/pages/` to its tests. Reuse typed route helpers, data and components. Preserve unrelated work.
3. For each behavior apply `$tdd` at one public interface. Implement the shortest complete path through data, React and the test. Keep browser-only state out of the initial render. Render the same HTML on server and client. Run `npm run typecheck` after changing interfaces.
4. For site work run `npm run check`, inspect all generated changes, then use `$code-review` against the starting point. Keep the sources and generated pages together for publication. For documentation or skill edits, verify paths and `npm run skills:check`.
5. Report what changed, how to try it, test results and outstanding risks. Issue creation, commits and publication follow the task’s actual scope.
