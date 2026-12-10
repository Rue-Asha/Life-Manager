## MODIFIED Requirements

### Requirement: Uni overview
`/uni` SHALL show, in this order, the page header with the grade line as its key-facts card (Average, ECTS earned), then in the main column the active semesters as cards (newest first, each listing its classes as rows in creation order), the "This week" sprint-todo list and a collapsed group "Archived (n)" in which each archived semester is itself collapsed. The notes and the Uni aspect line (with "Change") sit in a side panel "Notes and Uni aspect": a right column from 1280 px and a card stacked below the main column under 1280 px (gate 4 pick a). With
no semesters an empty state offers "New semester" and no "This week" list is shown; an active semester without classes shows an inline
empty state with "New class". There is no deadline list in the side panel or on the page. Class rows are one per line at every width, and a semester card fills the main column. (S3, uni-hub-sprint-todos S1, S20)

**Reason**: Scenarios dropped: "Classes come before This week, notes sit in the side panel", "Classes are one row each" and "Semester card fills the main column at 1600": bounding-box order and widths at two widths, layout only (S10).

#### Scenario: Semesters are listed newest first with archived ones collapsed
- **WHEN** Rue opens `/uni` with two active semesters created on different days and one archived semester
- **THEN** the newer active semester's section comes first, and below them a collapsed "Archived (1)" group shows the archived semester only after expanding it, and that semester's classes only after expanding the semester too
- **proof:** e2e

#### Scenario: Due next and exams are gone from the hub
- **WHEN** Rue opens `/uni` at 1600 px and at 375 px with a dated open class todo, an exam in 4 days and a class in an active sprint
- **THEN** there is no "Due next" heading, and no text, heading, region or list mentioning a deadline on the page at either width, and the exam appears only as the countdown on its class row
- **proof:** e2e

#### Scenario: Side panel holds the notes and the aspect line
- **WHEN** Rue opens `/uni` at 1600 px with a class todo in the active sprint
- **THEN** the "Notes and Uni aspect" panel contains the notes and the Uni aspect line with the aspect name and the "Change" button, and neither the "This week" list nor any todo row is inside the panel
- **proof:** e2e

#### Scenario: No semesters shows an empty state
- **WHEN** Rue opens `/uni` with the Uni aspect set and no semesters
- **THEN** an empty state with a "New semester" action is shown, no semester section is rendered and no "This week" list is shown
- **proof:** e2e

#### Scenario: Semester without classes offers New class
- **WHEN** Rue opens `/uni` with one active semester that has no classes
- **THEN** the semester section shows an inline empty state with a "New class" action
- **proof:** e2e

#### Scenario: Without a Uni aspect the prompt replaces the hub
- **WHEN** Rue opens `/uni` with aspects but no Uni aspect set
- **THEN** only the Uni aspect prompt is shown, with no "This week" list and no semester section
- **proof:** e2e ("Scenario: First run prompts for the Uni aspect")

### Requirement: Class detail page
`/uni/classes/[id]` SHALL show a header with the breadcrumb "Uni › Class", the class icon and name and the "Class actions" menu, the open / planned / done counts as its key-facts card from 768 px, then in the main column at every width a "Details" card with the metadata (lecturer, room, ECTS,
links opening in a new tab, exam date/time, room and countdown, grade; missing rows are left out, the Grade row stays), the Markdown notes rendered and sanitized as on
projects (placeholder when empty) and the class todos (with the add form: title and type LEC / EXC / OTH) in Open (no sprint, not done), Planned (in a sprint, not
done) and Done (collapsed, newest completion first) with an empty state when there are none. The class's
recurring rules are listed by title with a link to `/recurring` in a side panel "Recurring": a right column from 1280 px and a card stacked below the main column under 1280 px (gate 4 pick a). An unknown id shows the 404 page. An archived
class shows the notice "<semester> is archived. This class is read-only." and no edit controls; its todo rows are read-only (no editor, done or status control, day picker, "Mark revised today" or
sprint actions). (S9, S21)

**Reason**: Scenario dropped: "Class rules sit beside the main column from 1280": bounding boxes of the Recurring panel at two widths (S10); "no Details disclosure" moved into "Class details sit in the Details card at every width".

#### Scenario: Class details sit in the Details card at every width
- **WHEN** a class with lecturer, room, ECTS, a link, exam and grade is opened at 1280 px and at 375 px
- **THEN** at both widths those values are shown inside the "Details" card of the main column, the link has `target="_blank"`, no "Details" disclosure button exists, and at 375 px the page does not scroll horizontally
- **proof:** e2e

