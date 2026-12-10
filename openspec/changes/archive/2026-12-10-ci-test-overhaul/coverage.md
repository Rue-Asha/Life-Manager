# Coverage report: replaced e2e files

Merged from the `## Coverage` sections of `ledger/U4.md` to `U7.md` (S12) and the scenario tables of the same ledgers
and `ledger/U1.md`. Client coverage only; server-side code is judged by the scenario mapping.

Method. Baseline: `npm run coverage:e2e -- e2e/<file>.test.ts` on the unchanged file, desktop and phone, kept outside the
repo under `~/.cache/flow/Life-Manager/coverage/U4` to `U7`. Replacement: `npm run coverage` (the `unit` and `component`
projects) plus the e2e files the unit kept, compared with `scripts/coverage-diff.mjs`. An e2e run also loads the layout,
the shell and every route it passes, which a component test does not render, so "lost alone" is large and no measure of
loss. The figure that counts is the baseline lines that neither the replacement nor the retained e2e files cover. Each
unit measured on its own branch, so none of the figures is a run over the merged tree. U4 and U5 measured against the
whole remaining e2e suite of their tree (U6 and U7 files still unchanged there); U6 against the 17 files of its list; U7
against the 20 files of its list that remain plus the pages the cut tests visited, and not the whole suite (Rue,
2026-12-10). No whole-suite `coverage:e2e` run was made on the merged tree: tasks.md asks for one row per replaced file,
not for a union table, and a run takes about 25 minutes under the machine's load. `proof:full` on the final tree is the
check that the kept suite is green.

## U4: sprint, planning and Today

