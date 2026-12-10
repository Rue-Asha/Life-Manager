# motion Specification

## Purpose
TBD - created by archiving change sprint-management. Update Purpose after archive.
## Requirements
### Requirement: Moves travel to their new place
A todo moving between rail and sprint, between board columns, or between days SHALL animate to its new
place (FLIP / crossfade on the fingerprint motion tokens) while the gap it left closes over the same duration and counts
update. Dragging shows the fingerprint's drag ghost without tilt and a hairline drop slot. A move the server refuses
animates back to where it was. Under `prefers-reduced-motion: reduce` moves are instant. (S12, S10)

**Reason**: Scenario dropped: "Moving a todo from the rail starts a move animation": it read configured duration values (`MOVE_MS`, `flipOpts`), a token check cut by S10; "Add to sprint from the rail" proves the move itself.

#### Scenario: Reduced motion moves instantly
- **WHEN** with `prefers-reduced-motion: reduce` Rue adds a rail todo to the sprint
- **THEN** no running animation changes `transform`, `translate`, `scale` or a position property at any point, and the todo is in the sprint list
- **proof:** e2e ("Scenario: Reduced motion removes movement")

#### Scenario: Refused move returns the item to where it was
- **WHEN** on desktop Rue drags a board card from To do to Doing and the server refuses the status change
- **THEN** the card ends up back in the To do column
- **proof:** e2e

#### Scenario: Moves look like they travel
- **WHEN** Rue moves todos between rail and sprint, between board columns and between days, and drags a card
- **THEN** each todo visibly travels to its new place, the gap closes, the dragged card floats without tilt over a hairline drop slot
- **proof:** manual (motion quality is a visual judgement, made by Rue at Gate 2)

### Requirement: Navigation cross-fades
Route changes and sprint view switches SHALL cross-fade the content in 120–200 ms using the View
Transitions API where available; the top bar and the pill bar stay in place during the transition. Without View Transitions, or
under `prefers-reduced-motion: reduce`, navigation is instant. (S13, S24)

**Reason**: Scenario dropped: "Navigation keeps the bars still": it read the computed `view-transition-name` and the animation pseudo-elements, CSS and motion cut by S10. The cross-fade itself stays proven by the three scenarios below.

#### Scenario: Route changes and view switches use a view transition
- **WHEN** with motion allowed Rue clicks a top bar link and then switches the sprint view from "By aspect" to "Board"
- **THEN** `document.startViewTransition` was called once for each navigation
- **proof:** e2e

#### Scenario: Navigation without View Transitions is instant
- **WHEN** `document.startViewTransition` is unavailable and Rue clicks a top bar link
- **THEN** the target screen's heading is shown and no error is logged to the console
- **proof:** e2e

#### Scenario: Reduced motion navigates without a transition
- **WHEN** with `prefers-reduced-motion: reduce` Rue clicks a top bar link and switches the sprint view
- **THEN** `document.startViewTransition` was never called
- **proof:** e2e

### Requirement: Family press and overlay motion
Buttons, links, rows and pills SHALL give press feedback with the fingerprint press scale (also on iOS through a passive `touchstart` listener so `:active` fires); the current-tab pill SHALL glide between tabs; menus SHALL open in 160 ms and close in 120 ms from their trigger (opacity and scale from 0.97), bottom sheets slide up in 260 ms, centred cards rise and grow from 0.97 in 160 ms; a created row settles in, a removed row fades and the rest glide (FLIP); cards settle on a full page load only. All durations and curves come from the fingerprint motion tokens. Keyboard activation, status changes and ticking stay instant. Under `prefers-reduced-motion: reduce` only colour and opacity change. (S24)

**Reason**: Scenarios dropped: "Menus and sheets open softly" (wall-clock timing, its file deleted) and "A todo added on Today settles in and ticking stays instant" (animation count and duration), both cut by S10; open and Escape-close stay proven by the row-menu and editor tests, the add and the tick by the Today tests. Only the reduced-motion clause keeps a motion proof.

#### Scenario: Reduced motion opens overlays without movement
- **WHEN** with `prefers-reduced-motion: reduce` Rue opens a todo row's "More actions" menu and the todo editor
- **THEN** no running animation changes `transform`, `translate` or `scale`
- **proof:** e2e ("Scenario: Reduced motion removes movement")

#### Scenario: Press feedback feels native on the phone
- **WHEN** Rue taps the pill bar tabs, the "+", a row and a dialog button on her phone
- **THEN** each shows the press state on touch and the current pill glides
- **proof:** manual (`:active` timing and feel need real hardware)