#### Scenario: Class notes are edited as Markdown and shown rendered
- **WHEN** Rue opens the class notes editor, enters `## Exam topics` and `- **Fourier**`, and saves
- **THEN** the notes show an `h2` "Exam topics" and a list item with bold "Fourier", and after reload the editor holds the raw Markdown
- **proof:** e2e

#### Scenario: Class without notes or todos shows placeholders
- **WHEN** Rue opens a class with no notes and no todos
- **THEN** a notes placeholder and a todos empty state are shown
- **proof:** e2e

#### Scenario: Class todos are grouped Open, Planned, Done
- **WHEN** a class has a backlog todo, a todo in the active sprint, a todo in a planning sprint and two done todos completed on different days
- **THEN** its todos come back as Open with the backlog todo, Planned with both sprint todos, and Done with the later completion first
- **proof:** unit

#### Scenario: Class Done group starts collapsed
- **WHEN** Rue opens a class with open, planned and done todos
- **THEN** Open and Planned rows are visible, Done shows its count and its rows appear only after expanding it
- **proof:** e2e

#### Scenario: Class rules are listed with a link to Recurring
- **WHEN** Rue opens a class with a linked rule "Lecture review"
- **THEN** the page lists "Lecture review" and a link to `/recurring`
- **proof:** e2e

#### Scenario: Unknown class id shows 404
- **WHEN** Rue opens `/uni/classes/999999`
- **THEN** the error page with status 404 is shown
- **proof:** e2e

#### Scenario: Archived class has no edit controls
- **WHEN** Rue opens a class of an archived semester
- **THEN** no edit, notes-edit, quick-add or "Mark revised today" control is shown, the open, planned and done todo rows have no checkbox, status, day or link control and their title opens no editor, and each row's only action is its trash button "Delete todo: <title>" (see the todos spec, "Archived class todo deletes from the row")
- **proof:** e2e

### Requirement: Todo type marks on the hub list
Each row of the sprint-todo list on `/uni` SHALL show its todo's type as signed at gate 5 (Q8): a type tag with the letters (LEC, EXC, OTH; the full word "Lecture", "Exercise", "Other" as its title), a glyph and a fill role, never a hue: LEC on the sunken surface with a lines glyph, EXC on the raised surface with a control ring and a pencil glyph, OTH with no fill, secondary ink and a dot glyph; a class todo without a type shows the OTH tag. Rows are not tinted, and no type colour tokens exist. Each tag's text SHALL keep a contrast ratio of at least 4.5:1 on its own ground. An overdue row keeps its overdue marking ("Overdue · <date>" in the danger colour). The class page's todo rows and the add form's type pick use the same tag. (uni-hub-sprint-todos S4, S20)

**Reason**: Scenario dropped: "Type tags keep AA contrast": hand-computed contrast of the tag letters against computed backgrounds (S10); axe `color-contrast` covers the core pages in the layout smoke.

#### Scenario: Rows show the type by letters, glyph and fill
- **WHEN** Rue opens `/uni` with open class todos in the active sprint of type LEC, EXC and OTH and one class todo without a type
- **THEN** the rows show the tags "LEC", "EXC" and "OTH", each with its full word as title and the three with three different glyphs, and the untyped todo shows the "OTH" tag
- **proof:** component

#### Scenario: Overdue rows keep their marking
- **WHEN** with the clock at 2026-10-05 Rue opens `/uni` with a LEC class todo in the active sprint due 2026-10-03
- **THEN** its row shows "Overdue · Sat 3 Oct" and its LEC tag, and a row without a due date shows no "Overdue"
- **proof:** e2e

#### Scenario: Class page rows use the same type tags
- **WHEN** Rue opens the class page of a class that has an open LEC todo and an open EXC todo
- **THEN** the two rows show the "LEC" and "EXC" tags
- **proof:** e2e

### Requirement: Uni screen on the fingerprint
`/uni` SHALL render on the fingerprint with the overall grade line, active semesters with their classes, "This week", the global notes, "New semester" and "New class", the collapsed archived semesters, and archiving a semester with its confirmation. With no semesters it SHALL read "Start with the semester you are in now"; a semester without classes "No classes yet" (empty-state headings, no trailing period); before the Uni aspect is chosen only the one-time Uni aspect prompt is shown; an archived semester is read-only. The notes and the Uni aspect line sit in the "Notes and Uni aspect" panel, a right column from 1280 px and a card stacked below the main column under 1280 px (gate 4 pick a); "New semester" in the page head is a secondary (glass) pill (gate 5, Q3); archiving a semester is not destructive and confirms on the filled primary (gate 4 pick). Layout as in "Uni overview", class rows as in "Class row", type tags as in "Todo type marks on the hub list". (S20)

