# Explorable explanations

Principles and rules for every page on this site, carried over on 2026-12-22 from BBE-web-education's `docs/explorables.md` and
`docs/explorable-agent-prompt.md`, without the parts about that site's subject. When a review teaches something new, add it here.

## References (from https://explorabl.es/tutorials/)

- Bret Victor, *Explorable Explanations* (2011), http://worrydream.com/ExplorableExplanations/: reactive
  documents (the reader changes the author's assumptions and sees the consequences), explorable examples,
  widgets integrated into prose that still reads as normal text; a sandbox alone is not an explanation.
- Bret Victor, *Up and Down the Ladder of Abstraction* (2011), http://worrydream.com/LadderOfAbstraction/:
  first give control over time and parameters, then abstract over time (draw the whole trajectory), then
  over a parameter (a family of curves, a bifurcation diagram); every abstraction should step back down to
  the concrete case.
- Nicky Case, *How I Make Explorable Explanations* (2017), http://blog.ncase.me/how-i-make-an-explorable-explanation/:
  start with a question the reader cares about; start on the ground with a concrete experience; climb step
  by step, linking steps with "therefore" and "but"; end with an open sandbox.
- Nicky Case, *Explorable Explanations: Design Patterns* (2014), http://blog.ncase.me/explorable-explanations/,
  and *4 More Design Patterns* (2018), https://blog.ncase.me/explorable-explanations-4-more-design-patterns/:
  do / show / tell (interactivity where it explains best), start small and build big (one mechanic at a time,
  then combine), place your bets (predict before reveal), puzzles that prove understanding, sandbox last.
- Nicky Case, *I Do And I Understand* (2015), http://blog.ncase.me/i-do-and-i-understand/: start the model
  simple and keep its whole state visible; let readers prove the result to themselves.
- Amit Patel, *Making of: Line drawing tutorial* (2017), http://www.redblobgames.com/making-of/line-drawing/:
  split the idea into steps, each with its own diagram; scrubbable numbers; one shared state per diagram;
  clear affordances (cursors, hover feedback, large hit areas); show when the reader reaches a goal.

## How these pages apply them

- **Open with a question** the reader cares about, and a live preview of the payoff if possible.
- **One idea per section**, each reusing the previous section's figure or parameters and adding one thing.
- **Scrubbable numbers** (`Scrub`) in the figure's caption own the parameters, so sentences and figures stay in sync.
- **Predict, then reveal** (`Predict`) before each result that isn't obvious; **goals** (`Goal`) for puzzles, checked
  by the figure itself.
- **Inline actions** (`Act`) apply a configuration the text is talking about.
- **Climb the ladder**: a live trace, then the whole run, then the family of runs with a live dot on it.
- **Asides** (`Aside`) hold depth (numerics, hints, side conditions) so the main line stays short.
- **Show how it is known.** Where a page shows a computed result, explain which parts come from simulation and which
  from analysis, and let the reader see one checked against the other.
- **A sandbox only if something is left worth playing with**, and then last. It must not hand the reader what the page says nobody has, repeat an earlier figure with more
  numbers, or ask what it can't answer. Otherwise end on the question. Give it the reader's settings in the URL (`writeHash` in `src/ui/urlState.ts`) so it can be shared.
- Colors of symbols in equations match the figures.

## Layout rules (permanent)

- **Controls live with their figure, in the closest caption.** Every scrubbable number, slider or checkbox that changes
  a figure sits in the caption closest to the plot it changes. In a multi-panel figure that is the panel's own caption,
  directly under it (`xp-panel-caption`); only controls that change every panel go in the shared caption. Prose can state
  the current value as plain text and say "change it in the figure's caption", but never holds the control itself.
  (Readers on phones otherwise scroll between a number and the figure it moves.)
- **No positional panel references.** Multi-panel figures stack on phones, so "left/right/above/below" break.
  Give each panel a visible title and refer to it by name ("the *resting states* panel").
- **Prose numbers only for things that change no figure.**
- **Every control must visibly change its plot.**
- **It has to work at 390 px wide.** Jason reviews on a phone.

## Engineering rules

- A page's model goes in its own `model.ts` with tests. It is worker-safe (no DOM or React).
- Simulations are deterministic: `Rng` with a seed, never `Math.random`. Long or chaotic runs that must match between Node and the
  browser use `src/sim/detmath.ts` (engines' `Math.exp` and `Math.sin` differ in the last bit).
- Live figures use `useLive`: steps in scaled real time with a time budget per frame, paused off screen, paused at start for
  reduced motion. Pass the figure's container as `box`.
- Anything slower than about 50 ms per change runs as a job through `useJob`, not in a `useMemo` (`useDeferredValue` doesn't stop a
  slow computation from freezing the page).
- Wrap every figure past the first screen in `WhenNear` so the page mounts quickly. No task over 50 ms while scrolling or
  scrubbing, also at 4x CPU throttle.
- Verify every claim the prose makes about a model with a test before publishing.
- Measured data comes from committed scripts, and page numbers are computed from that data, never typed into the prose.

## Lessons from review

From Jason's reviews of the BBE explorables; apply these to every new page.

**Framing and content**
- Frame questions around the phenomenon, not the author's background.
- Draw the contrasts that make the model's choices meaningful (with and without a mechanism).
- Keep a helpful analogy even when it is only approximately true, and add a footnote (`FnRef`, `FnText`) stating exactly when it holds.
- End with the big-picture result and where it leads.
- Explain how results are known: simulation or analysis, and check one against the other on the page.
- Ground every claim about a paper in its text. Read the PDFs (into gitignored `reference/`), quote briefly, cite figures,
  and say when a number is approximate or an asymptotic limit.

**Interaction**
- On phones, scrubbable numbers open a real slider on tap; drag only with a mouse. (`Scrub` does this.)
- Prefer smooth, direct manipulation over jumps: click in a plot to place the system there; drag to sweep a parameter that glides at
  a limited rate; leave a fading trail; use smooth (sin^2) pulses rather than steps.
- A goal that needs a precise click on a thin line or point snaps clicks within a finger's width (about 20 px on touch, 12 px with a
  mouse) and has a `hint`.

**Visual conventions**
- Give every panel of a multi-panel figure a visible title.
- Labels on canvases pick the side where they fit, and shorten on narrow screens; equations wrap on phones.
- Translucent cell grids need integer, non-overlapping edges, or they show seams.

**Process**
- Check every section on desktop and an emulated phone with interactions, not just a static load, and measure long tasks at 1x and 4x
  CPU throttle.
