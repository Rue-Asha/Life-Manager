# Graph Report - ci-test-overhaul--U8  (2026-12-10)

## Corpus Check
- 352 files · ~335,370 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: .css 12, .woff2 6, (none) 4)

## Summary
- 3143 nodes · 5720 edges · 173 communities (163 shown, 10 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 219 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6455018`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- todos.ts
- server/aspects.test.ts
- ref_lib
- aspect-style.ts
- Proton Sync Change and Runtime Specs
- sprints.ts
- Life-Manager: Functional Contract
- server/uni.test.ts
- Requirement: Archive a semester
- svelte
- reconciler.test.ts
- DayList.svelte
- QuickAdd.svelte
- Todo Fields and Date Formatting
- Todos Service
- todoRow
- setDay
- steps
- TodoRow.svelte
- Proton E2E Tests
- helpers.ts
- Requirement: CI gate on every change to main
- desired.test.ts
- CI Gate Workflow
- Proton Sync Worker
- Proton Sync Journey Tests
- BoardView.svelte
- Fake Proton CLI
- app-runtime Specification
- Semester Sections and Archive
- sprint/+page.svelte
- server/projects.ts
- Desired State and Calendar Month
- sprint-views Specification
- Requirement: Backlog rail on the Sprint tab
- Recurring Rule Form
- reset
- Requirement: Planned date and time slot
- ref_node_fs
- vite.config.ts
- SemesterCard.svelte
- 5. Routes
- lib/uni.ts
- devDependencies
- TodoFields.svelte
- ref_app
- (app)/+page.svelte
- e2e/uni.test.ts
- Requirement: Today view
- slot.ts
- Uni Paging Helpers
- ref_types
- Requirement: First-run onboarding
- MODIFIED Requirements
- uni-hub Specification
- (app)/page.server.test.ts
- vitest
- Week and Date Math
- package.json
- Banned patterns
- Aspects Page
- Sprint Page
- Uni Sprint Todos E2E
- scripts
- classes/[id]/+page.svelte
- todos Specification
- navigation.test.ts
- UniAspectPrompt.svelte
- Layout and Motion
- aspects-states.test.ts
- todo-planning.test.ts
- $lib
- Todos Spec and Aspect Links
- Design Direction Spec
- aspects/[id]/+page.svelte
- Requirement: Planned todos become events
- 4. Rituals
- recurring.ts
- aspects/+page.svelte
- markdown.ts
- project-detail.test.ts
- proton-sync Specification
- Todos Form Actions
- steps
- motion.ts
- todo-utils.ts
- Project Detail Page
- DeleteAspectDialog.svelte
- Requirement: Calendar layouts
- Sprint Views E2E
- it-projects Specification
- lib/projects.ts
- with
- nav.ts
- aspect-page.test.ts
- projects/[id]/+page.svelte
- today.test.ts
- server/calendar.test.ts
- Journey E2E
- e2e-tags.test.ts
- Field.svelte
- Design System: Design fingerprint
- Requirement: Desktop top bar
- scripts/contract-copy.test.ts
- check-slop.mjs
- plan/+page.svelte
- Requirement: E2E projects and isolation
- pill
- sync/+page.svelte
- app.d.ts
- Requirement: Time slot rules
- Todo Planning E2E
- welcome/+page.svelte
- Design fingerprint: reference
- seed
- ClassForm.svelte
- review/+page.svelte
- fixtures.ts
- Requirement: Sprint review screen on the fingerprint
- projects/+page.svelte
- todos/+page.server.ts
- MODIFIED Requirements
- aspect-filter.ts
- backlog/+page.svelte
- ref_node_child_process
- WeekView.svelte
- calendar/+page.svelte
- MODIFIED Requirements
- Requirement: Shared dialogs, menus, toast and error pages
- Gate-1 decisions (16 decisions by Rue, with type)
- sheet/Sheet.svelte
- Components
- todos
- Scope: ci-test-overhaul (rollout)
- TopBar.svelte
- quick-add.svelte.ts
- Ledger U7: Shell, navigation, motion cuts and the layout smoke
- proposal.md
- ADDED Requirements
- component.ts
- uni/+page.svelte
- calendar
- design.md
- Requirement: Backlog on the fingerprint
- welcome/+page.server.ts
- Ledger U4: Sprint, planning and Today
- Requirement: Coverage evidence
- tasks.md
- PillBar.svelte
- aspects/+page.server.ts
- recurring/+page.server.ts
- cue.ts
- Coverage report: replaced e2e files
- flow.yaml
- Requirement: Harness commands
- design-direction/spec.md
- Requirement: Version 0.11.1
- Navigation Cross-Fades (View Transitions API)
- Toast.svelte
- Colour tokens
- Release
- Requirement: Recurring screen on the fingerprint
- menu/+page.svelte
- Requirement: Component tests
- Requirement: E2E failure diagnosis
- Today View (default landing screen)
- classes/[id]/+page.server.ts
- uni/+page.server.ts
- Requirement: Test tags and tiers
- Design Brief (design/brief.md)
- self-hosted-runner
- Ledger U1: E2E contract

## God Nodes (most connected - your core abstractions)
1. `test` - 73 edges
2. `reset()` - 72 edges
3. `seed()` - 68 edges
4. `setClock()` - 61 edges
5. `vitest` - 60 edges
6. `svelte` - 47 edges
7. `todoRow()` - 42 edges
8. `@playwright/test` - 41 edges
9. `todoRows()` - 31 edges
10. `Banned patterns` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `reset()`  [INFERRED]
  openspec/changes/ci-test-overhaul/design.md → e2e/helpers.ts
- `Scenario: Tests that relied on another file's seed seed for themselves` --references--> `reset()`  [INFERRED]
  openspec/changes/ci-test-overhaul/specs/app-runtime/spec.md → e2e/helpers.ts
- `Decisions` --references--> `fake()`  [INFERRED]
  openspec/changes/ci-test-overhaul/design.md → e2e/helpers.ts
- `Scenario: A phone-dependent test without a tag fails the guard` --references--> `posture()`  [INFERRED]
  openspec/changes/ci-test-overhaul/specs/app-runtime/spec.md → e2e/helpers.ts
- `Coverage` --references--> `addTime()`  [INFERRED]
  openspec/changes/ci-test-overhaul/ledger/U5.md → src/lib/components/todo/TodoFields.svelte

## Import Cycles
- 2-file cycle: `src/lib/server/recurring.ts -> src/lib/server/uni.ts -> src/lib/server/recurring.ts`
- 2-file cycle: `src/lib/server/sprints.ts -> src/lib/server/uni.ts -> src/lib/server/sprints.ts`
- 2-file cycle: `src/lib/server/recurring.ts -> src/lib/server/sprints.ts -> src/lib/server/recurring.ts`
- 2-file cycle: `e2e/fixtures.ts -> e2e/helpers.ts -> e2e/fixtures.ts`
- 3-file cycle: `src/lib/server/recurring.ts -> src/lib/server/sprints.ts -> src/lib/server/uni.ts -> src/lib/server/recurring.ts`
- 3-file cycle: `src/lib/server/sprints.ts -> src/lib/server/todos.ts -> src/lib/server/uni.ts -> src/lib/server/sprints.ts`
- 3-file cycle: `src/lib/server/recurring.ts -> src/lib/server/uni.ts -> src/lib/server/sprints.ts -> src/lib/server/recurring.ts`
- 3-file cycle: `src/lib/server/projects.ts -> src/lib/server/sprints.ts -> src/lib/server/todos.ts -> src/lib/server/projects.ts`
- 4-file cycle: `src/lib/server/recurring.ts -> src/lib/server/sprints.ts -> src/lib/server/todos.ts -> src/lib/server/uni.ts -> src/lib/server/recurring.ts`

## Hyperedges (group relationships)
- **Human Taste Gates Before UI** — openspec_specs_design_direction_spec_approval_before_feature_ui, openspec_specs_design_direction_spec_projects_mockup, openspec_specs_design_direction_spec_uni_mockup, openspec_specs_design_direction_spec_cohesive_look_mockup [EXTRACTED 1.00]
- **OpenSpec change lifecycle (explore, propose, apply, sync, archive)** — _claude_skills_openspec_explore_skill_openspec_explore, _claude_skills_openspec_propose_skill_openspec_propose, _claude_skills_openspec_apply_change_skill_openspec_apply_change, _claude_skills_openspec_sync_specs_skill_openspec_sync_specs, _claude_skills_openspec_archive_change_skill_openspec_archive_change [EXTRACTED 1.00]
- **Proton Sync Reconciliation Flow** — openspec_specs_proton_sync_spec_diff_reconciliation, openspec_specs_proton_sync_spec_pass_scheduling, openspec_specs_proton_sync_spec_cli_call_discipline, openspec_specs_proton_sync_spec_sync_state_storage, openspec_specs_proton_sync_spec_one_calendar_per_aspect [EXTRACTED 1.00]
- **Aspect-Bound Link Settings (IT project / Uni class)** — openspec_specs_it_projects_spec_it_aspect_setting, openspec_specs_uni_hub_spec_uni_aspect_setting, openspec_specs_todos_spec_project_link_follows_aspect, openspec_specs_todos_spec_class_link_follows_aspect [INFERRED 0.85]

## Communities (173 total, 10 thin omitted)

### Community 0 - "todos.ts"
Cohesion: 0.12
Nodes (33): Slot Data Model (Migration 5: start_time/end_time), inWeek(), Landing, landing(), sprintOf(), SprintRow, addChecklistItem(), aspectExists() (+25 more)

### Community 1 - "server/aspects.test.ts"
Cohesion: 0.14
Nodes (26): Requirement: Reorder aspects, Scenario: A list that is not the full set is rejected, Scenario: Deleting an aspect keeps the others' order, Scenario: New aspects go last after a reorder, Scenario: Pickers, backlog groups and the rule form follow the manual order, Scenario: Reordering persists, Scenario: The reorder action rewrites the order, Aspect Cards on Wide Screens (+18 more)

### Community 2 - "ref_lib"
Cohesion: 0.18
Nodes (6): exact, props, { classRef, type, href = true }, { rules }, full, { type, bare = false }

### Community 3 - "aspect-style.ts"
Cohesion: 0.10
Nodes (20): tokens, ASPECT_COLORS, AspectColor, AspectIcon, PRESET_ASPECTS, ASPECT_ERRORS, chosenColor, chosenIcon (+12 more)

### Community 4 - "Proton Sync Change and Runtime Specs"
Cohesion: 0.09
Nodes (25): OPSX: Apply command, OPSX: Archive command, OPSX: Explore command, OPSX: Propose command, OPSX: Sync command, openspec-apply-change skill, Workspace-planning guard (actionContext.mode), Dated archive move (changesDir/archive/YYYY-MM-DD-<name>) (+17 more)

### Community 5 - "sprints.ts"
Cohesion: 0.12
Nodes (38): `/todos`, Unplanned and Deleted Todos Lose Their Event, Planned Todos Join Their Week's Sprint, Aspect Progress in Group Headers, activeTodos(), carryInto(), addToActiveSprint(), aspectProgress() (+30 more)

### Community 6 - "Life-Manager: Functional Contract"
Cohesion: 0.17
Nodes (11): 10. Graph notes, 11. Open questions for Rue, 1. Purpose and usage context, 2. Jobs to be done, 3.1 Todo, Sprint, Aspect, Backlog, Review decisions, 3.2 Aspects, recurring rules, IT projects, Uni, 3.3 Calendar items and Proton sync items, 3. Entities (+3 more)

### Community 7 - "server/uni.test.ts"
Cohesion: 0.09
Nodes (45): /uni, Done Todos Keep Event with Check Mark, Archive a Semester (read-only), Delete a Class, insertRule(), insertTodo(), now(), setTestNow() (+37 more)

### Community 8 - "Requirement: Archive a semester"
Cohesion: 0.04
Nodes (46): MODIFIED Requirements, Requirement: Archive a semester, Requirement: Class detail page, Requirement: Class page on the fingerprint, Requirement: Todo type marks on the hub list, Requirement: Uni overview, Requirement: Uni screen on the fingerprint, Requirement: Uni screens use the family motion (+38 more)

### Community 9 - "svelte"
Cohesion: 0.08
Nodes (26): svelte, Props, { title, body, heading = 'h2', action }, ariaCurrent, Props, selectable, { title, meta, value, href, chevron = false, onclick, current = false, selected, leading, action }, {
		aspects,
		current = null,
		linkCount,
		mode,
		open = false,
		onclose = () => {},
		onsaved
	} (+18 more)

### Community 10 - "reconciler.test.ts"
Cohesion: 0.09
Nodes (38): PROTON_COLORS, specHash(), base, Abort, expectOk(), failedItems(), Failure, frozen() (+30 more)

### Community 11 - "DayList.svelte"
Cohesion: 0.22
Nodes (7): aspectName(), aspectOf(), {
		day,
		entries,
		due,
		aspects,
		uniAspectId
	}, editing, editTodo, {
		month,
		weeks,
		entries,
		due,
		selected,
		today,
		onselect
	}, WEEKDAYS

### Community 12 - "QuickAdd.svelte"
Cohesion: 0.06
Nodes (33): added(), aspectId, {
		aspects,
		target,
		defaultAspectId,
		defaultClassId,
		defaultType,
		defaultDueDate,
		variant = 'inline',
		sprintWeekStart = null,
		reviewRequired = false,
		compactLabel,
		open = $bindable(false)
	}, checklist, chosenAspectId, chosenClassId, chosenDest, chosenDueDate (+25 more)

### Community 13 - "Todo Fields and Date Formatting"
Cohesion: 0.15
Nodes (23): readConfig(), runPass(), forgetHashes(), ProtonConfig, block(), configureWorker(), database(), defaultPass() (+15 more)

### Community 14 - "Todos Service"
Cohesion: 0.07
Nodes (28): AddToSprintError, AspectInput, AspectProgress, ChecklistItem, ClassInput, ClassLink, ClassSummary, ClassTodos (+20 more)

### Community 15 - "todoRow"
Cohesion: 0.09
Nodes (39): ASPECTS, aspectGroup(), dayColumn(), todoRow(), todoRows(), todoTitles(), day(), expectAspectPage() (+31 more)

### Community 16 - "setDay"
Cohesion: 0.17
Nodes (15): Requirement: Week-by-day view, Scenario: Assign a todo to a day by drag, Scenario: Assign a todo to a day with the day picker on touch, Scenario: Dated sprint todo without a day sits on its due day, Scenario: Day picker offers only days of the active sprint, Scenario: Done todos stay on their day, Scenario: Moving a todo to another day keeps its slot, Scenario: Phone shows one day at a time (+7 more)

### Community 17 - "steps"
Cohesion: 0.07
Nodes (28): env, name, runs-on, steps, PORT, runner, jobs, build-and-test (+20 more)

### Community 18 - "TodoRow.svelte"
Cohesion: 0.06
Nodes (29): aspects, checkable, checked, classRef, confirmingDelete, day, deleteForm, done (+21 more)

### Community 19 - "Proton E2E Tests"
Cohesion: 0.14
Nodes (17): /healthz, aspect(), classInput(), kinds(), klass(), ok(), ops(), pass() (+9 more)

### Community 20 - "helpers.ts"
Cohesion: 0.06
Nodes (22): exam, HEALTH, UNI, withExam, HEALTH, JOB, PAGES, calendarCell() (+14 more)

### Community 21 - "Requirement: CI gate on every change to main"
Cohesion: 0.04
Nodes (41): ADDED Requirements, MODIFIED Requirements, Requirement: CI cancels superseded PR runs, Requirement: CI gate on every change to main, Requirement: CI is a required merge check, Requirement: CI picks its runner by event, Requirement: Nightly e2e workflow, Requirement: Release runbook (+33 more)

### Community 22 - "desired.test.ts"
Cohesion: 0.31
Nodes (6): insert(), rule(), semester(), sprint(), todo(), uniClass()

### Community 23 - "CI Gate Workflow"
Cohesion: 0.09
Nodes (19): aspectId, classId, confirming, deleteForm, dueDate, editForm, endTime, error (+11 more)

### Community 24 - "Proton Sync Worker"
Cohesion: 0.20
Nodes (20): Calendar Entries, Calendar Layouts (dots / titles / rail), Due Marker and Due List, Month Calendar Page (/calendar), Opening Calendar Entries, Projected Recurring Occurrence, calendar Specification, Due Dates Become Bundled All-Day Events per Aspect and Day (+12 more)

### Community 25 - "Proton Sync Journey Tests"
Cohesion: 0.31
Nodes (8): CHILD_ENV, createRunner(), errorLine(), exec(), specFlags(), FAKE, run(), toArgv()

### Community 26 - "BoardView.svelte"
Cohesion: 0.07
Nodes (30): menu, MenuItem, {
		name,
		items,
		radio = false,
		icon,
		onselect
	}, mounted, {
		name,
		items,
		radio = false,
		icon,
		onselect,
		trigger,
		wide = false
	}, open, place_, pop (+22 more)

### Community 27 - "Fake Proton CLI"
Cohesion: 0.10
Nodes (21): with, context, file, github-token, images, labels, name, password (+13 more)

### Community 28 - "app-runtime Specification"
Cohesion: 0.12
Nodes (16): Environment Configuration, Harness Commands (proof, proof:full, package, dev), Node Version Declared (engines.node >=22.5 for node:sqlite), Persistence Across Restarts (SQLite file), Setup README Requirement, app-runtime Specification, CI Gate (ci.yml -> gate.yml), CI Concurrency Cancels Superseded PR Runs (+8 more)

### Community 29 - "Semester Sections and Archive"
Cohesion: 0.17
Nodes (20): Proton sync: operation sequences by scenario mapping (6.3), ACCENTS, bad(), createFake(), injected(), load(), log(), perform() (+12 more)

### Community 30 - "sprint/+page.svelte"
Cohesion: 0.05
Nodes (27): addOpen, addTarget, backlog, aspect, { data }, dayNo, daysLeft, doing (+19 more)

### Community 31 - "server/projects.ts"
Cohesion: 0.15
Nodes (18): createProject(), deleteProject(), getItAspectId(), getProject(), listProjects(), projectLinkCounts(), ProjectRow, projectTodos() (+10 more)

### Community 32 - "Desired State and Calendar Month"
Cohesion: 0.11
Nodes (18): uses, with, concurrency, cancel-in-progress, group, jobs, checks, security-baseline (+10 more)

### Community 33 - "sprint-views Specification"
Cohesion: 0.18
Nodes (12): Aspect Page (/aspects/<id>), Wide Desktop Layout with Context Rail, Backlog Rail on the Sprint Tab, Board View, By-Aspect View, Compact Week Cards, Manage Sheet on Phone, Quiet Status and Day Controls in Rows (+4 more)

### Community 34 - "Requirement: Backlog rail on the Sprint tab"
Cohesion: 0.06
Nodes (35): MODIFIED Requirements, Requirement: Backlog rail on the Sprint tab, Requirement: Board view, Requirement: Compact week cards, Requirement: Sprint on the fingerprint, Requirement: Sprint todo status, Requirement: Wide board and week, Scenario: All three views are available on the phone (+27 more)

### Community 35 - "Recurring Rule Form"
Cohesion: 0.08
Nodes (22): aspectId, { aspects, rule = null, formId, onsaved }, checklist, CLASS_MESSAGES, classes, classId, classShown, endTime (+14 more)

### Community 36 - "reset"
Cohesion: 0.07
Nodes (36): Design fingerprint, Harness, Learnings, Life-Manager, Specs, fake(), protonOn(), protonPass() (+28 more)

### Community 37 - "Requirement: Planned date and time slot"
Cohesion: 0.06
Nodes (33): MODIFIED Requirements, Requirement: Class badge on todo rows, Requirement: Planned date and time slot, Requirement: Project badge on todo rows, Requirement: Todo editor on the fingerprint, Scenario: A cleared slot does not leak into the next quick add, Scenario: Archived class todo cannot be planned, Scenario: Archived class todo deletes from the row (+25 more)

### Community 38 - "ref_node_fs"
Cohesion: 0.08
Nodes (23): Migrations on Start, Uni Data Model (Migration 4: semesters, classes), after, before, loadConfig(), runThrowaway(), lock, lockPath (+15 more)

### Community 39 - "vite.config.ts"
Cohesion: 0.40
Nodes (4): @sveltejs/adapter-node@^6.0.0, @vitest/browser-playwright@^5.1.0, @sveltejs/adapter-node, @vitest/browser-playwright

### Community 40 - "SemesterCard.svelte"
Cohesion: 0.09
Nodes (28): dayItems(), dateLabel(), dayLabel(), dayMonth, daysFrom(), dueLabel(), utc(), weekdayShort (+20 more)

### Community 41 - "5. Routes"
Cohesion: 0.15
Nodes (14): 5. Routes, /aspects/[id], /calendar, /menu, /projects, /projects/[id], `/sprint`, `/sprint/plan` (+6 more)

### Community 42 - "lib/uni.ts"
Cohesion: 0.17
Nodes (13): Sprint List Paging (6 per page), ClassType, Grade, clampPage(), CLASS_TYPES, daysFrom(), examCountdown(), GRADES (+5 more)

### Community 43 - "devDependencies"
Cohesion: 0.12
Nodes (16): devDependencies, @axe-core/playwright@^4.14.1, @playwright/test@^1.64.1, svelte@^5.57.3, @sveltejs/vite-plugin-svelte@^7.3.1, @types/node@^26.6.6, typescript@^6.0.3, vite@^8.3.6 (+8 more)

### Community 44 - "TodoFields.svelte"
Cohesion: 0.11
Nodes (15): describedby, {
		label,
		value = $bindable(''),
		options = [],
		placeholder,
		hint,
		error,
		hideLabel = false,
		id = uid,
		children,
		...rest
	}, Option, Props, uid, addTime(), {
		aspects,
		aspectId = $bindable(),
		priority = $bindable(),
		dueDate = $bindable(),
		projectId = $bindable(''),
		classId = $bindable(''),
		type = $bindable('OTH'),
		planned = false,
		plannedDay = $bindable(''),
		startTime = $bindable(''),
		endTime = $bindable(''),
		linkedId = null,
		clearProject = false,
		clearClass = false,
		showStatus = false,
		status = $bindable('todo'),
		readonly = false,
		children
	}, backwards (+7 more)

### Community 45 - "ref_app"
Cohesion: 0.07
Nodes (23): queue, Kind, { kind, list, href }, missing, failure, FORM, name, { open, onclose } (+15 more)

### Community 46 - "(app)/+page.svelte"
Cohesion: 0.07
Nodes (25): addError, allOverdue, allTodos, banner, { data }, daysLeft, destination, groups (+17 more)

### Community 47 - "e2e/uni.test.ts"
Cohesion: 0.15
Nodes (19): activeSemesters(), archivedGroup(), classCards(), classGrid(), emptyState(), notesRegion(), semesterSection(), semesterSections() (+11 more)

### Community 48 - "Requirement: Today view"
Cohesion: 0.07
Nodes (29): MODIFIED Requirements, Requirement: Today on the fingerprint, Requirement: Today view, Scenario: A fallback todo is overdue the next day, Scenario: Backlog todos due today are listed apart from sprint todos, Scenario: Backlog todos due today are listed only when today is not a sprint day, Scenario: Backlog todos planned for today are listed once, Scenario: Due-today backlog todos offer the sprint instead of a checkbox (+21 more)

### Community 49 - "slot.ts"
Cohesion: 0.28
Nodes (14): Coverage, Scenario: Slot validation, Time Slot Rules, endAfter(), lengthLabel(), nextHour(), plannedLabel(), shiftEnd() (+6 more)

### Community 50 - "Uni Paging Helpers"
Cohesion: 0.14
Nodes (13): $app/tsconfig, compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, resolveJsonModule, skipLibCheck (+5 more)

### Community 51 - "ref_types"
Cohesion: 0.05
Nodes (11): Health Check (GET /healthz), @sveltejs/kit@^3.1.0, @sveltejs/kit, actions, actions, VIEWS, actions, actions (+3 more)

### Community 52 - "Requirement: First-run onboarding"
Cohesion: 0.07
Nodes (26): preset(), MODIFIED Requirements, Requirement: Aspect list at every width, Requirement: Aspect page on the fingerprint, Requirement: Aspects screen on the fingerprint, Requirement: First-run onboarding, Scenario: Aspect page lists its todos and pre-fills the quick add, Scenario: Aspect page rail shows the aspect's details (+18 more)

### Community 53 - "MODIFIED Requirements"
Cohesion: 0.07
Nodes (26): MODIFIED Requirements, Requirement: Project detail page, Requirement: Project page on the fingerprint, Requirement: Project screens use the family motion, Requirement: Projects overview, Requirement: Projects screen on the fingerprint, Scenario: Card opens the project detail, Scenario: Cards are grouped by status (+18 more)

### Community 54 - "uni-hub Specification"
Cohesion: 0.17
Nodes (13): Exams Become Events in the Uni Calendar, Add Todos on the Class, Class Card (exam countdown, grade), Create and Edit a Class, Delete a Semester, Grade Averages (ECTS-weighted), Last Revised Date, Semester Management (+5 more)

### Community 55 - "(app)/page.server.test.ts"
Cohesion: 0.12
Nodes (6): ACTIVE, ASPECTS, listed(), titles(), TodayData, SeedResult

### Community 56 - "vitest"
Cohesion: 0.09
Nodes (12): vitest, contract, literals(), visibleCopy(), walk(), allTitles(), testFiles(), titlesIn() (+4 more)

### Community 57 - "Week and Date Math"
Cohesion: 0.16
Nodes (12): canDrag, DragFrom, draggableTodo(), end(), start(), DragPayload, dropZone(), drop() (+4 more)

### Community 58 - "package.json"
Cohesion: 0.17
Nodes (11): dependencies, marked@^18.1.1, svelte-check@^4.7.8, engines, node, name, private, type (+3 more)

### Community 59 - "Banned patterns"
Cohesion: 0.07
Nodes (26): accent-word-overuse, animated-blur, avatar-stack, Banned patterns, chunky-display, cream-paper, emoji-icons, explore-showreel-pair (+18 more)

### Community 60 - "Aspects Page"
Cohesion: 0.17
Nodes (12): name, needs, secrets, uses, with, bump, app_id, app_private_key (+4 more)

### Community 61 - "Sprint Page"
Cohesion: 0.39
Nodes (7): Cohesive Look Mockup (design/cohesive-mockup.html), Design Tokens and Style Tile, One List Anatomy, Projects Mockup (design/projects-mockup.html), design-direction Specification, Uni Mockup (design/uni-mockup.html), Uni Overview (/uni)

### Community 62 - "Uni Sprint Todos E2E"
Cohesion: 0.20
Nodes (10): Approved Visual Result, New Todo from the Sidebar, Proton Sync Link with Warning Marker, Responsive Layout and Navigation (sidebar / phone home list), navigation Specification, Touch Alternatives to Drag, Uni Count in Navigation, Proton Sync Page (/sync) (+2 more)

### Community 63 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, check, check:watch, coverage, coverage:e2e, dev, package (+6 more)

### Community 64 - "classes/[id]/+page.svelte"
Cohesion: 0.07
Nodes (22): addError, archived, cls, countdown, { data }, deleteForm, deleteMessage, deleting (+14 more)

### Community 65 - "todos Specification"
Cohesion: 0.15
Nodes (15): Backlog View (aspect groups, Planned section), backlog Specification, IT Aspect Setting, Project Detail Page, Class Badge on Todo Rows, Class Link Follows the Aspect, Delete Todos, Edit Todos (+7 more)

### Community 66 - "navigation.test.ts"
Cohesion: 0.11
Nodes (16): pastViewport(), corePages(), excused, main(), navigateAndSwitchView(), openMore(), PROJECTS, UNI (+8 more)

### Community 67 - "UniAspectPrompt.svelte"
Cohesion: 0.08
Nodes (21): dark, inert, Props, {
		variant = 'secondary',
		size = 'm',
		icon = false,
		arrow = false,
		href,
		type = 'button',
		disabled = false,
		loading = false,
		loadingLabel = 'Working',
		label,
		children,
		onclick,
		...rest
	}, analysis, page, pages, refs (+13 more)

### Community 68 - "Layout and Motion"
Cohesion: 0.20
Nodes (10): 6. Cross-cutting behavior, Confirmations, Date handling, Drag and drop, Error pages, Navigation between routes, Offline / runtime facts, Persistence (+2 more)

### Community 69 - "aspects-states.test.ts"
Cohesion: 0.13
Nodes (13): aspectRow(), openDelete(), openMenu(), THREE, trigger(), openNewTodo(), quickAdd(), ASPECTS (+5 more)

### Community 70 - "todo-planning.test.ts"
Cohesion: 0.25
Nodes (7): cellEntries(), plannedLabel(), sprintCard(), ASPECTS, editor(), HEALTH, openEditor()

### Community 71 - "$lib"
Cohesion: 0.07
Nodes (19): {
		backlog,
		aspects,
		progress = {},
		canAdd,
		addAction,
		addLabel = 'Add to sprint',
		onadd,
		onreturn
	}, collapsed, failure, groups, matches, query, uid, IconName (+11 more)

### Community 72 - "Todos Spec and Aspect Links"
Cohesion: 0.20
Nodes (9): dependency-name, update-types, interval, updates, directory, ignore, package-ecosystem, schedule (+1 more)

### Community 73 - "Design Direction Spec"
Cohesion: 0.20
Nodes (9): jobs, publish, name, on, push, name, needs, runs-on (+1 more)

### Community 74 - "aspects/[id]/+page.svelte"
Cohesion: 0.08
Nodes (21): addError, addForm, all, allBacklog, allSprint, aspect, backForm, backlogList (+13 more)

### Community 75 - "Requirement: Planned todos become events"
Cohesion: 0.05
Nodes (43): 4.5 Sync ritual (`/sync`), MODIFIED Requirements, Requirement: Planned todos become events, Requirement: Proton sync page, Requirement: Sync page on the fingerprint, Requirement: Sync through the app, Scenario: A planned todo reaches the CLI with its title, date and times, Scenario: Backlog and draft-sprint todos with a day get events (+35 more)

### Community 76 - "4. Rituals"
Cohesion: 0.40
Nodes (5): 4.1 Weekly sprint lifecycle, 4.2 Planning flow (`/sprint/plan`), 4.3 Review flow (`/sprint/review`), 4.4 Onboarding (`/welcome`), 4. Rituals

### Community 77 - "recurring.ts"
Cohesion: 0.13
Nodes (31): Recurring Rules Become Weekly Series, archivedRuleIds(), byTime(), calendarMonth(), DueTodo, projectionStart(), Row, classRooms() (+23 more)

### Community 78 - "aspects/+page.svelte"
Cohesion: 0.09
Nodes (20): { data }, deleting, dragEnd(), dragging, drop, dropOn(), editing, error (+12 more)

### Community 79 - "markdown.ts"
Cohesion: 0.31
Nodes (7): Markdown rendering, decodeEntities(), escapeHtml(), marked, NAMED, renderMarkdown(), safeHref()

### Community 80 - "project-detail.test.ts"
Cohesion: 0.08
Nodes (15): Confirm, CONFIRMS, expectConfirm(), focusAt(), staysInside(), trapsAndReturns(), LINKS, open() (+7 more)

### Community 81 - "proton-sync Specification"
Cohesion: 0.09
Nodes (23): Diff Reconciliation, Due Bundles Follow Their Todos, Edits Follow the Todo, Europe/Berlin Time Zone, Event Content Hash, Fake Proton CLI (scripts/fake-proton.mjs), First-Run Backfill, Pass Scheduling (30 s debounce, 5 min tick, Sync now) (+15 more)

### Community 82 - "Todos Form Actions"
Cohesion: 0.25
Nodes (9): permissions, permissions, permissions, actions, attestations, contents, id-token, packages (+1 more)

### Community 83 - "steps"
Cohesion: 0.33
Nodes (9): steps, GH_TOKEN, steps, env, id, name, run, uses (+1 more)

### Community 84 - "motion.ts"
Cohesion: 0.19
Nodes (15): arrive(), ghost(), leave(), MOVE_MS, ms(), NAV_MS, RAIL_IN_MS, RAIL_OUT_MS (+7 more)

### Community 85 - "todo-utils.ts"
Cohesion: 0.33
Nodes (3): 8. Behavioral data-* allow-list, shownDay(), Status

### Community 86 - "Project Detail Page"
Cohesion: 0.25
Nodes (7): context, rules, design, proposal, specs, tasks, schema

### Community 87 - "DeleteAspectDialog.svelte"
Cohesion: 0.14
Nodes (10): {
		aspect,
		usage,
		targets,
		onclose
	}, aspect, targets, confirmLabel, error, form, message, ruleNote (+2 more)

### Community 88 - "Requirement: Calendar layouts"
Cohesion: 0.06
Nodes (32): due(), MODIFIED Requirements, Requirement: Calendar entries, Requirement: Calendar layouts, Requirement: Calendar on the fingerprint, Scenario: Backlog, sprint and planned todos count, Scenario: Busy day and empty day, Scenario: Calendar entries open the editor or their link (+24 more)

### Community 89 - "Sprint Views E2E"
Cohesion: 0.19
Nodes (8): ASPECTS, CLASS, CLASS_TODOS, markRevised(), revised(), revisedRow(), seedClass(), todoGroup()

### Community 90 - "it-projects Specification"
Cohesion: 0.22
Nodes (9): Create a Project, Delete a Project, Linked Todos on the Project (Open/Planned/Done), IT Project Data Model (Migration 2), Project Markdown Notes, Project Status Pill (backlog/active/paused/implemented), Projects Overview (/projects), it-projects Specification (+1 more)

### Community 91 - "lib/projects.ts"
Cohesion: 0.29
Nodes (5): OVERVIEW_GROUPS, PROJECT_MESSAGES, PROJECT_STATUSES, STATUS_LABELS, ProjectStatus

### Community 92 - "with"
Cohesion: 0.08
Nodes (23): PORT, jobs, nightly-e2e, name, env, name, runs-on, steps (+15 more)

### Community 93 - "nav.ts"
Cohesion: 0.15
Nodes (19): /recurring, Shared todo behavior (appears on Today, Sprint, Backlog, Plan, Review), formatCount(), isCurrent(), isMoreCurrent(), menuNav, NavCount, navCount() (+11 more)

### Community 94 - "aspect-page.test.ts"
Cohesion: 0.19
Nodes (7): ASPECTS, RUNNING, aspectRow(), expectTile(), openDelete(), openEdit(), ASPECT_ICONS

### Community 95 - "projects/[id]/+page.svelte"
Cohesion: 0.09
Nodes (19): aspects, confirming, { data }, deleteForm, deleting, editing, failure, groups (+11 more)

### Community 96 - "today.test.ts"
Cohesion: 0.20
Nodes (6): ACTIVE, addForm(), ASPECTS, PROMPT_HREFS, PROMPT_LINKS, quickAdd()

### Community 97 - "server/calendar.test.ts"
Cohesion: 0.31
Nodes (7): CalendarEntry, insert(), rule(), semester(), sprint(), todo(), uniClass()

### Community 98 - "Journey E2E"
Cohesion: 0.40
Nodes (5): name, outputs, runs-on, check-tag, ci-run-id

### Community 99 - "e2e-tags.test.ts"
Cohesion: 0.13
Nodes (18): Block, blockEnd(), Found, Listed, listed, loopSizes(), narrowViewport(), nightlyExcluded (+10 more)

### Community 100 - "Field.svelte"
Cohesion: 0.09
Nodes (17): describedby, {
		label,
		value = $bindable(''),
		hint,
		error,
		variant = 'pill',
		type = 'text',
		prefix,
		suffix,
		hideLabel = false,
		multiline = false,
		rows = 2,
		id = uid,
		...rest
	}, Props, uid, description, name, repoUrl, tags (+9 more)

### Community 101 - "Design System: Design fingerprint"
Cohesion: 0.10
Nodes (20): Accent: one per app, Accessibility, Colors, Components, Design System: Design fingerprint, Do:, Do's and Don'ts, Don't: (+12 more)

### Community 102 - "Requirement: Desktop top bar"
Cohesion: 0.10
Nodes (20): MODIFIED Requirements, Requirement: Desktop top bar, Requirement: Every screen fits narrow phones, Requirement: More hub on the phone, Requirement: Phone pill bar, Scenario: Active tab is marked on the phone, Scenario: Counts of 100 or more read 99+, Scenario: Current route is marked in the top bar (+12 more)

### Community 103 - "scripts/contract-copy.test.ts"
Cohesion: 0.12
Nodes (14): contract, NOT_LITERAL, section7, source, targets, walk(), full, lang (+6 more)

### Community 104 - "check-slop.mjs"
Cohesion: 0.11
Nodes (14): args, banned, bannedPath, baselineFlag, checkDecl(), explicitBanned, files, NAMED (+6 more)

### Community 105 - "plan/+page.svelte"
Cohesion: 0.11
Nodes (13): aspect, canDrag, emptyDraft, count, { data, form }, drop, empty, ERRORS (+5 more)

### Community 106 - "Requirement: E2E projects and isolation"
Cohesion: 0.11
Nodes (18): Requirement: E2E projects and isolation, Scenario: A phone-dependent test without a tag fails the guard, Scenario: A replacement worker starts on its own port, Scenario: A request-only test runs on desktop, Scenario: A stale worker database is removed, Scenario: A taken port is refused, Scenario: A test tagged phone and both fails the guard, Scenario: App is hydrated before tests interact (+10 more)

### Community 107 - "pill"
Cohesion: 0.33
Nodes (5): pill(), edges(), place(), { view, onselect }, VIEWS

### Community 108 - "sync/+page.svelte"
Cohesion: 0.11
Nodes (14): attention, busy, command, layout, status, copied, { data }, errorOpen (+6 more)

### Community 110 - "Requirement: Time slot rules"
Cohesion: 0.18
Nodes (10): Requirement: Time slot rules, Scenario: Add time and the length shortcuts set the end, Scenario: Clearing the start clears the end in the editor, Scenario: Creating with a bad slot or a past day stores nothing, Scenario: Creating with a slot but no day drops the slot, Scenario: Invalid slot is refused on save, Scenario: Moving the start keeps the length, Scenario: Slot labels (+2 more)

### Community 112 - "welcome/+page.svelte"
Cohesion: 0.11
Nodes (14): color, { data, form }, edited, formError, icon, label, n, NAME_ERRORS (+6 more)

### Community 113 - "Design fingerprint: reference"
Cohesion: 0.12
Nodes (16): Accessibility, App icons, Composition tokens (`tokens.css`, "Composition (layout.css)"), Design fingerprint: reference, Elevation and glass, How apps consume it, Icons, Kept out (+8 more)

### Community 114 - "seed"
Cohesion: 0.12
Nodes (11): SPRINT, seed(), ASPECTS, SPRINT, ASPECTS, SPRINT, seedRunning(), editor() (+3 more)

### Community 115 - "ClassForm.svelte"
Cohesion: 0.12
Nodes (16): { cls, error }, color, ects, examAt, examDate, examRoom, examTime, grade (+8 more)

### Community 116 - "review/+page.svelte"
Cohesion: 0.12
Nodes (13): all, closeError, closeLabel, counts, { data, form }, decisionOf(), decisions, KINDS (+5 more)

### Community 117 - "fixtures.ts"
Cohesion: 0.13
Nodes (20): dataBeforeBoot, Server, test, waitForHydration(), calm(), createAspect(), runtimePort(), runtimeUrl() (+12 more)

### Community 118 - "Requirement: Sprint review screen on the fingerprint"
Cohesion: 0.12
Nodes (15): MODIFIED Requirements, Requirement: Sprint plan screen on the fingerprint, Requirement: Sprint review screen on the fingerprint, Scenario: A refused close shows its alert next to the close action, Scenario: All done closes in one tap, Scenario: Close label follows the decisions, Scenario: Due this week suggestions can be unmarked, Scenario: Empty backlog and many items in the plan (+7 more)

### Community 119 - "projects/+page.svelte"
Cohesion: 0.12
Nodes (12): active, adding, changing, { data }, failure, groups, implemented, itAspect (+4 more)

### Community 120 - "todos/+page.server.ts"
Cohesion: 0.18
Nodes (11): actions, classType(), num(), optionalDate(), optionalId(), optionalText(), target(), classTodo() (+3 more)

### Community 121 - "MODIFIED Requirements"
Cohesion: 0.13
Nodes (15): MODIFIED Requirements, Requirement: Accessibility floor, Requirement: Aspect colours on fingerprint tokens, Requirement: Contract states and English copy, Requirement: Spec-named tests survive the redesign, Scenario: A row title only takes clicks inside its own row, Scenario: A tagged or moved test still counts, Scenario: Contract strings stay (+7 more)

### Community 123 - "backlog/+page.svelte"
Cohesion: 0.14
Nodes (10): addAspectId, addError, closed, { data }, groups, isOpen(), planned, selected (+2 more)

### Community 124 - "ref_node_child_process"
Cohesion: 0.21
Nodes (6): walk(), convert(), decode(), main(), merge(), run()

### Community 125 - "WeekView.svelte"
Cohesion: 0.20
Nodes (11): reloadAfterMove(), chosen, dayOf(), moved, moveToDay(), onDay(), open(), shown (+3 more)

### Community 126 - "calendar/+page.svelte"
Cohesion: 0.14
Nodes (10): { data }, due, dueCount, entries, month, monthLabel, monthName, picked (+2 more)

### Community 127 - "MODIFIED Requirements"
Cohesion: 0.15
Nodes (12): MODIFIED Requirements, Requirement: Family press and overlay motion, Requirement: Moves travel to their new place, Requirement: Navigation cross-fades, Scenario: Moves look like they travel, Scenario: Navigation without View Transitions is instant, Scenario: Press feedback feels native on the phone, Scenario: Reduced motion moves instantly (+4 more)

### Community 128 - "Requirement: Shared dialogs, menus, toast and error pages"
Cohesion: 0.20
Nodes (12): Primitives, main(), marked(), menu(), openMore(), Requirement: Shared dialogs, menus, toast and error pages, Scenario: Confirmation dialogs keep their copy, Scenario: Every dialog traps focus and returns it (+4 more)

### Community 129 - "Gate-1 decisions (16 decisions by Rue, with type)"
Cohesion: 0.17
Nodes (12): /aspects, `/backlog`, `/welcome`, Decision 11: plain-http 403 is a README deployment requirement, no in-app warning, Decision 15: accessible three-state status on every todo presentation, data-status dropped, Decision 1: project statuses stay five (incl. in_progress), Decision 2: /welcome presets that already exist are disabled and marked existing, Decision 4: /backlog?aspect non-numeric shows empty filtered list (+4 more)

### Community 130 - "sheet/Sheet.svelte"
Cohesion: 0.20
Nodes (9): Buttons, dialog(), form(), closing, finish(), { open = $bindable(false), title, kicker, mode = 'sheet', closeLabel = 'Close', onclose, children, actions }, openers, Props (+1 more)

### Community 131 - "Components"
Cohesion: 0.20
Nodes (11): Cards, rows, toasts, Components, Fields, Menu, Screen skeleton, Signature parts, Type, Typography (+3 more)

### Community 132 - "todos"
Cohesion: 0.20
Nodes (10): todos(), U5: aspects, backlog, recurring and todos, Proof lines (S13), Scenarios, Disposition, Handover, Ledger U5: aspects, backlog, recurring and todos, Scenarios (+2 more)

### Community 133 - "Scope: ci-test-overhaul (rollout)"
Cohesion: 0.18
Nodes (10): Codebase touchpoints (explorers, origin/main 2026-12-09), Decisions, Done when, Flows, Model (pilot, confirmed by Rue: "reuse its decisions"), Non-goals, Problem, Risks (+2 more)

### Community 134 - "TopBar.svelte"
Cohesion: 0.18
Nodes (8): aspectPath, lists, menu, nav, needs, shown, uid, url

### Community 135 - "quick-add.svelte.ts"
Cohesion: 0.29
Nodes (8): closeQuickAdd(), contexts, isQuickAddOpen(), open, openQuickAdd(), QuickAddContext, quickAddContext(), setQuickAddContext()

### Community 136 - "Ledger U7: Shell, navigation, motion cuts and the layout smoke"
Cohesion: 0.22
Nodes (9): expectNotFound(), Coverage, Decisions (7.2), Decisions (7.3), Handover, Ledger U7: Shell, navigation, motion cuts and the layout smoke, Rows, Split-off (+1 more)

### Community 137 - "proposal.md"
Cohesion: 0.20
Nodes (9): Appetite, Capabilities, Done criteria, Impact, Modified Capabilities, New Capabilities, Non-Goals, What Changes (+1 more)

### Community 138 - "ADDED Requirements"
Cohesion: 0.20
Nodes (9): ADDED Requirements, MODIFIED Requirements, Requirement: Harness declaration, Requirement: Tests at the lowest tier, Scenario: A replaced e2e file is deleted only after its replacement covers it, Scenario: Every scenario of the change names a passing test, Scenario: Harness declares the e2e paragraph, Scenario: Journeys stay end to end (+1 more)

### Community 139 - "component.ts"
Cohesion: 0.24
Nodes (6): vitest-browser-svelte@^3.1.0, vitest-browser-svelte, appPage, forms, { freshPage }, navigation

### Community 140 - "uni/+page.svelte"
Cohesion: 0.20
Nodes (8): adding, archivedOpen, average, changing, { data }, empty, prompting, uniAspect

### Community 141 - "calendar"
Cohesion: 0.33
Nodes (8): U6: Uni, projects, calendar and Proton sync, Coverage, Decisions (6.1), Handover, Ledger U6: Uni, projects, calendar and Proton sync, Scenarios, calendar(), copyCommand()

### Community 142 - "design.md"
Cohesion: 0.22
Nodes (8): Context, Decisions, Goals / Non-Goals, Migration Plan, Open Questions, Post-merge checklist, Risks / Trade-offs, S11 spike result

### Community 143 - "Requirement: Backlog on the fingerprint"
Cohesion: 0.22
Nodes (8): MODIFIED Requirements, Requirement: Backlog on the fingerprint, Scenario: Add to sprint stays on the row, Plan a day is in its menu, Scenario: Aspect filter narrows the backlog, Scenario: Aspect groups collapse, Scenario: Backlog empty and filtered-empty copy, Scenario: Many aspects and long titles stay in the backlog layout, Scenario: Planning a day inside the week pulls into the sprint

### Community 144 - "welcome/+page.server.ts"
Cohesion: 0.25
Nodes (4): actions, load(), takenNames(), db

### Community 145 - "Ledger U4: Sprint, planning and Today"
Cohesion: 0.25
Nodes (7): Baselines (4.1), Coverage, Handover, Ledger U4: Sprint, planning and Today, Split-off, Test decisions (4.1), Tests without a scenario

### Community 146 - "Requirement: Coverage evidence"
Cohesion: 0.25
Nodes (8): Requirement: Coverage evidence, Scenario: Coverage baselines are path-independent, Scenario: Coverage diff names lines lost by a replacement, Scenario: Coverage is not a CI gate, Scenario: E2E client coverage comes from a sourcemapped measurement build, Scenario: Raw Chromium coverage maps to source files, Scenario: The release build carries no sourcemaps, Scenario: Unit and component coverage per file

### Community 147 - "tasks.md"
Cohesion: 0.25
Nodes (7): 2. CI check name, failure report, nightly workflow, release runbook, 3. Spike: component tier, coverage tooling, unit-test timeouts, 4. Sprint, planning and Today, 5. Aspects, backlog, recurring and todos, 6. Uni, projects, calendar and Proton sync, 7. Shell, navigation, motion cuts and the layout smoke, 8. Coverage report, docs and release 0.11.1

### Community 148 - "PillBar.svelte"
Cohesion: 0.25
Nodes (5): icons, nav, needs, tabs, url

### Community 151 - "cue.ts"
Cohesion: 0.33
Nodes (6): Phone dock, scrolled bar, detail actions, hideOnType(), NOT_TEXT, scrolled(), typing(), vfade()

### Community 152 - "Coverage report: replaced e2e files"
Cohesion: 0.29
Nodes (6): Coverage report: replaced e2e files, Run time, before and after, S10 cuts: CSS, geometry and motion, Scenarios left with weaker proof, for Gate 2, U4: sprint, planning and Today, U7: shell, navigation, motion cuts and the layout smoke

### Community 153 - "flow.yaml"
Cohesion: 0.29
Nodes (6): base, gate0, gate1, learnings, track, triage

### Community 154 - "Requirement: Harness commands"
Cohesion: 0.29
Nodes (7): Requirement: Harness commands, Scenario: Built app serves a page in e2e, Scenario: Dev server serves the app, Scenario: e2e runs against an unpacked artifact, Scenario: Slow unit tests carry their own timeout, Scenario: Unit suite opens node:sqlite, Scenario: Unit tests under scripts run in proof

### Community 155 - "design-direction/spec.md"
Cohesion: 0.29
Nodes (6): ADDED Requirements, REMOVED Requirements, Requirement: Chrome text must not select, Requirement: Layout and accessibility smoke, Scenario: Core pages do not scroll sideways, Scenario: Core pages have no serious accessibility violations

### Community 156 - "Requirement: Version 0.11.1"
Cohesion: 0.29
Nodes (6): ADDED Requirements, REMOVED Requirements, Requirement: Version 0.11.0, Requirement: Version 0.11.1, Scenario: Package and lockfile carry 0.11.1, Scenario: Release v0.11.1 published

### Community 157 - "Navigation Cross-Fades (View Transitions API)"
Cohesion: 0.33
Nodes (7): Project Screens Keep Existing Motion, Moves Travel to Their New Place (FLIP/crossfade 200 ms), Navigation Cross-Fades (View Transitions API), prefers-reduced-motion, motion Specification, Add to the Sprint from the Rail, Uni Screens Keep Existing Motion

### Community 158 - "Toast.svelte"
Cohesion: 0.33
Nodes (3): {
		message,
		actionLabel,
		onaction,
		ontimeout,
		duration = 5000
	}, resume(), start()

### Community 159 - "Colour tokens"
Cohesion: 0.33
Nodes (6): Accent sets, Colour tokens, Content palettes (not UI colour), Ink, edges and states, Surfaces, World sets (2.1.0)

### Community 160 - "Release"
Cohesion: 0.33
Nodes (5): CI checks and runners, Cutting a release, Post-merge checklist, Release, The `main` ruleset

### Community 161 - "Requirement: Recurring screen on the fingerprint"
Cohesion: 0.33
Nodes (5): MODIFIED Requirements, Requirement: Recurring screen on the fingerprint, Scenario: Class field only for the Uni aspect, Scenario: Long checklist template stays usable, Scenario: No rules shows the empty copy

### Community 162 - "menu/+page.svelte"
Cohesion: 0.33
Nodes (5): { data }, lists, nav, needs, syncText

### Community 163 - "Requirement: Component tests"
Cohesion: 0.40
Nodes (5): Requirement: Component tests, Scenario: A component that imports app modules renders with mocks, Scenario: A Svelte transition completes in a component test, Scenario: Component tests run in Chromium in proof, Scenario: The component project stays under a minute

### Community 164 - "Requirement: E2E failure diagnosis"
Cohesion: 0.40
Nodes (5): Requirement: E2E failure diagnosis, Scenario: A test red twice stays red, Scenario: A test that passes on retry is flaky, not red, Scenario: CI retries a failing e2e test once, Scenario: Local e2e runs do not retry

### Community 165 - "Today View (default landing screen)"
Cohesion: 0.40
Nodes (5): Sprint Summary Header, Overdue Group, today Specification, Today Summary Header, Today View (default landing screen)

### Community 168 - "Requirement: Test tags and tiers"
Cohesion: 0.50
Nodes (4): Requirement: Test tags and tiers, Scenario: A test tagged smoke and nightly fails the guard, Scenario: Critical journeys are tagged smoke, Scenario: Long matrix tests are tagged nightly

### Community 169 - "Design Brief (design/brief.md)"
Cohesion: 0.50
Nodes (4): C24 (design reference, not on Mobbin), Design Brief (design/brief.md), Mobbin, Proton (design reference)

## Knowledge Gaps
- **52 isolated node(s):** `$app/tsconfig`, `Aspect Cards on Wide Screens`, `First-Run Onboarding (aspect presets)`, `SvelteKit App HTML Shell`, `Node Version Declared (engines.node >=22.5 for node:sqlite)` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1770 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `todos.ts`, `server/aspects.test.ts`, `ref_lib`, `aspect-style.ts`, `sprints.ts`, `server/uni.test.ts`, `quick-add.svelte.ts`, `reconciler.test.ts`, `component.ts`, `Todo Fields and Date Formatting`, `welcome/+page.server.ts`, `Proton E2E Tests`, `Requirement: CI gate on every change to main`, `desired.test.ts`, `aspects/+page.server.ts`, `Proton Sync Worker`, `Proton Sync Journey Tests`, `recurring/+page.server.ts`, `Toast.svelte`, `server/projects.ts`, `sprint/+page.svelte`, `ref_node_fs`, `vite.config.ts`, `lib/uni.ts`, `devDependencies`, `slot.ts`, `(app)/page.server.test.ts`, `package.json`, `UniAspectPrompt.svelte`, `recurring.ts`, `markdown.ts`, `DeleteAspectDialog.svelte`, `nav.ts`, `server/calendar.test.ts`, `e2e-tags.test.ts`, `scripts/contract-copy.test.ts`, `plan/+page.svelte`, `sync/+page.svelte`, `fixtures.ts`, `todos/+page.server.ts`, `aspect-filter.ts`, `ref_node_child_process`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `reset()` (e.g. with `Harness` and `Learnings`) actually correct?**
  _`reset()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$app/tsconfig`, `Aspect Cards on Wide Screens`, `First-Run Onboarding (aspect presets)` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `todos.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1166429587482219 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `svelte` to `sheet/Sheet.svelte`, `aspect-style.ts`, `QuickAdd.svelte`, `TodoRow.svelte`, `CI Gate Workflow`, `BoardView.svelte`, `sprint/+page.svelte`, `SemesterCard.svelte`, `devDependencies`, `TodoFields.svelte`, `ref_app`, `(app)/+page.svelte`, `Week and Date Math`, `package.json`, `classes/[id]/+page.svelte`, `UniAspectPrompt.svelte`, `$lib`, `aspects/[id]/+page.svelte`, `aspects/+page.svelte`, `motion.ts`, `projects/[id]/+page.svelte`, `Field.svelte`, `plan/+page.svelte`, `welcome/+page.svelte`, `backlog/+page.svelte`, `WeekView.svelte`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `server/aspects.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `setDay()` connect `setDay` to `todos.ts`, `todos`, `Requirement: Planned date and time slot`, `sprints.ts`, `ref_node_fs`, `Requirement: Planned todos become events`, `Todo Fields and Date Formatting`, `Requirement: Time slot rules`, `proton-sync Specification`, `Proton E2E Tests`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._