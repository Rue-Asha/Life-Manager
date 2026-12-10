## MODIFIED Requirements

### Requirement: Planned todos become events
Every todo with an explicit planned `day` SHALL be one Proton event in its aspect's calendar, whatever its sprint or
backlog state: with start and end time a timed event start–end, with a start only a 30-minute event (explicit duration,
not the calendar default), without a slot an all-day event on `day`. Times SHALL be Europe/Berlin wall times passed
with `--zone Europe/Berlin`. Title = todo title, description = notes, location = the class room for a class-linked
todo. A due date alone, and the due-date-derived display day of the sprint views, SHALL never produce a planned-todo event (`todo:<id>`); due dates are synced only as the per-aspect due bundles of "Due dates become one bundled all-day event per aspect and day". An item
whose `proton` call fails with any exit code other than 0, 2, 3 or 5 SHALL be marked failed with stderr's `Error:` line
while the pass goes on with the other items. (S2)

#### Scenario: Todo with a full slot becomes a timed event
- **WHEN** a todo is planned on 2026-10-20 from 18:00 to 19:30
- **THEN** the desired state holds `todo:<id>` in its aspect with date 2026-10-20, start 18:00, end 19:30, no duration and no recurrence
- **proof:** unit

#### Scenario: Start-only slot becomes a 30-minute event
- **WHEN** a todo is planned on 2026-10-20 from 18:00 without an end
- **THEN** its desired event has start 18:00, no end and a duration of 30 minutes
- **proof:** unit

#### Scenario: Todo without a slot becomes an all-day event
- **WHEN** a todo is planned on 2026-10-20 without a slot
- **THEN** its desired event is all-day on 2026-10-20 (no start, end or duration)
- **proof:** unit

#### Scenario: Event carries notes and the class room
- **WHEN** a Uni todo linked to a class with room "HS 1" and notes "Bring calculator" is planned
- **THEN** its desired event has the todo title, description "Bring calculator" and location "HS 1"; a todo without class has an empty location
- **proof:** unit

#### Scenario: Due date alone creates no planned-todo event
- **WHEN** a sprint todo has a due date inside the active week but no `day`
- **THEN** the desired state holds no `todo:<id>` item for it, only its due bundle, although the sprint views show it on its due day
- **proof:** unit

#### Scenario: Backlog and draft-sprint todos with a day get events
- **WHEN** a backlog todo is planned three weeks out and a todo in the planning draft carries a day
- **THEN** the desired state holds an event for each
- **proof:** unit

#### Scenario: Timed events are sent in Europe/Berlin
- **WHEN** the runner sends a timed create, a start-only create and an all-day create
- **THEN** the fake records `--zone Europe/Berlin` on each, start and end for the timed one, `--duration 30m` and no end for the start-only one, and `--all-day` for the all-day one
- **proof:** unit

#### Scenario: Failing item does not stop the pass
- **WHEN** a pass pushes two new items and the fake exits 1 with `Error: ambiguous local time` for the first (a start at 02:30 on 2026-10-25)
- **THEN** the second item's event is created and stored, and the first item's row holds no event ref and the error `Error: ambiguous local time`
- **proof:** unit

#### Scenario: Planning a todo creates its event
- **WHEN** with an empty sync state a todo is planned through `setDay` on a future day from 18:00 to 19:30 and a pass runs
- **THEN** the fake has recorded one calendar create named after the todo's aspect and one event create in that calendar with the todo's title, date and slot, and `proton_items` stores the returned ref
- **proof:** unit

#### Scenario: A planned todo reaches the CLI with its title, date and times
- **WHEN** a todo "Dentist" is planned through `setDay` on a future day from 18:00 to 19:30 and a pass runs through the runner with the fake executable
- **THEN** the fake records the event create with `--title Dentist`, `--start <day>T18:00`, `--end <day>T19:30` and `--zone Europe/Berlin`, and the event "Dentist" sits in the calendar named after the todo's aspect
- **proof:** unit

### Requirement: Proton sync page
The app SHALL have a page "Proton sync" at `/sync` showing the state (Off, Up to date, Syncing…, Re-login needed,
Error), the last successful sync time (stored in `settings`, so it survives a restart — Gate 1 addition b), the pending call count, the failed items with their error and the last error,
with the buttons "Sync now" and "Resync all" ("Resync all" forgets every stored hash and re-pushes every item, creating
events that no longer exist). It SHALL state that renaming or recolouring an aspect doesn't change its Proton calendar.
With sync off it SHALL explain `PROTON_CLI` and show no buttons; in state "Re-login needed" it SHALL show
`proton account login --profile <profile>` to run on the server. The page SHALL work at 375 px. (S12)

**Reason**: Scenario dropped: "Sync page fits a phone": overflow and three full-page screenshots, layout only (S10). The 375 px clause is still checked in "Many failed items wrap" (page width and a past-the-edge scan for the failed items and the re-login state); the Off state is covered by the layout smoke.

#### Scenario: Sync page shows state, last sync and pending count
- **WHEN** sync is on with the fake, two todos are planned and no pass has run, Rue opens `/sync`, then a pass runs and she reloads
- **THEN** first the page shows "Never" as last sync and 2 pending changes (calendar creates are not counted), then "Up to date", a last sync time and 0 pending, and the rename/recolour note
- **proof:** e2e