#### Scenario: Uni overview shows semesters, This week and the grade line
- **WHEN** an active semester with two graded classes and an open class todo in the running sprint exists and `/uni` is opened
- **THEN** the grade line, the semester with both classes, "This week" with the todo and the global notes are shown
- **proof:** e2e

#### Scenario: No semesters and no classes copy
- **WHEN** the Uni aspect is set and no semester exists, then a semester without classes is created
- **THEN** first the page reads "Start with the semester you are in now" with "New semester", then the semester reads "No classes yet" with "New class"
- **proof:** e2e ("Scenario: No semesters shows an empty state", "Scenario: New semester appears among the active ones")

#### Scenario: Uni aspect prompt before the first use
- **WHEN** no Uni aspect is set and `/uni` is opened
- **THEN** only the prompt "Which aspect holds your uni todos?" with "Use <aspect> for classes" is shown
- **proof:** e2e ("Scenario: First run prompts for the Uni aspect")

#### Scenario: Archiving a semester asks and makes it read-only
- **WHEN** a semester with 2 open class todos is archived
- **THEN** the confirmation reads "Mark 2 done and archive", and afterwards the semester sits in the collapsed Archived group and shows "Read-only." with "Unarchive"
- **proof:** e2e ("Scenario: Archiving with open todos asks for confirmation")

#### Scenario: Uni kicker names the section, not the chosen aspect
- **WHEN** Rue opens `/uni` with a Uni aspect that has any name
- **THEN** the kicker above the heading reads "Life" then "Study"
- **proof:** e2e

### Requirement: Class page on the fingerprint
`/uni/classes/[id]` SHALL render on the fingerprint with details (lecturer, room, ECTS, links), exam, grade, notes, the class todos grouped Open / Planned / Done with their type (LEC / EXC / OTH as letters, glyph and fill, gate 5 Q8: LEC sunken with lines, EXC raised with a pencil, OTH no fill with a dot) and "revised" date ("Mark revised today" / "Revised today", gate 5 Q12), and the class's recurring rules in the "Recurring" panel (a right column from 1280 px, stacked below under 1280 px, gate 4 pick a). Layout as in "Class detail page". A class of an archived semester SHALL be read-only (no editor, no done, status or day controls); missing exam or grade fields are omitted or read as their contract placeholder; an unknown id SHALL show the fingerprint 404 page "Class not found" with a link to Uni. (S21)

#### Scenario: Class page shows details, todos by type and revised dates
- **WHEN** a class with lecturer, room, 5 ECTS, a link, an exam, grade 1.3, a LEC todo revised today and an EXC todo is opened
- **THEN** every detail is shown, each todo shows its type, and the LEC todo shows its revised date with "Clear revised date"
- **proof:** e2e ("Scenario: Class details sit in the Details card at every width", "Scenario: Revised today sets the date", "Scenario: Revised date can be cleared")

#### Scenario: Archived class is read-only
- **WHEN** a class of an archived semester is opened
- **THEN** it reads "<semester> is archived. This class is read-only." and its todos have no done, status or day controls and no editor
- **proof:** e2e ("Scenario: Archived class has no edit controls")

#### Scenario: Class without exam and grade
- **WHEN** a class without exam and grade is opened
- **THEN** no exam countdown is shown and the page has no horizontal scroll at 375 px
- **proof:** e2e

#### Scenario: Unknown class shows Class not found
- **WHEN** `/uni/classes/99999` is opened
- **THEN** the status is 404 and the page reads "Class not found" with a link "Uni"
- **proof:** e2e

#### Scenario: Open class todos have a More actions menu
- **WHEN** Rue opens a class page whose Open group holds a todo "Read chapter 3" and opens its "More actions: Read chapter 3" button
- **THEN** the row has no checkbox, and the menu offers "Plan a day"
- **proof:** e2e

