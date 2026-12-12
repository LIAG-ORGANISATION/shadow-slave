---
name: tdd
description: "Use test-driven development for features and bug fixes in this repository. Exercises the smallest observable behavior with Node tests or Playwright and a red-green-refactor cycle."
---

# One behavior at a time

Adapted from Matt Pocock’s TDD skill. See the upstream examples in [tests.md](tests.md) and [mocking.md](mocking.md). Use the project’s existing test runners.

1. Write one example with an independent expected value. For example, searching “Arbre devoreur” should rank `arbre-devoreur` first in either language. For a defect, reproduce the exact failure on the old behavior.
2. Select the observable boundary. Use `tests/*.test.ts` for pure behavior and generated HTML. Use `tests/site.spec.ts` for the DOM, input, storage, media and WebGL. Prefer roles and accessible names. Mock an unavailable browser capability only when testing its fallback.
3. **Red.** Run the new test alone. For Node use `node --import tsx --test --test-name-pattern "search" tests/content.test.ts`. For browser work run `npm run build` then `npm run test:e2e -- --grep "search"`. Verify the failure explains the requested behavior. Resolve unrelated setup errors first.
4. **Green.** Make the smallest change that passes. Rebuild before rerunning any test that consumes generated files. The browser suite serves `docs/` independently of the dev server.
5. **Refactor.** Remove duplication under the passing test. Repeat with the next behavior. Finish site work with `npm run check`.

Record the failing symptom and passing assertion. When a change has no behavioral delta, use a characterization test or explicit documentation checks and say which you used.
