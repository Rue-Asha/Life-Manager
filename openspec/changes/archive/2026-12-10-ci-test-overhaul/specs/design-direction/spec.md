## MODIFIED Requirements

### Requirement: Spec-named tests survive the redesign
Every e2e test that a `proof:` line in `openspec/specs` names (by quoted name, or as "Scenario: <title>" for a bare `e2e` line) SHALL be recorded in `scripts/spec-tests/<capability>.txt` (one file per capability, one title per line, without tags; a test that moves to a component or unit test keeps its line) and SHALL still exist at every merge among the test titles in `e2e/`, `src/**/*.test.ts` and `scripts/*.test.ts`, compared with the title tags `@phone`, `@both`, `@smoke` and `@nightly` stripped, unless a change REMOVES or MODIFIES its scenario and the delta names the test's replacement or removal; the unit that retires or renames such a test edits its line in the same commit. `__test/*` hooks stay unchanged. (S27)

#### Scenario: Every spec-named e2e test still exists
- **WHEN** every title in `scripts/spec-tests/*.txt` is looked up among the test titles of `e2e/`, `src/**/*.test.ts` and `scripts/*.test.ts` with tags stripped
- **THEN** each is found, and every line removed from the lists since they were split is a test that a delta of this change retires or renames
- **AND** the removal check is done by the reviewer against the deltas (`git log -p scripts/spec-tests/`)
- **proof:** unit

#### Scenario: A tagged or moved test still counts
- **WHEN** a listed test's title gains a tag suffix such as ` @phone`, or the test moves from `e2e/` to a component or unit test with the same "Scenario: <title>" name
- **THEN** the guard still finds it
- **proof:** unit

### Requirement: Aspect colours on fingerprint tokens
The eight aspect colours (sage, sky, lavender, ochre, berry, lagoon, tangerine, slate) SHALL resolve to the fingerprint's `--aspect-<name>` tokens, with `--aspect-ink` for an icon on its chip; tints derive from those tokens. Stored aspect colours SHALL keep their current names, so no data changes. An aspect colour is content: it SHALL never stand in for the accent or carry a state alone. (S26, R5)

**Reason**: Scenario dropped: "Stored aspect colours render without a data change": it read the computed background of a token, a CSS value cut by S10; "Every aspect colour has a fingerprint token" (unit) stays.

#### Scenario: Every aspect colour has a fingerprint token
- **WHEN** the keys of `ASPECT_COLORS` and the vendored `src/lib/styles/fingerprint/tokens.css` are read
- **THEN** each of the eight keys has a `--aspect-<key>` token, and every colour `aspect-style.ts` returns is a `var(--aspect-…)` reference, no literal
- **proof:** unit

### Requirement: Accessibility floor
Every screen SHALL meet WCAG 2.2 AA: phone targets of at least 44 × 44 px (24 × 24 minimum for inline controls), visible focus that is not obscured by the bars, no horizontal scroll from 320 to 1920 px, and reduced motion honoured. (S24)

**Reason**: Scenarios dropped: "Controls meet the target sizes" (a geometry sweep of bounding boxes and `elementFromPoint` reach) and "Focus is visible and not obscured" (focus-ring geometry and clip checks), both cut by S10. Axe `target-size` and `color-contrast` in the layout smoke replace the first, with the todo row title button and the project badge link excused by element; the focus-ring clause has no replacement (accepted gap, listed in the coverage report), tab reachability is axe's.

#### Scenario: No horizontal page scroll from 320 to 1920
- **WHEN** every route is opened with the worst-case seed at 320, 390, 768, 1280 and 1920 px
- **THEN** none scrolls horizontally
- **proof:** e2e (the `@nightly` tier)

#### Scenario: Reduced motion removes movement
- **WHEN** with `prefers-reduced-motion: reduce` Rue navigates, opens a dialog and a menu, and moves a todo
- **THEN** no transform or position animation runs; only colour and opacity change
- **proof:** e2e

#### Scenario: WCAG 2.2 AA review passes
- **WHEN** the gate-7 accessibility review runs over every route at 375 and 1280 px
- **THEN** it reports no AA failure
- **proof:** manual (review recorded in verification.md)

#### Scenario: Focusing a bar control keeps the scroll position
- **WHEN** with Today scrolled at 375 px and at 1280 px Rue focuses each link of the main navigation in turn
- **THEN** the page does not scroll
- **proof:** e2e

#### Scenario: A row title only takes clicks inside its own row
- **WHEN** on Backlog at 375 px and at 1280 px Rue clicks the lower edge of a group toggle, and the gap just above a row that sits directly below another row
- **THEN** the toggle changes its `aria-expanded` and no editor opens, and the editor of the row below does not open
- **proof:** e2e

