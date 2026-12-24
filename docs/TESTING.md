# Testing

## What runs

- `npm test`: the kit (`tests/kit.test.ts`, with a case for every job), the deterministic math, the catalog, and each page's claims
  (`tests/<id>.test.ts`). `tests/catalog.test.ts` also checks every page for the rules a program can check: it loads, lists its sources,
  never names a panel by its position, never uses `Math.random`.
- `npm run check`: every page in Chrome at 1280 and 390 px: console errors, sideways overflow, scrubbable numbers that don't change, and
  long tasks (> 50 ms) while scrolling and changing numbers; with `--throttle 4` for a mid-range phone. Screenshots go in `shots/`. It needs
  a preview running (Vite allows one per project): `npm run preview:example` with `--url http://localhost:4174/`, or
  `npm run build && npm run preview`.
- GitHub runs lint, tests and the build on every push. A push to `main` deploys only if they pass. The browser check is local only.

Still by hand: reaching each goal in a browser, dark mode, and looking at the screenshots.

## Baseline, 2026-12-22

- 20 tests pass; typecheck, lint and build are clean; the example page is not in the site's build.
- Browser check of the home and example pages: nothing reported at 1x. At 4x throttle, one or two tasks of 71 to 83 ms while loading, none after.
- By hand on an emulated phone in dark mode: predict, pause, reset, the tap slider, the goal, and progress on the home page.

## `frictionless-slope`, 2026-12-22

- 36 tests pass in all. The page's formulas are checked against a step-by-step simulation from the forces, and each claim in the text about
  the figures has a test.
- Browser check: nothing reported at 1x; at 4x throttle, one or two tasks of 81 to 100 ms while loading, none after.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached, the ball timed by hand (keyboard; mouse on desktop only), early
  release, the blind-spot figure with and without taps, a shared sandbox link opening at the sandbox. No console errors.
- Not tested: whether a real eye loses the dot at the distance given (only the geometry is), and holding the water button by touch on a real phone.

## `three-thermometers`, 2026-12-23

- 15 tests of the page's claims: 26 at 50 for water, the fall near freezing, the mixture's heat balance, Regnault's spreads, and every goal reachable.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached, a shared sandbox link opening at the sandbox. No console errors.

## `clock-time`, 2026-12-23

- 9 tests: the order of the flashes for travelers, no effect before its cause, the twins' ages worked out in the traveler's own frames, the 1971
  measurements against their predictions, and the film (one ball gives nothing away; forty do; it obeys the same law backwards).
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached, including three films of forty balls called in a row by counting
  the balls on the left at the start. A shared trip opens at the trip. No console errors. The sound was not listened to.

## `before-you-look`, 2026-12-23

- 7 tests: the trade between path and bands, dots landing with the stated chances, Bohm's velocity against the continuity equation, his paths against the
  wave's final odds, all 16 plans of the game (none beats 75%), and the 2015 measurement against 75% and the quantum limit.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached; a shared bench opens at the bench. No console errors.

## `fish-in-the-bowl`, 2026-12-23

- 7 tests: the triangle's angles against area over radius squared, worlds recovered from their angles, which measurements can prove a world round, that
  some round world always fits when a flat one does, the least size of our universe, and the lamp.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached; a shared world opens at the sandbox. No console errors.
- The slowed-down check found a 65 ms hitch on the phone, in 6 runs out of 6: the first `toLocaleString` loads the browser's number formats. The page
  now puts in its own commas, and 4 runs out of 4 were clean. Don't use `toLocaleString` in figures.

## `what-stays`, 2026-12-23

- 7 tests: a spot left alone stays one; cut, it heals, then there are two, then four; its first matter is gone at the same size; without food it dies;
  stirring keeps every amount and nothing comes back; and what the lists can and can't tell apart.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached; a shared dish opens at the sandbox. No console errors.
- The first version grew its spots when the page opened, and the check found a freeze of 155 ms. The settled spot is now stored as a profile and
  stamped in; a test compares it with one grown from a drop.

## `catch-a-ball`, 2026-12-23

- 11 tests: the best mix of expectation and sight against a direct search, the image that rises steadily for a fielder in the right place, watching
  in still air and in wind, a ball out of sight, a wind too strong to outrun, and 4,368 still-air hits in which watching never does worse.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached, with balls caught by pressing the buttons from what the bar shows
  and nothing else; a shared hit opens at the sandbox. No console errors.

- The slowed-down check found hitches of 50 to 72 ms, in 9 runs of 12, when the first goal was reached. A trace showed the browser looking for a font
  with a check mark in it. Goals on every page now draw the mark. Don't let a figure's change bring in a character the page hasn't used.

## `your-red`, 2026-12-23

- 5 tests: Ben never misnames anything; no swap of the ring changes a name or a likeness; the lightness of colors against the standard; the question
  that tells Ann and Ben apart; and that of 23 swaps the hardest to catch is one mirrored one, given away by 8 pairs of 66.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached; a shared swap opens at the sandbox. No console errors.
- Whether the afterimage is strong enough on an ordinary screen has not been tried with people.

## `one-number`, 2026-12-23

- 12 tests: the most a sea can replace; 7.5 a year empties 10 seas of 20 and 6 is the largest safe catch; a share does better, until the count is twice too
  high; the daisies hold the planet between 19 and 31 degrees and then lose it at one percent more sun; and they don't come back at the same point.
- By script, at 1280 px and on an emulated phone in dark mode: every goal reached; a shared rule opens at the sandbox. No console errors.
- Known and left: when the first figure of `clock-time` scrolls into view, laying out its text takes about 48 ms with the processor slowed four times. That
  is at the limit, so the slowed-down check reports it now and then (2 of about 20 runs). It happens once per visit.

## The series section, 2026-12-23

- Tests: every page of a series is under its address, writes its settings there, and links only to addresses that exist; first addresses are sent on.
- In a browser: an old shared link opens at the new address with its settings; next, back to the series, and the browser's own back; dark mode.
- `npm run check` now follows the cards from the home page to each series and its pages: 22 ok at normal speed and slowed down.

## Three voices, next links and the best marks, 2026-12-23

- Tests: every page of the series has one closing question in the three voices (the type asks for all three), and the best marks on page 2 are 12 and 84.
- In a browser: all 27 answers open; each page's last link leads to the top of the next one, and the ninth goes back to the series; page 2's new goal reached at 12 and 84.

## Page 3's section on measuring, 2026-12-24

- Tests: no clock's reading depends on the speed of the whole world; the sundial and the hour hand turn as real ones do.
- By script, at 1000 px and on an emulated phone in dark mode: all four clocks read, both goals reached, the lamp goes out in half the time at double speed.
- Known and left: slowed down four times, `what-stays` and `one-number` now and then report a task of 50 to 76 ms while scrolling. The version published before this
  section did it too (2 of 8 page runs), so it isn't new. The cause hasn't been looked for. At normal speed nothing is reported.

## Page 2 without its sandbox, 2026-12-24

- The numbers in the new fold-out (45 and 55, 12 and 84) keep their tests. An old link with sandbox settings in it opens the page at the top.
