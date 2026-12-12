---
name: diagnosing-bugs
description: "Diagnose a reproducible defect, visual regression, flaky test or slowdown in this project. Use before changing code when the cause is uncertain."
---

# Narrow a failure

Adapted from Matt Pocock’s diagnostic loop.

- Record the route including language, query and fragment, viewport, motion preference, input sequence and expected outcome. Sanitize captures and logs. Inspect `git status` for local differences.
- Start with the smallest reproducible case. A content mismatch can use `npm test`. For a UI issue build the current source, then run one Playwright case. If the issue is production-only, check the deployed revision, relative URLs and served asset first.
- Remove irrelevant steps while reproducing the same symptom. For an intermittent failure count failures over a bounded number of runs. A missed reproduction is inconclusive.
- Rank possible causes. Choose a discriminating measurement. For example, inspect the computed background of the hovered 3D button and the clip paths of its pseudo-elements. A rectangular fill with correctly clipped edges points to a different layer than a damaged polygon.
- Test one hypothesis per change. Remove temporary logging. Verify the original path and one counterexample, such as a second locale, a keyboard interaction or a device without WebGL.
- Keep a regression test with `$tdd` where practical. Report the cause, evidence, remaining uncertainty and exact check. Flag an unverified hypothesis as such.
