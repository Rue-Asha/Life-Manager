## MODIFIED Requirements

### Requirement: Projects overview
`/projects` SHALL show one row per project (as signed at gate 5), grouped in cards In progress, Active, Backlog and Paused, in
that order, each with its count, followed by a collapsed group "Implemented (n)". A row shows the name, the description in at most two
lines, up to three tags (then "+n"), "Repository linked" with its glyph if a repo is set, and the open linked todos (linked, not done) as "<n> open" ("No open todos" at zero); the whole row is a link to the project.
Within a group the most recently updated project comes first. An empty group is not rendered. With no
projects at all an empty state offers "New project". Rows are one per line at every width. The IT aspect line with "Change IT aspect" sits in a side panel "IT aspect": a right column from 1280 px and a card stacked below the groups under 1280 px (gate 4 pick a). (S2, S18)

**Reason**: Scenarios dropped: "Projects are one row each" and "IT aspect panel sits beside the groups from 1280": left, top and panel bounding boxes at two widths, layout only (S10).

#### Scenario: Cards are grouped by status
- **WHEN** Rue opens `/projects` with one project in each of the five states
- **THEN** sections appear in the order In progress, Active, Backlog, Paused, and below them a collapsed "Implemented (1)" group whose card is shown only after expanding it
- **proof:** e2e

#### Scenario: Row shows the project summary
- **WHEN** a project has a description, two tags, a repo URL and three linked todos of which one is done
- **THEN** its row shows the name, the description, both tags, "Repository linked" and "2 open"
- **proof:** e2e

#### Scenario: Most recently updated project comes first
- **WHEN** two backlog projects exist and the older one is edited
- **THEN** listing projects returns the edited one first within the backlog group
- **proof:** unit

#### Scenario: No projects shows an empty state
- **WHEN** Rue opens `/projects` with the IT aspect set and no projects
- **THEN** an empty state with a "New project" action is shown and no group heading is rendered
- **proof:** e2e

#### Scenario: Empty groups are not rendered
- **WHEN** only active projects exist
- **THEN** the Active section is shown and no Backlog, Paused or Implemented heading is rendered
- **proof:** e2e

### Requirement: Project detail page
Clicking a project row SHALL open `/projects/[id]`, showing the breadcrumb "Projects › Project", the name with the "Project actions" menu, a status pill button (accessible name "Status: <status>. Set status", with a chevron, opening the "Set status" menu), the description, the repo
link (opening in a new tab), the tags, the notes and the linked todos, with the open / planned / done counts as the key-facts card from 768 px. The metadata (repo,
tags, created, updated) sits in a "Details" panel with "Edit details": a right column from 1280 px; below 1280 px a collapsible "Details" disclosure at the top, closed on load (gate 4 pick b), where phones leave out created and updated. There is no rail toggle. An unknown id shows the 404 error page. (S4, S19)

#### Scenario: Card opens the project detail
- **WHEN** Rue clicks a project row on `/projects`
- **THEN** `/projects/<id>` shows the name as heading, the status pill, the description, the tags, the notes and the linked todos, and the repo link has `target="_blank"`
- **proof:** e2e

#### Scenario: Details sit beside the main column at 1280
- **WHEN** a project with repo and tags is opened at 1280 px and at 1600 px
- **THEN** repo, tags, created and updated are shown inside the "Details" panel
- **proof:** e2e

#### Scenario: Details are a closed disclosure below 1280
- **WHEN** the same project is opened at 1100 px and at 375 px and Rue expands "Details"
- **THEN** before expanding, a "Details" button with `aria-expanded="false"` exists and no rail toggle exists; after expanding, repo and tags are shown (and at 1100 px created and updated, which 375 px leaves out)
- **proof:** e2e

#### Scenario: Unknown project id shows 404
- **WHEN** Rue opens `/projects/999999`
- **THEN** the error page with status 404 is shown
- **proof:** e2e

### Requirement: Projects screen on the fingerprint
`/projects` SHALL render on the fingerprint with projects grouped by status (In progress, Active, Backlog, Paused, then a collapsed Implemented group) and the capture form. With no projects it SHALL show the empty-state heading "No projects yet" and "A project starts in the backlog." with "New project". Before the IT aspect is chosen, only the one-time IT aspect prompt is shown; changing it later keeps its confirmation. "New project" in the page head is a secondary (glass) pill (gate 5, Q3); the IT aspect line sits in the "IT aspect" panel, a right column from 1280 px and a card stacked below the groups under 1280 px (gate 4 pick a). Rows as in "Projects overview". (S18)

**Reason**: Scenario dropped: "Project title hyphenation does not leak to other screens": it read the computed `hyphens` of the Today heading, a CSS value (S10).