#### Scenario: Sync page lists failed items with their error
- **WHEN** the fake exits 1 with `Error: ambiguous local time` for one todo's create and a pass runs
- **THEN** `/sync` lists that todo's title with `Error: ambiguous local time` in the failed items, and the state stays "Up to date"
- **proof:** e2e

#### Scenario: Re-login needed shows the login command and recovers after Sync now
- **WHEN** sync is on with profile "default", the fake exits 2 on every call (as for a session never logged in), a todo is planned and a pass runs, then the failure is removed and Rue presses "Sync now"
- **THEN** `/sync` first shows "Re-login needed" and `proton account login --profile default`, and after "Sync now" it shows "Up to date" and the todo's event exists in the fake
- **proof:** e2e

#### Scenario: Resync all re-pushes every item and recreates missing events
- **WHEN** three items are synced, one event is removed from the fake by hand, and Rue presses "Resync all"
- **THEN** the fake records an update for each of the three stored refs, the update of the removed one exits 3 and a create follows, and afterwards three events exist
- **proof:** e2e

#### Scenario: Sync off page names PROTON_CLI and shows no buttons
- **WHEN** the app runs without `PROTON_CLI`, Rue plans a todo through a form post and opens `/sync`
- **THEN** the page says sync is off and names `PROTON_CLI`, shows neither "Sync now" nor "Resync all", and the fake's call log is empty
- **proof:** e2e

### Requirement: Sync through the app
The running app SHALL turn Rue's actions in its pages into the matching `proton` calls: planning, editing, ticking done,
unplanning and deleting a todo, editing a rule, starting a sprint and setting an exam. (Done criteria)

#### Scenario: Planning a todo in the app creates its event
- **WHEN** with the fake on, Rue plans a backlog todo in the todo editor for a future day from 18:00 to 19:30 and a pass runs
- **THEN** the fake holds one event with the title, that date, 18:00 and 19:30 in a calendar named after the aspect (the calls behind it are proven at the unit tier by "Planning a todo creates its event" and "A planned todo reaches the CLI with its title, date and times")
- **proof:** e2e

#### Scenario: Editing, ticking done and unplanning a todo follow in Proton
- **WHEN** a synced todo is renamed in the editor (pass), ticked done (pass), then its planned date is cleared (pass)
- **THEN** the fake's event is renamed to the new title in place, then titled "✓ <new title>", then gone (the calls behind it are proven by "Editing a planned todo updates its event", "Ticking a todo done and reopening it" and "Clearing the day deletes the event")
- **proof:** e2e

#### Scenario: Deleting a todo in the app deletes its event
- **WHEN** a synced todo is deleted from its editor and a pass runs
- **THEN** the fake holds no event for it (the delete call is proven by "Deleting a todo or its class deletes the events" and "Deletes are confirmed with --yes")
- **proof:** e2e

#### Scenario: Editing a rule in the app updates its series
- **WHEN** a synced rule's slot is changed on `/recurring` and a pass runs
- **THEN** the fake's series event carries the new times and its weekly recurrence (the call is proven by "Editing a rule updates its series")
- **proof:** e2e

#### Scenario: Starting a sprint in the app moves the series
- **WHEN** a rule's series is synced, Rue starts the sprint on the plan page and a pass runs
- **THEN** the fake's series event starts on the later date and the fake holds one more event per instance the sprint shows on a day (the calls are proven by "Starting a sprint moves the series and adds the week's instances")
- **proof:** e2e

#### Scenario: Setting an exam in the app creates its event
- **WHEN** Rue sets an exam date and time on a class's page and a pass runs
- **THEN** the fake holds one event titled "Exam · <class name>" in the Uni aspect's calendar with a 2-hour duration (the calls are proven by "Setting an exam creates its event")
- **proof:** e2e

### Requirement: Sync page on the fingerprint
`/sync` SHALL render on the fingerprint in all five states (Off, Up to date, Syncing…, Re-login needed, Error) with "Last sync" ("Never" before the first pass), pending changes, the last error, the failed items under the next step "Edit an item to try it again, or press Sync now.", "Sync now" and "Resync all". While Syncing the buttons SHALL be disabled and the page polls; in Re-login needed the CLI command `proton account login --profile <profile>` SHALL be shown in a copyable block; Off shows only its notice. Outside Off the note "How sync works" sits in a side panel: a right column from 1280 px and a card stacked below the state under 1280 px (gate 4 pick a). (S22)

#### Scenario: Sync page renders every state
- **WHEN** `/sync` is opened in Off, Up to date, Syncing, Re-login needed and Error (fake proton CLI)
- **THEN** Off shows only the notice naming `PROTON_CLI`, Up to date shows the state rows and both buttons, Syncing shows both buttons disabled, Re-login needed shows the login command, and Error shows the last error
- **proof:** e2e

#### Scenario: Re-login command can be copied
- **WHEN** the state is Re-login needed and Rue activates the copy control next to the command
- **THEN** the copy control writes `proton account login --profile default` to the clipboard and its label reads "Copied"
- **proof:** component

#### Scenario: Never synced and no failed items
- **WHEN** no pass has run and no item failed
- **THEN** "Last sync" reads "Never" and no "Failed items" region exists
- **proof:** e2e

#### Scenario: Many failed items wrap
- **WHEN** 20 items failed with 300-character errors and the page is opened at 375 px
- **THEN** every failed item is listed with its error and the state reads "20 items failed"
- **proof:** e2e