| replaced or trimmed e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `sprint-views` (trimmed, 3 tests cut) | 1773 | 0 | no loss; the trimmed lines were geometry and CSS reads |
| `sprint-rail` (trimmed, 1 test cut) | 1460 | 0 | no loss |
| `sprint-states` (trimmed, "Phase prompts replace the sprint" to a component test) | 1496 | 0 (848 alone: the sprint shell and views, covered by the rest of the suite) | no loss; `sprint/page.component.test.ts` |
| `plan-states` (trimmed, 3 tests cut or moved) | 1558 | 0 (813 alone: the plan page's other regions) | no loss; `sprint/plan/page.component.test.ts` |
| `plan-actions` (deleted, to a server-tier test) | 1083 | 0 (576 alone: the backlog page and shell; the action is server code) | no loss; `todos/plan-actions.server.test.ts` |
| `review-states` (trimmed) | 1295 | 0 | no loss |
| `today` (8 tests to a server-tier test, 1 trimmed) | 1712 | 0 (1011 alone: the Today page rendering, covered by the kept Today tests) | no loss; `page.server.test.ts` |
| `today-states` (trimmed) | 1192 | 0 | no loss |

Server-tier moves, by scenario mapping (`R` is `src/routes/(app)/`):

| scenario | now |
|---|---|
| Today shows today's sprint todos and overdue todos; Planned-today backlog todo shows on Today between sprints; Backlog todos due today are listed only when today is not a sprint day; Today without an active sprint prompts to plan; Today with a pending review prompts to review; Nothing today shows a calm empty state | unit, `R/page.server.test.ts`, same titles (the load; the rendered rows stay in the kept Today e2e tests) |
| Overdue todo planned for today shows once on Today | unit, `R/page.server.test.ts` (merged from two e2e tests) |
| Archived class todo cannot be planned | unit, `R/todos/plan-actions.server.test.ts` |
| Phase prompts replace the sprint | component, `R/sprint/page.component.test.ts` |
| Empty draft hint differs for pointer and touch | component, `R/sprint/plan/page.component.test.ts` |

## U5: aspects, backlog, recurring and todos

"Lost alone" is the baseline against `npm run coverage` only; "lost after union" adds the whole remaining e2e suite.

| replaced or trimmed e2e file | e2e lines covered | lost alone | lost after union | verdict |
|---|---|---|---|---|
| `aspects` (trimmed, 1 test cut) | 1457 | 833 | 0 | no loss |
| `aspects-states` (merge, trims, 3 tests moved or cut) | 1793 | 1114 | 0 | no loss; the merged test ends on `/aspects` because V8 coverage resets on navigation |
| `aspect-order` (deleted) | 1007 | 384 | 0 | no loss |
| `welcome` (trimmed) | 1016 | 471 | 0 | no loss |
| `backlog` (trimmed, extended) | 1658 | 1034 | 0 | no loss |
| `backlog-states` (merge, trimmed) | 1670 | 1042 | 0 | no loss |
| `recurring` (1 test moved) | 1078 | 427 | 0 | no loss; inline weekday error in `RuleForm.component.test.ts`, the action's answer in `recurring/page.server.test.ts` |
| `recurring-classes` (extended) | 1556 | 919 | 0 | no loss |
| `recurring-states` (merge, trimmed, 1 test cut) | 1067 | 420 | 0 | no loss |
| `todo-classes` (1 test cut, 2 moved to unit) | 1614 | 944 | 0 | no loss; `todos/page.server.test.ts` |
| `todo-planning` (5 tests cut or moved, the 1440 board test cut) | 2196 | 1510 | 6 | accepted: function headers and closing braces that the e2e line map counts and V8 statements do not (`TodoFields.svelte` 94 and 97, `slot.ts` 48, 53, 56, 58); the bodies run in `TodoFields.component.test.ts` |
| `todo-projects` (1 test cut) | 1609 | 962 | 0 | no loss |
| `editor` (merge, 2 tests cut) | 1673 | 1001 | 0 | no loss |

`aspect-page`, `todos` and `dialogs` were baselined and not changed. The union run had four timeouts under the coverage
slowdown, all in other units' files; they passed in `proof:full` on that tree and partial coverage can only add lost
lines, of which there are none.

Moves by scenario mapping: the delete-aspect dialog copy and the receiver rules are `DeleteAspectDialog.component.test.ts`;
the colour and icon counts are `ColorIconPicker.component.test.ts`; "the time row appears only once a day is planned",
"Add time and the length chips set To", "moving From keeps the length of the slot" and "Retyping From after clearing it
restores the slot length" are `TodoFields.component.test.ts`; "Archived class todo edited via todos is rejected" and
"Deleting a single todo of an archived class is allowed" are `todos/page.server.test.ts`.

## U6: Uni, projects, calendar and Proton sync

| replaced or trimmed e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `uni` (2 cut, 1 trimmed, 4 extended) | 1437 | 0 | no loss |
| `uni-states` (5 tests merged into `uni` and `class-detail`, 2 kept) | 1627 | 0 | no loss |
| `uni-sprint-todos` (3 cut or moved, 2 trimmed) | 1505 | 0 | no loss; type tags in `ThisWeek.component.test.ts` |
| `class-detail` (1 cut, 3 extended) | 1872 | 0 | no loss |
| `projects` (3 cut, 1 trimmed, 4 extended) | 1274 | 0 | no loss |
| `project-detail` (2 trimmed, 2 extended) | 1541 | 0 | no loss |
| `projects-states` (deleted, all 7 merged) | 1441 | 0 | no loss |
| `calendar` (5 trimmed) | 1440 | 0 | no loss |
| `calendar-states` (3 trimmed) | 1172 | 0 | no loss |
| `proton-page` (1 cut) | 897 | 0 | no loss |
| `proton-sync` (7 trimmed to the page-to-event path) | 2177 | 0 | no loss; server side by the mapping below |
| `sync-states` (1 moved to component, 1 trimmed) | 896 | 2: `+page.svelte` 33 and 38 | accepted: header and closing brace of `copyCommand`, its body (34 to 37) is covered by `sync/page.component.test.ts` |

Proton operation sequences by scenario mapping: the e2e journey kept only the UI action, the pass and the event the fake
holds. Calls, spec objects, argv, `--yes` and `--zone` are held by `src/lib/server/proton/sync.test.ts` ("Planning a todo
creates its event"), `app-journey.test.ts` ("A planned todo reaches the CLI with its title, date and times", new) and
`cli.test.ts` ("Timed events are sent in Europe/Berlin"); U6 checked each by changing the app line and watching them go
red. "Re-login command can be copied" is the component test `sync/page.component.test.ts`.

## U7: shell, navigation, motion cuts and the layout smoke

| replaced or trimmed e2e file | e2e lines covered | lost after replacement | verdict |
|---|---|---|---|
| `a11y-floor` (2 tests cut) | 2261 | 0 | no loss |
| `motion` (deleted, 3 tests moved) | 1888 | 0 | no loss |
| `overlay-scroll-hit-area` (deleted, 3 tests moved) | 1571 | 0 | no loss |
| `responsive` (deleted) | 1284 | 0 | no loss |
| `chrome-text` (deleted) | 1203 | 0 | no loss |
| `pill-bar` (2 tests cut) | 1500 | 0 | no loss |
| `top-bar` (1 cut, 2 trimmed) | 1308 | 0 | no loss |
| `more-hub` (2 trimmed) | 897 | 0 | no loss |
| `navigation` (extended) | 1015 | 0 | no loss |
| `journey` (screenshots cut) | 2205 | 0 | no loss |
| `contract-copy` (string half to unit) | 908 | 0 | no loss |
| `error-pages` (1 merged) | 1118 | 0 | no loss |
| `sprint-rail` (2 cut) | 1460 | 0 | no loss |
| `aspects-states` (1 cut) | 1721 | 0 | no loss |
| `dialogs` (1 cut) | 1817 | 0 | no loss |
| `today` (1 cut) | 1707 | 12 | accepted: 8 declaration and brace lines of `Toast.svelte` and `(app)/+page.svelte` 79, 80, 282, 283 (tick handler and toast mount). Every Today tick test runs them, but each ends with a reload, which drops the page's coverage; the baseline had them because the cut test ended on the Undo click. `Toast.component.test.ts` covers the component |
| `today-undo` (1 cut) | 1180 | 23 | accepted, same cause: 12 `Toast.svelte` declaration lines and `(app)/+page.svelte` 79 to 90, 282, 283 |

Moves by scenario mapping: `contract-copy` "Contract strings stay" is the unit test `scripts/contract-copy.test.ts` (the
rendered empty states stay in e2e); the toast announcement is `src/lib/components/ui/Toast.component.test.ts` ("Undo toast
is announced without taking focus"; red first: `role="alert"` fails all three). `error-pages` "Unknown detail ids show the
404 page" is merged into the three per-page tests. `overlay-motion` and its two scenarios went in U1.

## Scenarios left with weaker proof, for Gate 2

The three view-transition tests stay in `e2e/navigation.test.ts` ("Route changes and view switches use a view transition",
"Navigation without View Transitions is instant", "Reduced motion navigates without a transition"); they check that the
API is called once per navigation, not at all under reduced motion, and that nothing errors without it. They do not check
what the transition looks like.

The layout smoke (`e2e/layout-smoke.test.ts`) replaces the target-size and focus-ring sweeps with axe `target-size` and
tab reachability. Two elements are excused from `target-size`, named by their own markup, so a failure elsewhere under the same
row stays a finding: the todo row's title button (`<button class="title">`, a text-sized hit target inside the row, which the
WCAG 2.5.8 spacing exception does not cover) and the project badge link in a row's meta line (`<a class="badge">`). Rue decides
whether those two are acceptable.

"Moving a todo from the rail starts a move animation", "A todo added on Today settles in and ticking stays instant",
"Navigation keeps the bars still" and "Menus and sheets open softly" have no proof line any more (durations, computed
animation names and wall-clock timing). The two reduced-motion scenarios rest on `a11y-floor` › "Reduced motion removes
movement".

The requirement "Chrome text must not select" is REMOVED in the `design-direction` delta; its three scenarios checked
computed `cursor` and `user-select` and went with `chrome-text`. The editor and the notes toggle stay proven in `editor`,
`project-detail` and `class-detail`.

U7 rewrote the "family motion" scenarios of the `uni-hub` and `it-projects` deltas, which U6 wrote, as "Archived group
expands and collapses" and "Implemented group expands" (`aria-expanded` and the inert panel); the cross-fade is the
`motion` navigation scenario.

Requirement texts that keep geometry sentences and no scenario for them (accepted): the Desktop top bar fitting from
768 px, the Phone pill bar at 320 px with 44 px targets and "nothing under the
pill bar", the sheet primitive as a centred card from 768 px and a bottom sheet below, the Accessibility floor's 44 × 44 px
phone targets and focus not obscured by the bars, "the board's three columns share the width evenly" from 1280 px, the
week rail and the plan screen's side-by-side draft and backlog from 1280 px and stacked below, and the readable-at-320
lines of the states screens. They rest on the layout smoke, the nightly width matrix and Rue's visual judgement.

Accepted gaps, round 1 review (each has an in-spec `**Reason**` in its requirement): the focus-ring clause of the Accessibility
floor (no replacement, axe covers reachability only); the 44 px and "nothing under the pill bar" clauses of the Phone pill bar;
the centred dialog card from 768 px and the toast above the pill bar; the two-column rule list from 1280 px; the week and board
column widths and wrapping from 1024 to 1279 px; the calendar's equal cell heights, "never struck through" and mark shapes; the
plan screen's side-by-side draft and backlog; the 220 ms grow of a group expand (only "opacity, not a growing track" under reduced
motion is asserted, through the computed `transition-property` of the panel); and `+page.server.ts` of `/sprint` returning no todos
outside a running sprint (the component test feeds the page a stray todo and checks the page shows none, the load itself is not
unit-tested). Local PORT defaults to 4173, the homelab runner range; `assertPortFree` fails loudly on a clash, so a local run
without `PORT` set stops instead of colliding.

A refusal that arrives after the 500 ms window of the sync-state waits passes unnoticed (accepted; a server-answer wait is not worth its cost).

Gate 2: the PR-tier layout smoke runs at 390 and 1280 px only, so the 320 px `.todolist` fix is not covered on the PR tier; only the nightly width matrix reaches 320 px.

Every test named by a `proof:` line of the deltas exists under that name: 378 proof lines, 0 names missing.

## S10 cuts: CSS, geometry and motion

| unit | what was cut | what covers it now |
|---|---|---|
| U4 | computed colours, struck-through checks, board and week column boxes, the rail's sticky position, sideways-scroll and `scrollWidth` reads, the busy-day box measurements, the 1440 facts line wrapping | the kept state tests keep the behaviour; scroll is in the layout smoke; the planned label is "Board card shows the planned date and slot" |
| U5 | one-row aspect layout, 44 px picker boxes, preset background colours, two-column rules at 1280, class and project badge wrapping on the phone, planned-label overflow | `ColorIconPicker.component.test.ts` counts the colours and icons; picking is "Submit waits for a choice"; sideways scroll is the layout smoke |
| U6 | one-row class and project layouts, card fill at 1600, side-by-side panels from 1280, type fills and tag contrast, project title hyphenation, the sync page's overflow and screenshots | `ThisWeek.component.test.ts` (letters, title, glyphs), the kept `uni`, `projects`, `class-detail` and `sync` tests |
| U7 | target sizes, focus ring walk, chrome cursor and `user-select`, top bar and pill bar fit, bar-versus-row compare, view-transition names, dialog box sizes, toast position, screenshots in `journey` and `responsive` | the layout smoke (`@both`, axe), `navigation`, `dialogs` (behaviour and copy) and the nightly width matrix in `a11y-floor` |

Screenshot scenarios stay manual.

## Run time, before and after

Before: the suite at `ade5105` (the base of the change), one Playwright project, `workers: 1`. After: this tree, projects
`desktop` and `phone`, 3 workers in CI and 2 locally, counts from `npx playwright test --list`. A `@both` test counts once
in each project.

| | before | after |
|---|---|---|
| e2e runs, phone | none (no project split) | 59 |
| e2e runs, desktop | 489 (one project) | 373 (372 without `@nightly`) |
| e2e runs, total | 489 | 432 (431 without `@nightly`) |
| e2e files | 67 | 61 |
| `@smoke` runs | none | 7 |
| `@nightly` runs | none | 1 |
| local wall time of `proof:full` | not measured | 228 s with `proof` included; the e2e step 3.6 min, 432 passed, 0 failed, at 2 workers |
| CI e2e step, `homelab-check` median | about 1435 s | not measured until the post-merge check |

`PORT=4780 VITEST_MAX_WORKERS=4 npm run proof:full` on the final tree ran at a machine load of 11 to 15, so the local figure is an
upper bound. The 1435 s figure is the PR e2e step median in `proposal.md`, measured over 5 PRs before the change. The target of design.md
(D6) is 400 s, measured after the merge.
