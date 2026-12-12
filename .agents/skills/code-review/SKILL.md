---
name: code-review
description: "Review a branch, diff, PR or local change against both the requested behavior and repository engineering standards. Use after implementation or for an explicit review."
---

# Review from two perspectives

Adapted from Matt Pocock’s code review workflow.

Establish the baseline from the request, recorded starting SHA or branch merge base. For local work inspect `git diff HEAD` and `git ls-files --others --exclude-standard`. For a branch compare `git diff BASE...HEAD` with the actual base. Preserve pending edits. Inspect authored source first, then confirm the generated changes follow it.

## Requested behavior

Trace each acceptance criterion from a public entry point to its outcome. Reproduce the primary path and a likely failure. Check EN and FR parity, direct URLs, legacy bookmarks, favorites, focus, motion settings and image fallbacks where relevant. Check whether a test would catch the reported defect. Identify any missing evidence.

## Engineering standards

Read `AGENTS.md` and `CONTRIBUTING.md`. Check strict types, shared model ownership, hydration, listener and media cleanup, validated iframe messages and relative URLs. Check for accidental changes in the compiled Three.js files. For contributions to skills, inspect licenses, upstream revisions, instructions and local links.

Report actionable defects in priority order with the affected file and line, a concrete consequence, and how to reproduce it. Keep optional suggestions separate. If the change is sound, state which paths were verified and any blind spots. Leave a review-only request read-only.
