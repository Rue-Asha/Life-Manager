## MODIFIED Requirements

### Requirement: First-run onboarding
When no aspects exist, the app SHALL show onboarding offering the presets Health, Uni, Job, Home,
Finance and Social (each with colour and icon) to toggle on, plus "add custom". A preset whose name already
exists as an aspect (case-insensitive) SHALL be reported as existing by the `/welcome` load and MUST NOT be
selectable; the create action SHALL skip a submitted preset that exists instead of failing with `duplicate`.
Todos MUST NOT be creatable until at least one aspect exists. (S3)

#### Scenario: First run shows onboarding
- **WHEN** Rue opens any page and no aspects exist
- **THEN** the onboarding screen is shown with the six presets, each with its icon, and an "add custom" control
- **proof:** e2e

#### Scenario: Onboarding creates the chosen aspects
- **WHEN** Rue toggles on Health and Uni, adds a custom aspect "Music", and continues
- **THEN** exactly those three aspects exist and Rue is sent to the backlog
- **proof:** e2e

#### Scenario: Todo without an existing aspect is rejected
- **WHEN** a todo is created while no aspects exist
- **THEN** creation fails with error `no-aspect` and no todo is stored
- **proof:** unit

#### Scenario: Deleting the last aspect returns to first run
- **WHEN** Rue deletes the only aspect, which has no todos or rules
- **THEN** the next page shown is the onboarding screen
- **proof:** e2e

#### Scenario: Existing presets are reported as existing
- **WHEN** the aspects "Health" and "uni" exist and the `/welcome` load runs
- **THEN** it reports the presets Health and Uni as existing and the other four as not existing
- **proof:** unit

#### Scenario: Submitting an existing preset creates nothing and does not fail
- **WHEN** "Health" exists and the create action receives the preset Health together with the preset Job
- **THEN** only "Job" is created, no `duplicate` error is returned, and Rue is sent to the backlog
- **proof:** unit

#### Scenario: Only existing presets selected is not a duplicate error
- **WHEN** "Health" exists and the create action receives only the preset Health and no custom aspect
- **THEN** it fails with error `required` on field `preset` and nothing is created
- **proof:** unit

#### Scenario: A custom name equal to an existing aspect is still a duplicate
- **WHEN** "Health" exists and the create action receives a custom aspect named "health"
- **THEN** it fails with error `duplicate` on field `name` and nothing is created
- **proof:** unit

### Requirement: Reorder aspects
Rue SHALL be able to set the order of aspects by hand. The server SHALL expose `reorderAspects(db, ids)` and a
`?/reorder` form action on `/aspects` that take the full list of aspect ids in the wanted order and rewrite
`position` to 0..n-1 in one transaction. The list MUST contain every existing aspect id exactly once, otherwise the
operation fails with error `invalid` on field `order` and changes nothing (for example after another tab added or
deleted an aspect). `listAspects` orders by `position`, then `id`, so every list of aspects (navigation, pickers,
aspect page lists, Aspects page) follows the new order. New aspects take the position after the last one; deleting an
aspect keeps the order of the others. The reorder interaction itself (with a non-drag path) is part of the UI redesign.

#### Scenario: Reordering persists
- **WHEN** aspects A, B, C exist in that order and `reorderAspects` receives [C, A, B]
- **THEN** `listAspects` returns C, A, B and the positions are 0, 1, 2
- **proof:** unit

#### Scenario: A list that is not the full set is rejected
- **WHEN** `reorderAspects` receives a list that misses an aspect, repeats an id, or contains an unknown id
- **THEN** it fails with error `invalid` on field `order` and the order is unchanged
- **proof:** unit

#### Scenario: New aspects go last after a reorder
- **WHEN** aspects were reordered to C, A, B and a new aspect D is created
- **THEN** `listAspects` returns C, A, B, D
- **proof:** unit

#### Scenario: Deleting an aspect keeps the others' order
- **WHEN** aspects are ordered C, A, B and A is deleted
- **THEN** `listAspects` returns C, B
- **proof:** unit

#### Scenario: The reorder action rewrites the order
- **WHEN** a POST to `/aspects?/reorder` carries the full list of ids in a new order
- **THEN** the next load of `/aspects` and the layout navigation data list the aspects in that order
- **proof:** unit

#### Scenario: Pickers, backlog groups and the rule form follow the manual order
- **WHEN** aspects Health, Uni, Job exist with a backlog todo each, Rue moves Job up with "Move up" on the Aspects page (the order is now Health, Job, Uni), and then opens the backlog, the todo editor's aspect picker and the recurring rule form
- **THEN** the backlog aspect groups, the todo editor's aspect options and the rule form's aspect options are each listed Health, Job, Uni
- **proof:** e2e ("Scenario: Move up and Move down reorder the aspects")

### Requirement: Aspect list at every width
The Aspects page SHALL show the aspects as one list at every width, as signed at gate 5: each row holds the drag handle (fine pointer from 1280 px), the aspect's icon tile in its colour, its name and its todo count ("No todos", "1 todo", "<n> todos"), a second line "<n> in backlog · <done> / <total> this sprint" (or "Not in this sprint") at every width, as the signed hi-fi draws it, and a "···" button "Actions for <name>" whose menu holds "Move up", "Move down", "Edit" and "Delete". A small key-facts card above the list holds the real counts (aspects, todos, in this sprint). A single aspect is one row. (S11, S16)