### Requirement: Archive a semester
Archiving a semester whose classes have open todos (not done) SHALL show a dialog naming their count;
confirming sets them done with `completed_at` now and archives the semester, cancelling changes nothing.
Without open todos no dialog is shown. An archived semester and its classes are read-only: classes cannot be
added or edited, notes, metadata, todos and revised dates cannot be changed, and the semester cannot be
renamed; delete and unarchive stay possible, and deleting a single todo of an archived class stays allowed.
Every such write is refused on the server with error `archived`, including pulling, unpulling and starting a
sprint with such a todo in sprint planning. Done todos never appear in the backlog, its counts or the planning
suggestions, so archived backlog todos leave it. Unarchiving lifts read-only; the todos stay done. (S5)

#### Scenario: Archiving with open todos asks for confirmation
- **WHEN** Rue archives a semester whose classes have two open todos and one done todo, and confirms the dialog
- **THEN** the dialog named 2 open todos, the semester appears collapsed under "Archived (1)", and all three todos are done
- **proof:** e2e

#### Scenario: Cancelling the archive warning changes nothing
- **WHEN** Rue archives a semester with open class todos and cancels the dialog
- **THEN** the semester is still active and its todos are still open
- **proof:** e2e

#### Scenario: Archiving without open todos needs no confirmation
- **WHEN** Rue archives a semester whose class todos are all done
- **THEN** no dialog is shown and the semester is archived
- **proof:** e2e

#### Scenario: Archiving completes open todos
- **WHEN** a semester whose classes have open todos (one in the active sprint, one in the backlog) is archived
- **THEN** both are status done with `completedAt` set to now, the semester has `archivedAt` set, and the number of completed todos is returned
- **proof:** unit

#### Scenario: Archived semester refuses writes
- **WHEN** for an archived semester a rename, a new class, a class edit, a notes edit and a revised date are attempted, and `todoWritable` is asked for one of its class todos
- **THEN** each fails with error `archived` and nothing is stored or changed
- **proof:** unit

#### Scenario: Archived class todo edited via todos is rejected
- **WHEN** a request to the `/todos` `update` action is posted for a class todo of an archived semester
- **THEN** the action fails with error `archived` and the todo is unchanged
- **proof:** unit ("Scenario: Archived class todo edited via todos is rejected")

#### Scenario: Deleting a single todo of an archived class is allowed
- **WHEN** a request to the `/todos` `delete` action is posted for one of two todos of a class of an archived semester
- **THEN** the action succeeds, that todo is gone and the other is still there
- **proof:** unit ("Scenario: Deleting a single todo of an archived class is allowed")

#### Scenario: Archived todos leave the backlog
- **WHEN** a semester whose class has an open backlog todo due in the coming sprint week is archived
- **THEN** that todo is in neither the backlog list, the backlog counts nor the planning suggestions, and an unlinked backlog todo still is
- **proof:** unit

#### Scenario: Sprint planning refuses archived class todos
- **WHEN** after archiving a semester, one of its class todos in the backlog is pulled, one already in the planning draft is unpulled, and the sprint is started with the first one's id as suggested
- **THEN** pull and unpull fail with error `archived`, the sprint starts without the backlog todo, and both todos are still done
- **proof:** unit

#### Scenario: Unarchive lifts read-only
- **WHEN** an archived semester whose todos were completed by archiving is unarchived and one of its classes is renamed
- **THEN** the semester is active, the rename succeeds and the todos are still done
- **proof:** unit

### Requirement: Uni screens use the family motion
Uni screens SHALL use the route cross-fade from the motion spec for opening a class, and, as signed at gate 5, expanding a collapsed group (Archived, an archived semester, a class's Done group) SHALL grow open in about 220 ms with its content fading in, on the fingerprint motion tokens; under `prefers-reduced-motion: reduce` only the opacity changes. Collapsed content is inert. (S18, S24)

**Reason**: Scenario dropped: "Opening a class cross-fades and groups expand softly": the cross-fade is proven by "Route changes and view switches use a view transition"; the expand became "Archived group expands and collapses", which checks `aria-expanded`, the inert panel and, under reduced motion, that the panel transitions opacity only. The 220 ms grow is a duration read and no longer asserted (S10).

#### Scenario: Archived group expands and collapses
- **WHEN** Rue expands the Archived group on `/uni` and collapses it again
- **THEN** its toggle reads `aria-expanded` true while open and false after, and its panel is `inert` while collapsed; the route cross-fade is proven by "Route changes and view switches use a view transition" in the motion spec
- **proof:** e2e ("Scenario: Semesters are listed newest first with archived ones collapsed")
