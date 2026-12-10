## MODIFIED Requirements

### Requirement: Sprint todo status
Sprint todos SHALL have status To do, Doing or Done, changeable from every sprint view; a checkbox
toggles Done. Completed todos stay visible until the sprint closes. (S13)

#### Scenario: Change status from every sprint view
- **WHEN** Rue sets a todo to Doing in the by-aspect view, to Done in the board view, and back to To do in the week view
- **THEN** each change is shown in all three views after reload
- **proof:** e2e

#### Scenario: Checkbox toggles done
- **WHEN** Rue ticks the checkbox of a To do or Doing sprint todo
- **THEN** its status is Done and the row stays visible
- **proof:** e2e

#### Scenario: Unchecking done returns to To do
- **WHEN** a Done todo is toggled via its checkbox
- **THEN** its status is To do and its completion time is cleared
- **proof:** unit

### Requirement: Board view
The board view SHALL show columns To do / Doing / Done (the Doing column on a light accent ground, gate 5 Q6); todos move between columns by drag on desktop
and by the card's "More actions" menu (its Status group) on touch and with the keyboard. From 768 px the three columns sit side by side; below 768 px one column is shown at a time, picked in a "Column" switch that shows each column's count. A card is compact: a top line with its aspect as a colour dot and name, its priority and the "More actions" button, then the title, then its facts one per line, each with its icon as signed: the due date ("Due Fri 16", flagged when overdue), its planned day with the slot when it has a day (calendar icon, "Thu 15 · 18:00–19:30", the slot as the planned label), and "Recurring" (recurring icon); the priority (P1–P3) stays on done cards too; badges, checklist and notes show when the card is opened. It shows no status chip and no status control (gate 5, Q6: the column is the status; the card's "More actions" menu holds Status, Day and "Move to backlog" / "Remove from sprint") and no tag below the card. (S15, cohesive-look, calendar-planning S4, S10)

**Reason**: Scenario dropped: "Board card shows the whole planned label at 1440 with the rail": the facts line wrapping and no meta item wider than its box are geometry cut by S10; the label text is proven by "Board card shows the planned date and slot".

#### Scenario: Move a todo between board columns by drag
- **WHEN** on desktop Rue drags a card from To do to Doing
- **THEN** the card is in the Doing column and its status is Doing after reload
- **proof:** e2e

#### Scenario: Move a todo between board columns with the status menu on touch
- **WHEN** on a touch phone viewport Rue opens a card's "More actions" menu and picks Done under Status
- **THEN** the card is in the Done column (shown after picking Done in the "Column" switch)
- **proof:** e2e

#### Scenario: Empty board column shows a placeholder
- **WHEN** no sprint todo has status Doing
- **THEN** the Doing column shows a placeholder
- **proof:** e2e

#### Scenario: Board card shows the aspect in its meta line
- **WHEN** Rue opens the board view with a Doing todo of the aspect Uni
- **THEN** its card in the Doing column shows a dot and "Uni" in its top line, no visible "Doing" text inside the card and no "Status:" control
- **proof:** e2e

#### Scenario: Board card shows the planned date and slot
- **WHEN** Rue opens the board view with a To do todo on Thursday 2026-10-15 with 18:00–19:30 and due 2026-10-16
- **THEN** its card's facts show "Due Fri 16" and "Thu 15 · 18:00–19:30" with the planned label reading "18:00–19:30"
- **proof:** e2e

#### Scenario: Phone Board shows one column at a time
- **WHEN** at 375 px Rue opens the board view with todos in To do and Doing and picks Doing in the "Column" switch
- **THEN** first only the To do column is shown, the switch shows each column's count, and after the pick only the Doing column is shown
- **proof:** e2e

### Requirement: Week-by-day view
The week view SHALL show columns Monday–Sunday plus "Unscheduled" (from 768 px the Unscheduled list sits in the content
below the day columns, never in the rail); todos are assigned or moved to a day by drag on desktop and by the day picker on
touch and with the keyboard, which is the Day group of a todo's menu (a chip's "Status and day" menu from 768 px, a row's "More actions" menu on the phone); today is highlighted; on a phone one day is shown at a time. The day picker and the day columns offer only days
of the active sprint and keep a todo's slot when it changes day; a date outside the week reaching the `setDay` action
follows the planned-date rules (sprint-lifecycle "Mid-sprint changes"): a future date moves the todo to the backlog with
that date, a past one is refused with `day-in-past`. Done todos stay on their day, marked done. (S16, S10, calendar-planning S2)

**Reason**: Scenario dropped: "Today is highlighted in the week view": the computed background colour is CSS (S10); the mark is proven by "Today's column is marked".

#### Scenario: Assign a todo to a day by drag
- **WHEN** on desktop Rue drags an unscheduled todo onto Tuesday
- **THEN** it is in the Tuesday column after reload
- **proof:** e2e

#### Scenario: Dated sprint todo without a day sits on its due day
- **WHEN** a sprint todo has no day and a due date within the sprint's week
- **THEN** it is listed on its due day; a todo with a day stays on that day, and one due outside the week stays Unscheduled
- **proof:** unit — `Regression: dated sprint todos are missing from their day in the week view`

#### Scenario: Assign a todo to a day with the day picker on touch
- **WHEN** on a touch phone viewport Rue picks Friday in the Day group of a todo's "More actions" menu
- **THEN** the todo is assigned to Friday
- **proof:** e2e

#### Scenario: Day picker offers only days of the active sprint
- **WHEN** Rue opens a todo's day picker, then a day after the sprint and a day before today outside the sprint are submitted to `setDay` for two of its todos
- **THEN** the picker lists exactly the seven sprint days plus "Unscheduled"; the todo given the later day is no longer in the week view and is listed on the Backlog, and the past day is refused with `day-in-past` and leaves its todo unscheduled
- **proof:** e2e

#### Scenario: Moving a todo to another day keeps its slot
- **WHEN** a sprint todo on Tuesday with 18:00–19:30 is moved to Friday through `setDay` without times, and then set to Unscheduled
- **THEN** on Friday it still has 18:00–19:30, and once unscheduled it has no slot
- **proof:** unit

#### Scenario: Phone shows one day at a time
- **WHEN** the week view is opened at 375 px width
- **THEN** one day is shown (today by default) with controls to switch to the other days and Unscheduled
- **proof:** e2e

#### Scenario: Done todos stay on their day
- **WHEN** a todo assigned to Monday is marked done
- **THEN** it stays in the Monday column, marked done
- **proof:** e2e

### Requirement: Backlog rail on the Sprint tab
While a sprint is running, including its Sunday, the Sprint tab SHALL show a backlog rail next to the
sprint: backlog todos grouped by aspect, in the same aspect order and colours as the "By aspect" view,
with a title filter. Collapsed aspect groups SHALL be remembered per viewer in `localStorage` when it is
available. With phase `none` or `planning` the Sprint tab keeps its prompt to Plan and shows no rail;
with phase `review-required` the rail is hidden and only the review prompt is shown. (S1)

#### Scenario: Sprint tab shows the backlog rail grouped by aspect
- **WHEN** a sprint is running, the backlog holds todos in two aspects and Rue opens `/sprint` at 1280 px
- **THEN** a backlog rail is shown next to the sprint, with one group per aspect in the same order as the "By aspect" view, each listing that aspect's backlog todos
- **proof:** e2e

#### Scenario: Rail is shown on the sprint's Sunday
- **WHEN** it is the running sprint's Sunday and Rue opens `/sprint`
- **THEN** the review prompt is above the sprint and the backlog rail is shown
- **proof:** e2e

#### Scenario: Rail title filter narrows the list
- **WHEN** Rue types part of one backlog todo's title into the rail filter
- **THEN** only backlog todos whose title contains the text (case-insensitive) are listed, and clearing the filter lists all again
- **proof:** e2e

#### Scenario: Rail filter without a match
- **WHEN** the rail filter text matches no backlog todo
- **THEN** the rail shows "No backlog todo matches"
- **proof:** e2e

#### Scenario: Empty backlog shows the rail's empty state
- **WHEN** a sprint is running and the backlog is empty
- **THEN** the rail shows an empty state with a link to the Backlog page
- **proof:** e2e

#### Scenario: Collapsed rail groups are remembered
- **WHEN** Rue collapses an aspect group in the rail and reloads `/sprint`
- **THEN** that group is still collapsed and the others are expanded
- **proof:** e2e

#### Scenario: No rail without a running sprint
- **WHEN** the phase is `none` or `planning` and Rue opens `/sprint`
- **THEN** the prompt to Plan is shown and no backlog rail exists
- **proof:** e2e

#### Scenario: No rail while the review is required
- **WHEN** the phase is `review-required` and Rue opens `/sprint`
- **THEN** only the review prompt is shown and no backlog rail exists
- **proof:** e2e

### Requirement: Wide board and week
At ≥1280 px the board's three columns SHALL share the board's width evenly. The Week view SHALL keep the backlog rail as signed at gate 5 (Q5): on every page load the rail starts folded into a slim "Backlog" tab (a button with the backlog count, `aria-expanded="false"`, controlling the rail) and the seven day columns, Monday–Sunday, fill the width in one row (each at least 120 px) without sideways scrolling; pressing the tab docks the rail beside the week (its head holds "Hide backlog", `aria-expanded="true"`, which folds it again and returns focus to the tab) and the day columns wrap into rows of at least 11rem each (from 1536 px they stay in one row). The fold state is kept while switching views on the page. By aspect and Board always show the docked rail and no fold control. From 768 px the Unscheduled list sits in the content below the day columns, never in the rail. Drops from the docked rail onto a day work in both widths of the week. A day with many todos grows its column and the page scrolls vertically, never sideways. Between 768 and 1279 px no rail is docked ("Manage" opens the backlog sheet) and the week's day columns wrap with Unscheduled below them. (S10)

**Reason**: Scenarios dropped: "Board columns share the width at 1280", "Busy day grows inside the week without sideways scroll" (equal widths, shared top edge, scroll and box measurements: geometry, S10). "Week shows the whole week in one row at 1280", "Unfolded backlog wraps the week days" and "Week wraps between 1024 and 1279" were renamed to the scenarios below and lost their day-box and width checks; the column widths and wrapping are no longer asserted (accepted gap, listed in the coverage report), sideways scroll is in the layout smoke.

#### Scenario: Week starts with the backlog folded at 1280
- **WHEN** Rue opens the week view at 1280 px
- **THEN** no rail is docked, the "Backlog" tab with the backlog count is shown with `aria-expanded="false"`, the seven day columns are listed, and the Unscheduled list sits in the content, never in the rail
- **AND** pressing the "Backlog" tab docks the rail with the backlog list and a "Hide backlog" button with `aria-expanded="true"`
- **proof:** e2e

#### Scenario: Switching Week and Board folds and docks the rail
- **WHEN** after a page load at 1280 px Rue switches the sprint view from Board to Week and back to Board
- **THEN** in Board the rail is docked with no fold control, in Week it is folded to the "Backlog" tab, and back in Board it is docked again
- **proof:** e2e

#### Scenario: Backlog tab docks the rail and Hide backlog folds it again
- **WHEN** at 1280 px in Week Rue presses the "Backlog" tab, then "Hide backlog"
- **THEN** the rail is docked with "Hide backlog" focused; after "Hide backlog" the rail is folded and focus is on the "Backlog" tab
- **proof:** e2e

#### Scenario: Week below 1280 offers Manage instead of a docked rail
- **WHEN** Rue opens the week view at 1100 px
- **THEN** no rail is docked, "Manage" is shown, and the Unscheduled list is in the content with its todo
- **proof:** e2e

### Requirement: Compact week cards
From 768 px each todo in the week's day columns SHALL be a compact chip as signed at gate 5: its status glyph (accessible name "Status: <label>", opening the "Status and day" menu), its slot's start time as a small line over the title when it has a slot (e.g. "18:00", tabular, never the date; the full slot shows in the editor, on the board card and in the phone row), the title wrapping to at most three lines (full title as the accessible name and tooltip), and from 1440 px the aspect colour dot; its other metadata (status text, badges, dates) is reachable by opening the todo, and moving it to another day is by drag or by its "Status and day" menu. A chip is at least one touch target tall. On a phone, where one day is shown at a time, the day's todos keep the normal row with its status glyph and "More actions" (Day), plus the full slot in its meta line. The day column's add control is a small "+" button labelled "Add a todo to <day>". Today's day column carries `aria-current="date"` and is marked as the current day without relying on colour alone (inverse ground plus the word "Today" under its date). (cohesive-look, calendar-planning S4, S10)

**Reason**: Scenario reworded: "Week chips stay compact at 1440" became "Week chips carry the full title and no class name"; the three-line height is a line-height measurement, geometry cut by S10.

#### Scenario: Week chips carry the full title and no class name
- **WHEN** Rue opens the week view at 1440 px with a todo whose class name is "Operating Systems" on Thursday and a todo with a 200-character title on Friday
- **THEN** the long title's chip has the full title as its accessible name, and no chip contains the class name text
- **proof:** e2e

#### Scenario: Week cards show only the slot
- **WHEN** Rue opens the week view at 1440 px and at 375 px (on Thursday) with a todo on Thursday 18:00–19:30 and one on Thursday without a slot
- **THEN** at 1440 px the first chip shows "18:00" with no end time and no date text, at 375 px the first row shows "18:00–19:30" and no date text in its planned label, and the second todo has no planned label at either width
- **proof:** e2e

#### Scenario: Today's column is marked
- **WHEN** Rue opens the week view at 1280 px on Wednesday of the sprint
- **THEN** Wednesday's day column carries `aria-current="date"` and shows "Today", and no other column does
- **proof:** e2e

### Requirement: Sprint on the fingerprint
`/sprint` SHALL render By aspect (the default at every width), Board and Week through `?view=` on the fingerprint, with the view switch marking the current view (`aria-current` or `aria-pressed`). In the phases none and planning it SHALL show the plan prompt, in review-required only the review prompt. Empty groups and empty days SHALL show their empty copy, a day with many todos SHALL stay inside its column, and long titles SHALL wrap or clamp with the full title as the accessible name. (S10)

#### Scenario: By aspect is the default view at every width
- **WHEN** `/sprint` without `?view=` is opened at 375 px and at 1280 px during a running sprint
- **THEN** the By aspect view is shown and marked current in the view switch at both widths
- **proof:** e2e

#### Scenario: All three views are available on the phone
- **WHEN** at 375 px Rue switches to Board and then to Week
- **THEN** the URL carries `?view=board` and then `?view=week`, and each view lists the sprint's todos
- **proof:** e2e

#### Scenario: Phase prompts replace the sprint
- **WHEN** `/sprint` is opened in the phases none, planning and review-required
- **THEN** none shows "Plan your week", planning shows "Continue planning", review-required shows only "Review the sprint", and no view switch is shown in any of them
- **proof:** component

#### Scenario: Empty days and many todos per day stay in the layout
- **WHEN** the Week view at 1280 px has 15 todos with long titles on Thursday and nothing on Monday
- **THEN** Monday shows its empty-day affordance, Thursday's column holds all 15, and each card's accessible name holds its full title
- **proof:** e2e