#### Scenario: Projects are grouped by status
- **WHEN** one in-progress, two active and one implemented project exist and `/projects` is opened
- **THEN** the groups In progress (1) and Active (2) are listed in that order and Implemented (1) is collapsed with `aria-expanded="false"`
- **proof:** e2e ("Scenario: Cards are grouped by status")

#### Scenario: No projects shows the capture prompt
- **WHEN** the IT aspect is set and no project exists
- **THEN** the page reads "No projects yet" and "A project starts in the backlog.", and "New project" opens the capture form
- **proof:** e2e ("Scenario: No projects shows an empty state", "Scenario: New project lands in Backlog")

#### Scenario: IT aspect prompt before the first use
- **WHEN** no IT aspect is set and `/projects` is opened
- **THEN** only the prompt "Which aspect holds your IT todos?" with "Use <aspect> for projects" is shown, and after choosing an aspect the overview appears
- **proof:** e2e ("Scenario: First run prompts for the IT aspect")

#### Scenario: Changing the IT aspect asks first
- **WHEN** a todo is linked to a project and Rue changes the IT aspect to another aspect
- **THEN** the confirmation "Change the IT aspect?" with "Change aspect" appears before anything changes
- **proof:** e2e ("Scenario: Changing the IT aspect removes links after confirmation")

#### Scenario: Projects kicker names the section, not the chosen aspect
- **WHEN** Rue opens `/projects` with the IT aspect set to an aspect named "Work"
- **THEN** the kicker above the heading reads "Life" then "IT"
- **proof:** e2e

### Requirement: Project page on the fingerprint
`/projects/[id]` SHALL render on the fingerprint with the status menu, description, repo, tags, Markdown notes and the linked todos in Open, Planned and Done. No linked todos SHALL read "No linked todos yet. Choose the IT aspect on a todo, then pick this project in the Project field."; long notes are never truncated; an unknown id SHALL show the fingerprint 404 page "Project not found" with a link to Projects. (S19) The details sit in a "Details" panel beside the main column from 1280 px and in a collapsible "Details" disclosure at the top, closed, below 1280 px (gate 4 pick b), as in "Project detail page"; the status pill carries a chevron (gate 4 follow-up).

#### Scenario: Project page shows details and linked todos
- **WHEN** a project with a repo, two tags, notes and one open, one planned and one done linked todo is opened
- **THEN** status, description, repo, tags and rendered notes are shown, and Open, Planned and Done each list their todo with Done collapsed
- **proof:** e2e ("Scenario: Card opens the project detail", "Scenario: Done group starts collapsed")

#### Scenario: Project without linked todos
- **WHEN** a project without linked todos is opened
- **THEN** it reads "No linked todos yet. Choose the IT aspect on a todo, then pick this project in the Project field."
- **proof:** e2e ("Scenario: Project without linked todos explains linking")

#### Scenario: Long notes stay whole on the project page
- **WHEN** a project's notes hold 200 paragraphs and the page is opened at 375 px
- **THEN** the notes start collapsed with "Show more", and after expanding them the last paragraph is reachable
- **proof:** e2e ("Scenario: Long notes are not truncated")

#### Scenario: Unknown project shows Project not found
- **WHEN** `/projects/99999` is opened
- **THEN** the status is 404 and the page reads "Project not found" with a link "Projects"
- **proof:** e2e

#### Scenario: Linked todo rows name no project and keep their actions
- **WHEN** Rue opens a project page whose Open group holds a linked todo "Wire the router"
- **THEN** the row has no link to the project it already sits under, and its "More actions: Wire the router" menu offers "Plan a day"
- **proof:** e2e

### Requirement: Project screens use the family motion
Projects screens SHALL use the route cross-fade from the motion spec for opening a project, and, as signed at gate 5, expanding a collapsed group (Implemented, a project's Done group, the Details disclosure) SHALL grow open in about 220 ms with its content fading in, on the fingerprint motion tokens; under `prefers-reduced-motion: reduce` only the opacity changes. Collapsed content is inert. (S15, S24)

**Reason**: Scenario dropped: "Opening a project cross-fades and groups expand softly": the cross-fade is proven by "Route changes and view switches use a view transition"; the expand became "Cards are grouped by status", which checks `aria-expanded`, the revealed cards and, under reduced motion, that the panel transitions opacity only. The 220 ms grow is a duration read and no longer asserted (S10).

#### Scenario: Implemented group expands
- **WHEN** Rue expands the Implemented group on the projects overview
- **THEN** its toggle reads `aria-expanded` true after and its projects are listed; the route cross-fade is proven by "Route changes and view switches use a view transition" in the motion spec
- **proof:** e2e ("Scenario: Cards are grouped by status")
