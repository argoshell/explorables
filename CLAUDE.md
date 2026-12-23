# explorables

One-off explorable explanations: each page teaches one idea with figures the reader changes while reading. They share a
kit and a set of rules, not a subject. Published at https://argoshell.github.io/explorables/.

The rules and the kit come from BBE-web-education (the "Evolutionary Agents" site), which keeps its own explorables.

## Start here

1. `docs/explorables.md`: the principles, the permanent rules and the lessons from review. Read it before writing a page.
2. `docs/new-explorable.md`: how to build one, step by step, and what to check before calling it done.
3. `docs/PLAN.md`: what exists and what is next. `docs/DECISIONS.md`: what Jason decided, and choices he has not reviewed.
4. `docs/TESTING.md`: what is checked, and how.

Record decisions, plans and test results in those files as they happen, in the same commit as the work.

## Commands

- `npm run dev`: dev server (http://localhost:5173), including the example page
- `npm test` / `npm run typecheck` / `npm run lint` / `npm run build`
- `npm run preview:example` or `npm run build && npm run preview`, then `npm run check`: every page in a real browser (see `docs/TESTING.md`)
- `node scripts/screenshot.mjs <url> <out.png> [width] [actions]`: one screenshot with local Chrome

## Layout

- `src/explorables/<id>/`: one folder per page, self-contained: the page, its figures, `model.ts` (its math, no DOM or React) and any
  data. A page never imports from another page's folder; what two pages need moves to `src/ui/` or `src/sim/`.
- `src/explorables/catalog.ts`: the list of series and pages. An entry there is all the registration a page needs. A series has its own page at `#/<series>`.
- `src/explorables/_example/`: a small worked example of the kit to copy from. Never published.
- `src/ui/`: the kit: `Article`/`Section`, `widgets.tsx` (`Scrub`, `Predict`, `Goal`, `Act`, `Aside`, `Figure`, `WhenNear`), `useLive`
  and `views.tsx` for live figures, `useCanvas` and `plot.ts` for drawing, `useJob`, `Sources`, theme tokens.
- `src/sim/`: `Rng` (seeded random numbers) and `detmath` (exp, sin, cos and log with the same bits in every engine).
- `src/jobs.ts`: slow computations that run in a worker.

## Rules (permanent)

- Controls that change a figure go in the caption closest to the plot they change: in a multi-panel figure, that panel's own caption
  directly under it (`xp-panel-caption`). Controls that change every panel go in the shared caption. Prose never holds a control; it may
  show the current value as plain text.
- Never describe panels by position ("left", "right", "above", "below"): figures stack on phones. Give each panel a visible title
  (`xp-panel-title`) and refer to it by name. Positions inside a single plot are fine.
- Every claim is checked: numbers and statements in the prose are tests, and claims about a paper come from its text.
- Simulations use `Rng`, never `Math.random`. Models are worker-safe.
- Never simulate during render. Anything slower than about 50 ms per change is a job (`src/jobs.ts`) run through `useJob`.
- Colors come from the CSS tokens in `src/index.css` (validated categorical palette, light and dark). A color keeps one meaning per view.
- Never commit unlicensed code or papers: they go in gitignored `reference/`.
- Pushing to `main` publishes the site. Push only when a page is verified and Jason has approved it.