### Requirement: Shared dialogs, menus, toast and error pages
Dialogs and sheets SHALL be built on the fingerprint `sheet` primitive (a centred card from 768 px, a bottom sheet below), trap focus, return it to their trigger, and close on Escape, their close control and an outside click. Every confirmation dialog of contract §6 "Confirmations" SHALL keep its title, message and button labels. The undo toast SHALL be the only toast (`role="status"`, 5 s, "Undo"), announced without taking focus, and SHALL sit above the pill bar, never covering it. Menus SHALL be built on the fingerprint `menu` primitive. Empty states SHALL use the `empty-state` primitive. Unknown ids on `/aspects/[id]`, `/projects/[id]` and `/uni/classes/[id]` SHALL show a fingerprint 404 page with status 404 and a link back to the list. (S23)

**Reason**: Scenarios dropped: "Dialogs are bottom sheets on the phone and cards from 768 px" (bounding boxes of the sheet and card) and "Toast does not cover the pill bar" (bounding boxes), both cut by S10; the toast's `role="status"` and no-focus part moved to "Undo toast is announced without taking focus". The centred card from 768 px and the toast above the pill bar are no longer asserted (accepted gap, listed in the coverage report).

#### Scenario: Every dialog traps focus and returns it
- **WHEN** the todo editor, the quick add, each confirmation dialog and the backlog sheet are opened in turn and closed with Escape
- **THEN** focus stays inside each while open and returns to its trigger after closing
- **proof:** e2e

#### Scenario: Confirmation dialogs keep their copy
- **WHEN** each confirmation of contract §6 is opened (delete todo, rule, project, class, semester, aspect; mark implemented; archive semester; change IT aspect; change Uni aspect)
- **THEN** each shows its listed title and confirm label and "Cancel"
- **proof:** e2e

#### Scenario: Unknown detail ids show the 404 page
- **WHEN** `/aspects/99999`, `/projects/99999` and `/uni/classes/99999` are opened
- **THEN** each answers 404, renders inside the fingerprint frame and links back to its list
- **proof:** e2e ("Scenario: Unknown aspect shows Aspect not found", "Scenario: Unknown project shows Project not found", "Scenario: Unknown class shows Class not found")

#### Scenario: Opening and closing an overlay keeps the scroll position
- **WHEN** with the page scrolled on Today, Sprint and Backlog at 375 px and at 1280 px Rue opens "New todo" and the todo editor and closes each with Escape
- **THEN** the scroll position is unchanged while each is open and after each closes
- **proof:** e2e

#### Scenario: Undo toast is announced without taking focus
- **WHEN** at 375 px Rue ticks a todo done on Today and the undo toast shows
- **THEN** the toast is a `role="status"` element with an "Undo" button and focus is not inside it
- **proof:** component ("Scenario: Undo toast is announced without taking focus"); e2e ("Scenario: Ticking done offers undo")

### Requirement: Contract states and English copy
Every route SHALL render every state its contract section lists as applying (empty, single, many, overlong, error, loading where it applies), with English (UK) copy, sentence case and no exclamation marks; copy that the contract lists SHALL stay word for word unless this change's specs rename it. (S24)

#### Scenario: Copy has no exclamation marks
- **WHEN** every `.svelte` file under `src/routes` and `src/lib/components` and the copy module are scanned for user-facing strings
- **THEN** none contains "!" in visible copy
- **proof:** unit

#### Scenario: Contract strings stay
- **WHEN** the copy module and the rendered empty states of Today, Backlog, Recurring, Projects and Uni are compared with contract §7
- **THEN** each listed string appears unchanged
- **proof:** unit (the copy module and the contract §7 strings in `src/`); e2e ("Scenario: Empty states render the contract copy" renders the empty states of Today, Backlog, Recurring, Projects and Uni)

## ADDED Requirements

### Requirement: Layout and accessibility smoke
One e2e file, `e2e/layout-smoke.test.ts`, SHALL replace the CSS, geometry and motion e2e: core pages SHALL not scroll
sideways in the `phone` and `desktop` projects, and `@axe-core/playwright` SHALL find no serious or critical violation on
them. An axe violation SHALL be excluded per rule and selector with a one-line reason in the test and listed at Gate 2,
not fixed in app code in this change. `check-slop` and `check-drift` keep guarding tokens.

#### Scenario: Core pages do not scroll sideways
- **WHEN** Today, Sprint, Backlog, Calendar, Aspects, an aspect page, Uni, Projects, Recurring and Sync are opened with seeded data in the `phone` and the `desktop` project
- **THEN** none of them is wider than the viewport
- **proof:** e2e

#### Scenario: Core pages have no serious accessibility violations
- **WHEN** `@axe-core/playwright` scans the same core pages on desktop
- **THEN** it reports no serious or critical violation, apart from the exclusions listed in the test, each with its rule, selector and a one-line reason
- **proof:** e2e

## REMOVED Requirements

### Requirement: Chrome text must not select
**Reason**: Its three scenarios read computed `cursor` and `user-select` styles, CSS-only checks cut by the S10 rule; no behaviour is left to test in e2e (the editor, the notes toggle and the Done and Archived groups keep their behaviour tests in `editor`, `project-detail`, `class-detail`, `uni` and `projects`).
**Migration**: None; `check-slop` keeps guarding the fingerprint styles.
