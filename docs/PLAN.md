# Plan and status

## Done

- 2026-12-22: the site: the kit from BBE-web-education (at commit ff9e56f) made independent of its subject, a home page, an unpublished
  example page, tests, a browser check, and the deploy workflow.
- 2026-12-23: a series of nine pages on *The Blind Spot*, in the order of the book, in its own section at `#/blind-spot`.

## Next

- Jason reviews the nine pages of the series on *The Blind Spot*, all live as drafts. What was chosen on each, and what wasn't read, is in
  `docs/blind-spot.md`. When a page is approved, take off its `draft` mark in `src/explorables/catalog.ts`.
- Move the repository to jasonayoder: transfer it (Settings, Transfer ownership), accept as jasonayoder, check that argoshell can still push
  and that Pages is still on with source GitHub Actions. Then replace `argoshell` in the addresses in `src/ui/Feedback.tsx`, `README.md`,
  `CLAUDE.md` and `.github/ISSUE_TEMPLATE/`, and push. GitHub redirects the old repository address but not the old site address, so links
  to pages shared before the move will break.

## Explorables

| id | status | notes |
| --- | --- | --- |
| `frictionless-slope` | draft, live since 2026-12-22 | The Blind Spot, page 1 |
| `three-thermometers` | draft, live since 2026-12-23 | The Blind Spot, page 2 |
| `clock-time` | draft, live since 2026-12-23 | The Blind Spot, page 3 |
| `before-you-look` | draft, live since 2026-12-23 | The Blind Spot, page 4 |
| `fish-in-the-bowl` | draft, live since 2026-12-23 | The Blind Spot, page 5 |
| `what-stays` | draft, live since 2026-12-23 | The Blind Spot, page 6 |
| `catch-a-ball` | draft, live since 2026-12-23 | The Blind Spot, page 7 |
| `your-red` | draft, live since 2026-12-23 | The Blind Spot, page 8 |
| `one-number` | draft, live since 2026-12-23 | The Blind Spot, page 9 |
