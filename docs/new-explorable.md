# Building a new explorable

Read `docs/explorables.md` first, then look at `src/explorables/_example/` (`npm run dev`).

## 1. Agree on the direction

Before building, ask Jason a few high-impact questions: what the page should argue, which results to reproduce, how faithful to be. Write the
answers in `docs/DECISIONS.md` and the plan in `docs/PLAN.md`. Then work autonomously, committing locally in logical steps.

## 2. Authenticity comes first

- **Ground every claim in the source.** Read the paper (and the code, if any), cite its figures, quote only briefly.
- **Reproduce before you explain.** If a paper has no code, reimplement it from the text.
- **List every gap.** For each choice the source leaves open, record what you chose and why, in an `Aside` on the page and in `docs/PLAN.md`.
- **When results differ from the source, find out why before shipping.** If it can't be fixed, state the difference on the page plainly.
- **Make the comparison fair before writing caveats.** Use the paper's number of runs and trials when that is affordable.

## 3. Build

1. `src/explorables/<id>/model.ts`: the math, with tests in `tests/<id>.test.ts`.
2. `src/explorables/<id>/<Name>.tsx`: the page, from `Article` and `Section`; figures in the same folder; `Sources` at the foot.
3. Slow computations: a job in `src/jobs.ts`, and a case for it in `tests/kit.test.ts`.
4. Data from long runs: `scripts/<id>-*.ts` writes JSON into the page's folder and records the command. Temporary scripts are named
   `scripts/.<name>.tmp.*` and never committed.
5. An entry in `src/explorables/catalog.ts`, with `draft: true` until Jason has reviewed it. A page on its own lives at `#/explore/<id>` and gets a card on the home page.
   For pages that belong together, add an entry to `series` in the same file and give each page its `series`: they live at `#/<series>/<id>`, are
   listed on the series' own page in the catalog's order, and share one card on the home page.

Page structure:

1. Open with a question, and a live preview of the payoff if you can.
2. One idea per section, each adding one thing to the last.
3. `Predict` before every result that isn't obvious.
4. `Goal`: small puzzles the figure checks. Every goal must be reachable, and a test or browser script must reach it.
5. Climb the ladder: a live trace, the whole run, then the family of runs.
6. End with the big-picture result and the sources, and a sandbox only if something is left worth playing with (`docs/explorables.md`).

## 4. Before you call it done

1. `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` all pass, and every claim on the page has a test.
2. `npm run check`, at normal speed and with `--throttle 4`, reports nothing. Look at the screenshots in `shots/`, desktop and phone, in full.
3. Every goal was reached in a real browser, and dark mode looks right.
4. `docs/PLAN.md` and `docs/TESTING.md` say what was built, every choice, and what was checked.
5. Commit. Push only if Jason approved it: `main` deploys. Watch the deploy, then check the live page at phone width.
6. Report plainly: what's live, the main result, where it differs from the source and why, and what was checked. Never present a failed
   check as a success.