**Reason**: Scenario dropped: "Single aspect is one row": it read bounding boxes only (the left edge and 90 % width of the list), geometry cut by S10; the list itself stays proven by the scenarios below.

#### Scenario: Aspects page is one list with counts from 768
- **WHEN** three aspects exist during a running sprint and Rue opens `/aspects` at 1280 px
- **THEN** the aspects are rows of one list, each showing its icon tile, name, todo count and "<n> in backlog · <done> / <total> this sprint"
- **proof:** e2e

#### Scenario: Aspects page stays a list on phone
- **WHEN** Rue opens `/aspects` at 375 px
- **THEN** aspects are shown as a single-column list, one row per aspect, each with its name, its todo count and its backlog and sprint line
- **proof:** e2e

#### Scenario: Row menu holds the moves, edit and delete
- **WHEN** Rue opens an aspect's "Actions for <name>" menu at 1280 px
- **THEN** it offers Move up, Move down, Edit and Delete, and Edit opens the aspect form for that aspect
- **proof:** e2e

### Requirement: Aspects screen on the fingerprint
`/aspects` SHALL render on the fingerprint with the aspect list (colour, icon, name; laid out as in "Aspect list at every width"), add and edit (8 colours, 24 icons), and reorder (gate 5, Q1): by the drag handle on fine-pointer devices and by "Move up" / "Move down" in each row's actions menu ("Actions for <name>") on every device and with the keyboard (no visible Move buttons on the row; the moved row glides to its place and focus returns to its menu button), each posting the full order to `?/reorder`. The first aspect SHALL have no enabled "Move up" and the last no enabled "Move down". Delete SHALL keep its confirmation: an aspect with todos or rules asks for a move-to target (a labelled select "Move them to", placeholder "Choose an aspect", nothing preselected) and confirms with "Move <n> and delete"; an aspect with none confirms with "Delete aspect" and no target; deleting the last empty aspect redirects to `/welcome`. (S16)

#### Scenario: Move up and Move down reorder the aspects
- **WHEN** aspects Health, Uni, Job exist and Rue picks "Move up" in Job's actions menu, using only the keyboard
- **THEN** the list reads Health, Job, Uni, focus returns to Job's actions menu button, and after reload the order is Health, Job, Uni
- **proof:** e2e

#### Scenario: Ends of the list disable the moves
- **WHEN** `/aspects` is opened with three aspects
- **THEN** in the actions menus the first aspect's "Move up" and the last aspect's "Move down" are disabled
- **proof:** e2e

#### Scenario: Reorder by drag on desktop
- **WHEN** at 1280 px with a fine pointer Rue drags Job above Health
- **THEN** after reload the order starts with Job
- **proof:** e2e

#### Scenario: Delete with a move target
- **WHEN** Uni has 3 todos and Rue deletes it, picking Job as the target
- **THEN** the dialog confirms with "Move 3 and delete", and afterwards the three todos belong to Job
- **proof:** e2e; component ("Scenario: Delete with a move target (the dialog)")

#### Scenario: Delete an empty aspect needs no target
- **WHEN** an aspect without todos or rules is deleted
- **THEN** the dialog shows no target choice and confirms with "Delete aspect"
- **proof:** e2e; component ("Scenario: Delete an empty aspect needs no target (the dialog)")

#### Scenario: Deleting the last empty aspect goes to welcome
- **WHEN** the only aspect has no todos or rules and Rue deletes it
- **THEN** the browser ends on `/welcome`
- **proof:** e2e

### Requirement: Aspect page on the fingerprint
`/aspects/[id]` SHALL render on the fingerprint with the aspect's sprint todos and backlog todos, the global quick add pre-filled with this aspect, and its secondary details (colour, counts) in a "Details" card: hidden on phones, stacked above the lists from 768 px, a right column from 1280 px (gate 4 pick c). An aspect with no todos SHALL read the heading "Nothing in <name> yet" and "Add a todo to start."; an unknown id SHALL show the fingerprint 404 page "Aspect not found" with a link to Aspects. (S17)

#### Scenario: Aspect page lists its todos and pre-fills the quick add
- **WHEN** Health has one sprint todo and one backlog todo and Rue opens its page and then "New todo"
- **THEN** both todos are listed in their sections and the quick add's aspect is Health
- **proof:** e2e

#### Scenario: Empty aspect page
- **WHEN** an aspect named Garden has no todos and its page is opened
- **THEN** it reads "Nothing in Garden yet" and "Add a todo to start."
- **proof:** e2e ("Scenario: Aspect without todos shows an empty state with quick add")

#### Scenario: Unknown aspect shows Aspect not found
- **WHEN** `/aspects/99999` is opened
- **THEN** the status is 404 and the page reads "Aspect not found" with a link "Aspects"
- **proof:** e2e

#### Scenario: Aspect page rail shows the aspect's details
- **WHEN** Rue opens an aspect page at 1280 px for an aspect named by the colour Sage with two sprint todos, one of them done, and one backlog todo
- **THEN** the side panel (complementary region) shows the colour name "Sage", the progress "1 / 2" and "1 in backlog"
- **proof:** e2e
