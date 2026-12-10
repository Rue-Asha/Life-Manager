## MODIFIED Requirements

### Requirement: Desktop top bar
From 768 px the app SHALL show one fingerprint top bar (landmark `navigation` named "Main") with Today, Sprint, Backlog and Calendar as links, a menu button "More" whose menu holds Aspects with one link per aspect (colour and icon), Projects, Uni, Recurring and Proton sync, and a "New todo" button. Each list link with a count SHALL show it (Today the overdue-aware count, Sprint open sprint todos, Backlog backlog size, and in the menu Projects active projects, Uni open class todos, Recurring rules, each aspect its backlog count); a count of 0 SHALL be hidden and a count of 100 or more SHALL read "99+". The current route SHALL be marked with `aria-current="page"` (Today only on `/`, Sprint also on plan and review, Calendar also with `?month=`, Projects also on a project page, Uni also on a class page, an aspect page marks its own aspect link, `/sync` marks only the sync entry); when the current route sits in the menu, the "More" button SHALL be marked as well. The bar SHALL fit on one line at exactly 768 px. (S2)

**Reason**: Scenario dropped: "Top bar fits at 768 px": a shared top edge and `scrollWidth`, geometry cut by S10; its 99+ text is in "Counts of 100 or more read 99+" and sideways scroll in the layout smoke.

#### Scenario: Top bar shows the lists, the menu and New todo
- **WHEN** `/backlog` is opened at 1280 px with two aspects
- **THEN** navigation "Main" holds links Today, Sprint, Backlog and Calendar in that order, a "More" button and a "New todo" button, and opening "More" shows Aspects, a link per aspect, Projects, Uni, Recurring and Proton sync
- **proof:** e2e

#### Scenario: Current route is marked in the top bar
- **WHEN** `/sprint/plan`, `/calendar?month=2026-12`, a project page, a class page, an aspect page and `/sync` are opened in turn at 1280 px
- **THEN** Sprint, Calendar, Projects (and "More"), Uni (and "More"), that aspect's link (and "More") and Proton sync (and "More") carry `aria-current="page"` respectively, and no other entry does
- **proof:** e2e

#### Scenario: Zero counts are hidden in the top bar
- **WHEN** the backlog is empty, no project is active and no rule exists, at 1280 px
- **THEN** the Backlog link, the Projects entry and the Recurring entry show no count
- **proof:** e2e

#### Scenario: Counts of 100 or more read 99+
- **WHEN** 120 overdue backlog todos and 120 sprint todos exist and `/` is opened at 1280 px
- **THEN** the Today, Sprint and Backlog links each show "99+" and the Backlog link's accessible name still contains "Backlog"
- **proof:** e2e

#### Scenario: Long aspect names truncate with the full name available
- **WHEN** an aspect named with 80 characters exists and the "More" menu is opened at 1280 px
- **THEN** its accessible name and its `title` carry the full name
- **proof:** e2e

### Requirement: Phone pill bar
Below 768 px the app SHALL show a pill bar (landmark `navigation` named "Main") with Today, Sprint, Backlog, Calendar and More, plus a separate round button "+" (accessible name "New todo"). The current tab SHALL carry `aria-current="page"` (More on `/menu` and on every route reached only through it). The bar SHALL fit at 320 px, respect the safe-area insets, never cover page content (the last element of every page can be scrolled fully above it), and SHALL be hidden and `inert` while a text field has focus. More SHALL carry the "Needs attention" marker while sync attention holds. (S3)

**Reason**: Scenarios dropped: "Pill bar fits at 320 px" and "Content never sits under the pill bar": bounding boxes, the 44 px height and a bar-versus-row compare, geometry cut by S10; sideways scroll stays in the layout smoke and the nightly matrix, the 44 px and no-overlap clauses have no replacement (accepted gap, listed in the coverage report).

#### Scenario: Pill bar shows five tabs and the round add button
- **WHEN** `/` is opened at 375 px
- **THEN** navigation "Main" holds Today, Sprint, Backlog, Calendar and More in that order, a separate "New todo" button sits outside the pill group, and no top bar is shown
- **proof:** e2e

#### Scenario: Active tab is marked on the phone
- **WHEN** `/sprint/review`, `/calendar`, `/menu` and `/uni` are opened in turn at 375 px
- **THEN** Sprint, Calendar, More and More carry `aria-current="page"` respectively
- **proof:** e2e

#### Scenario: Pill bar hides while a text field has focus
- **WHEN** at 375 px the backlog filter or a todo title field receives focus, and then loses it
- **THEN** while focused the bar and the "+" are not visible and are `inert`; after blur both are visible again
- **proof:** e2e

#### Scenario: Pill bar respects the safe area
- **WHEN** the app is opened on Rue's phone with a home indicator
- **THEN** the pill bar and the "+" sit above the home indicator and the notch never covers content
- **proof:** manual (safe-area insets only exist on real hardware)

### Requirement: More hub on the phone
`/menu` SHALL be the More hub, reachable at every width: Aspects (each aspect as a row with its colour and icon, linking its page), Projects, Uni, Recurring and Proton sync, each with its count where defined (0 hidden) and Proton sync with the "Needs attention" marker while sync attention holds. It SHALL NOT redirect at any width: from 1280 px its two groups sit side by side, and the top bar's More menu stays as the quick way. (S4; Rue 2026-11-23 supersedes the gate-1 redirect)

#### Scenario: More hub lists the secondary destinations
- **WHEN** `/menu` is opened at 375 px with three aspects, two active projects and one rule
- **THEN** it lists the three aspects with colour and icon, Projects with "2", Uni, Recurring with "1" and Proton sync, and each entry opens its screen
- **proof:** e2e

#### Scenario: Many aspects scroll in the More hub
- **WHEN** 25 aspects exist and `/menu` is opened at 375 px
- **THEN** the hub lists all 26 rows and the last aspect row can be scrolled into view
- **proof:** e2e

#### Scenario: Sync Off shows no marker in the hub
- **WHEN** sync is Off and `/menu` is opened at 375 px
- **THEN** Proton sync shows no "Needs attention" marker
- **proof:** e2e

#### Scenario: Wide screen keeps /menu
- **WHEN** `/menu` is opened at 1280 px width
- **THEN** the More hub is shown and the URL stays `/menu`
- **proof:** e2e

#### Scenario: Phone keeps /menu
- **WHEN** `/menu` is opened at 375 px width
- **THEN** the More hub is shown and the URL stays `/menu`
- **proof:** e2e

### Requirement: Every screen fits narrow phones
Every screen and overlay SHALL fit 320 px and 390 px wide viewports without horizontal page scroll. (S24)

#### Scenario: Every screen fits 320 and 390 px without horizontal scroll
- **WHEN** Today, Sprint (all three views), review, backlog, calendar, recurring, aspects, an aspect page, projects, a project page, uni, a class page, sync and `/menu` are opened with the worst-case seed in the `phone` project (390 px), and in the nightly matrix at 320, 390, 768, 1280 and 1920 px
- **THEN** none scrolls horizontally (document scrollWidth <= clientWidth) and nothing sits past the right edge
- **proof:** e2e ("Scenario: Core pages do not scroll sideways" in the `phone` project; "Scenario: No horizontal page scroll from 320 to 1920" in the nightly tier)
