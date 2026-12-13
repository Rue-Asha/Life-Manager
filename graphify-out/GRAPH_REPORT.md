# Graph Report - ci-overhaul  (2026-12-13)

## Corpus Check
- 329 files · ~287,485 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: .css 12, .woff2 6, (none) 4)

## Summary
- 2685 nodes · 5204 edges · 156 communities (136 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 114 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a45fdc2a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- todos.ts
- server/aspects.test.ts
- Requirement: Releases are published only from matching tags
- ClassForm.svelte
- Proton Sync Change and Runtime Specs
- sprints.ts
- Life-Manager: Functional Contract
- server/uni.test.ts
- Requirement: CI gate on every change to main
- svelte
- reconciler.ts
- ref_types
- QuickAdd.svelte
- Todo Fields and Date Formatting
- Todos Service
- todoRow
- release.test.ts
- steps
- TodoRow.svelte
- Proton E2E Tests
- e2e/calendar.test.ts
- RuleForm.component.test.ts
- desired.test.ts
- CI Gate Workflow
- proton-sync Specification
- Proton Sync Journey Tests
- ref_app
- Fake Proton CLI
- proton/types.ts
- Semester Sections and Archive
- sprint/+page.svelte
- server/projects.ts
- Desired State and Calendar Month
- sprint-views Specification
- reconciler.test.ts
- Recurring Rule Form
- @playwright/test
- MODIFIED Requirements
- ref_node_sqlite
- vite.config.ts
- SemesterCard.svelte
- 5. Routes
- lib/uni.ts
- devDependencies
- TodoFields.svelte
- $app
- (app)/+page.svelte
- e2e/uni.test.ts
- runtime.test.ts
- slot.ts
- Uni Paging Helpers
- @sveltejs/kit
- workflows.test.ts
- proton-sync.test.ts
- uni-hub Specification
- (app)/page.server.test.ts
- ref_node_fs
- Week and Date Math
- package.json
- Banned patterns
- Aspects Page
- Sprint Page
- Uni Sprint Todos E2E
- scripts
- classes/[id]/+page.svelte
- todos Specification
- setClock
- UniAspectPrompt.svelte
- Layout and Motion
- aspects-states.test.ts
- todo-planning.test.ts
- ref_lib
- Todos Spec and Aspect Links
- jobs
- aspects/[id]/+page.svelte
- Product
- 4. Rituals
- recurring.ts
- aspects/+page.svelte
- markdown.ts
- project-detail.test.ts
- sprint-lifecycle Specification
- publish
- steps
- motion.ts
- todo-utils.ts
- Project Detail Page
- DeleteAspectDialog.svelte
- ci-pipeline/spec.md
- Sprint Views E2E
- it-projects Specification
- lib/projects.ts
- nightly-e2e
- nav.ts
- seed
- projects/[id]/+page.svelte
- today.test.ts
- e2e-config.test.ts
- proposal.md
- e2e-tags.test.ts
- Field.svelte
- Design System: Design fingerprint
- Requirement: CI is a required merge check
- scripts/contract-copy.test.ts
- check-slop.mjs
- plan/+page.svelte
- spec-tests.test.ts
- plan-actions.server.test.ts
- sync/+page.svelte
- app.d.ts
- Todo Planning E2E
- build
- Design fingerprint: reference
- Requirement: Nightly e2e workflow
- copy.test.ts
- review/+page.svelte
- helpers.ts
- coverage-diff.mjs
- projects/+page.svelte
- todos/+page.server.ts
- todos/page.server.test.ts
- aspect-filter.ts
- backlog/+page.svelte
- ref_node_child_process
- WeekView.svelte
- calendar/+page.svelte
- Do's and Don'ts
- Primitives
- 3. Entities
- sheet/Sheet.svelte
- Components
- Requirement: CI cancels superseded PR runs
- smoke.sh
- TopBar.svelte
- quick-add.svelte.ts
- welcome/+page.server.ts
- proton/+server.ts
- typescript@^6.0.3
- vitest
- uni/+page.svelte
- vite@^8.3.6
- vitest-browser-svelte
- @vitest/coverage-v8@^5.1.0
- welcome/page.server.test.ts
- check-tag.sh
- aspects/+page.server.ts
- recurring/+page.server.ts
- Navigation Cross-Fades (View Transitions API)
- Colour tokens
- Release
- Today View (default landing screen)
- classes/[id]/+page.server.ts
- uni/+page.server.ts
- self-hosted-runner

## God Nodes (most connected - your core abstractions)
1. `test` - 73 edges
2. `seed()` - 68 edges
3. `reset()` - 67 edges
4. `vitest` - 61 edges
5. `setClock()` - 57 edges
6. `svelte` - 47 edges
7. `todoRow()` - 42 edges
8. `@playwright/test` - 41 edges
9. `todoRows()` - 31 edges
10. `Banned patterns` - 26 edges

## Surprising Connections (you probably didn't know these)
- `/healthz` --references--> `ok()`  [INFERRED]
  docs/functional-contract.md → src/lib/server/proton/sync.test.ts
- `Offline / runtime facts` --references--> `ok()`  [INFERRED]
  docs/functional-contract.md → src/lib/server/proton/sync.test.ts
- `/uni/classes/[id]` --references--> `today()`  [INFERRED]
  docs/functional-contract.md → src/lib/server/clock.ts
- `3.3 Calendar items and Proton sync items` --references--> `calendarMonth()`  [INFERRED]
  docs/functional-contract.md → src/lib/server/calendar.ts
- `Harness` --references--> `setClock()`  [INFERRED]
  AGENTS.md → e2e/helpers.ts

## Import Cycles
- 2-file cycle: `src/lib/server/sprints.ts -> src/lib/server/uni.ts -> src/lib/server/sprints.ts`
- 2-file cycle: `src/lib/server/recurring.ts -> src/lib/server/uni.ts -> src/lib/server/recurring.ts`
- 2-file cycle: `src/lib/server/recurring.ts -> src/lib/server/sprints.ts -> src/lib/server/recurring.ts`
- 2-file cycle: `e2e/fixtures.ts -> e2e/helpers.ts -> e2e/fixtures.ts`
- 3-file cycle: `src/lib/server/sprints.ts -> src/lib/server/todos.ts -> src/lib/server/uni.ts -> src/lib/server/sprints.ts`
- 3-file cycle: `src/lib/server/recurring.ts -> src/lib/server/uni.ts -> src/lib/server/sprints.ts -> src/lib/server/recurring.ts`
- 3-file cycle: `src/lib/server/recurring.ts -> src/lib/server/sprints.ts -> src/lib/server/uni.ts -> src/lib/server/recurring.ts`
- 3-file cycle: `src/lib/server/projects.ts -> src/lib/server/sprints.ts -> src/lib/server/todos.ts -> src/lib/server/projects.ts`
- 4-file cycle: `src/lib/server/recurring.ts -> src/lib/server/sprints.ts -> src/lib/server/todos.ts -> src/lib/server/uni.ts -> src/lib/server/recurring.ts`

## Hyperedges (group relationships)
- **Human Taste Gates Before UI** — openspec_specs_design_direction_spec_approval_before_feature_ui, openspec_specs_design_direction_spec_projects_mockup, openspec_specs_design_direction_spec_uni_mockup, openspec_specs_design_direction_spec_cohesive_look_mockup [EXTRACTED 1.00]
- **OpenSpec change lifecycle (explore, propose, apply, sync, archive)** — _claude_skills_openspec_explore_skill_openspec_explore, _claude_skills_openspec_propose_skill_openspec_propose, _claude_skills_openspec_apply_change_skill_openspec_apply_change, _claude_skills_openspec_sync_specs_skill_openspec_sync_specs, _claude_skills_openspec_archive_change_skill_openspec_archive_change [EXTRACTED 1.00]
- **Proton Sync Reconciliation Flow** — openspec_specs_proton_sync_spec_diff_reconciliation, openspec_specs_proton_sync_spec_pass_scheduling, openspec_specs_proton_sync_spec_cli_call_discipline, openspec_specs_proton_sync_spec_sync_state_storage, openspec_specs_proton_sync_spec_one_calendar_per_aspect [EXTRACTED 1.00]
- **Aspect-Bound Link Settings (IT project / Uni class)** — openspec_specs_it_projects_spec_it_aspect_setting, openspec_specs_uni_hub_spec_uni_aspect_setting, openspec_specs_todos_spec_project_link_follows_aspect, openspec_specs_todos_spec_class_link_follows_aspect [INFERRED 0.85]

## Communities (156 total, 20 thin omitted)

### Community 0 - "todos.ts"
Cohesion: 0.11
Nodes (35): Edits Follow the Todo, Slot Data Model (Migration 5: start_time/end_time), inWeek(), Landing, landing(), sprintOf(), SprintRow, addChecklistItem() (+27 more)

### Community 1 - "server/aspects.test.ts"
Cohesion: 0.21
Nodes (18): Create and Edit Aspects (unique name, fixed palette and icons), Delete Aspects (move todos and rules to target), One Proton Calendar per Aspect, aspectUsage(), countAspects(), createAspect(), deleteAspect(), getAspect() (+10 more)

### Community 2 - "Requirement: Releases are published only from matching tags"
Cohesion: 0.10
Nodes (19): ADDED Requirements, MODIFIED Requirements, REMOVED Requirements, Requirement: Releases are published only from matching tags, Requirement: The tarball is smoke-tested before anything is published, Requirement: Version 0.11.1, Requirement: Version 0.11.2, Scenario: A booting tarball passes the smoke (+11 more)

### Community 3 - "ClassForm.svelte"
Cohesion: 0.06
Nodes (34): tokens, ASPECT_COLORS, AspectColor, AspectIcon, PRESET_ASPECTS, ASPECT_ERRORS, chosenColor, chosenIcon (+26 more)

### Community 4 - "Proton Sync Change and Runtime Specs"
Cohesion: 0.09
Nodes (25): OPSX: Apply command, OPSX: Archive command, OPSX: Explore command, OPSX: Propose command, OPSX: Sync command, openspec-apply-change skill, Workspace-planning guard (actionContext.mode), Dated archive move (changesDir/archive/YYYY-MM-DD-<name>) (+17 more)

### Community 5 - "sprints.ts"
Cohesion: 0.12
Nodes (33): `/todos`, Unplanned and Deleted Todos Lose Their Event, Planned Todos Join Their Week's Sprint, Aspect Progress in Group Headers, addToActiveSprint(), aspectProgress(), blockedBy(), DECISIONS (+25 more)

### Community 6 - "Life-Manager: Functional Contract"
Cohesion: 0.25
Nodes (7): 10. Graph notes, 11. Open questions for Rue, 1. Purpose and usage context, 2. Jobs to be done, 7. Copy list, 9. Route coverage check, Life-Manager: Functional Contract

### Community 7 - "server/uni.test.ts"
Cohesion: 0.09
Nodes (41): /uni, Done Todos Keep Event with Check Mark, Exams Become Events in the Uni Calendar, Archive a Semester (read-only), archiveSemester(), classCounts(), ClassRow, classRules() (+33 more)

### Community 8 - "Requirement: CI gate on every change to main"
Cohesion: 0.12
Nodes (16): Requirement: CI gate on every change to main, Scenario: A clean PR, Scenario: A failed run uploads the report and traces, Scenario: A red CI run has a downloadable trace, Scenario: CI pins its e2e port, Scenario: CI triggers on pull requests only, Scenario: Dependabot PRs re-run on the new check, Scenario: Gate builds once (+8 more)

### Community 9 - "svelte"
Cohesion: 0.06
Nodes (30): svelte, dark, inert, Props, {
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
	}, Props, { title, body, heading = 'h2', action }, ariaCurrent (+22 more)

### Community 10 - "reconciler.ts"
Cohesion: 0.17
Nodes (16): PROTON_COLORS, Abort, expectOk(), Failure, frozen(), pendingCount(), readRow(), readRows() (+8 more)

### Community 11 - "ref_types"
Cohesion: 0.12
Nodes (4): actions, VIEWS, actions, stamp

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
Nodes (24): readConfig(), runPass(), forgetHashes(), PassOutcome, ProtonConfig, Runner, block(), configureWorker() (+16 more)

### Community 14 - "Todos Service"
Cohesion: 0.07
Nodes (28): AddToSprintError, AspectInput, AspectProgress, ChecklistItem, ClassInput, ClassLink, ClassSummary, ClassTodos (+20 more)

### Community 15 - "todoRow"
Cohesion: 0.09
Nodes (39): ASPECTS, aspectGroup(), dayColumn(), todoRow(), todoRows(), todoTitles(), day(), expectAspectPage() (+31 more)

### Community 16 - "release.test.ts"
Cohesion: 0.18
Nodes (9): checkTag, fixture(), freePort(), git(), record(), root, runSmoke(), serving() (+1 more)

### Community 17 - "steps"
Cohesion: 0.07
Nodes (28): env, name, runs-on, steps, PORT, runner, jobs, build-and-test (+20 more)

### Community 18 - "TodoRow.svelte"
Cohesion: 0.04
Nodes (53): menu, MenuItem, {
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
	}, open, place_, pop (+45 more)

### Community 19 - "Proton E2E Tests"
Cohesion: 0.15
Nodes (17): aspect(), classInput(), kinds(), klass(), ok(), ops(), pass(), plan() (+9 more)

### Community 20 - "e2e/calendar.test.ts"
Cohesion: 0.07
Nodes (10): exam, HEALTH, UNI, withExam, HEALTH, JOB, calendarCell(), dayListEntries() (+2 more)

### Community 21 - "RuleForm.component.test.ts"
Cohesion: 0.33
Nodes (3): Scenario: A green run uploads no report, aspects, failure()

### Community 22 - "desired.test.ts"
Cohesion: 0.27
Nodes (7): insert(), rule(), semester(), sprint(), todo(), uniClass(), DesiredItem

### Community 23 - "CI Gate Workflow"
Cohesion: 0.07
Nodes (25): aspectId, classId, confirming, deleteForm, dueDate, editForm, endTime, error (+17 more)

### Community 24 - "proton-sync Specification"
Cohesion: 0.06
Nodes (48): Environment Configuration, Harness Commands (proof, proof:full, package, dev), Health Check (GET /healthz), Node Version Declared (engines.node >=22.5 for node:sqlite), Persistence Across Restarts (SQLite file), Setup README Requirement, app-runtime Specification, Calendar Entries (+40 more)

### Community 25 - "Proton Sync Journey Tests"
Cohesion: 0.26
Nodes (10): CHILD_ENV, createRunner(), errorLine(), exec(), specFlags(), calendar(), FAKE, run() (+2 more)

### Community 26 - "ref_app"
Cohesion: 0.09
Nodes (15): {
		backlog,
		aspects,
		progress = {},
		canAdd,
		addAction,
		addLabel = 'Add to sprint',
		onadd,
		onreturn
	}, collapsed, failure, groups, matches, query, uid, moved (+7 more)

### Community 27 - "Fake Proton CLI"
Cohesion: 0.09
Nodes (22): with, context, fetch-depth, file, if-no-files-found, images, labels, name (+14 more)

### Community 28 - "proton/types.ts"
Cohesion: 0.21
Nodes (9): FAKE, FLAGS, series, specHash(), base, EventSpec, ProtonOp, SyncStatus (+1 more)

### Community 29 - "Semester Sections and Archive"
Cohesion: 0.18
Nodes (19): ACCENTS, bad(), createFake(), injected(), load(), log(), perform(), run() (+11 more)

### Community 30 - "sprint/+page.svelte"
Cohesion: 0.05
Nodes (28): addOpen, addTarget, backlog, aspect, stray, { data }, dayNo, daysLeft (+20 more)

### Community 31 - "server/projects.ts"
Cohesion: 0.14
Nodes (21): now(), setTestNow(), today(), createProject(), deleteProject(), getItAspectId(), getProject(), listProjects() (+13 more)

### Community 32 - "Desired State and Calendar Month"
Cohesion: 0.08
Nodes (23): if, needs, uses, with, concurrency, cancel-in-progress, group, jobs (+15 more)

### Community 33 - "sprint-views Specification"
Cohesion: 0.14
Nodes (15): Aspect Cards on Wide Screens, Aspect Page (/aspects/<id>), First-Run Onboarding (aspect presets), aspects Specification, Wide Desktop Layout with Context Rail, Backlog Rail on the Sprint Tab, Board View, By-Aspect View (+7 more)

### Community 34 - "reconciler.test.ts"
Cohesion: 0.24
Nodes (11): failedItems(), aspect(), health(), item(), kinds(), ops(), Row, row() (+3 more)

### Community 35 - "Recurring Rule Form"
Cohesion: 0.08
Nodes (21): aspectId, { aspects, rule = null, formId, onsaved }, checklist, CLASS_MESSAGES, classes, classId, classShown, endTime (+13 more)

### Community 36 - "@playwright/test"
Cohesion: 0.11
Nodes (15): Confirm, CONFIRMS, expectConfirm(), focusAt(), staysInside(), trapsAndReturns(), LINKS, open() (+7 more)

### Community 37 - "MODIFIED Requirements"
Cohesion: 0.20
Nodes (10): MODIFIED Requirements, Requirement: Release runbook, Requirement: Shared security baseline, Requirement: Workflows follow the publishing controls, Scenario: Baseline runs on a PR, Scenario: One grouped monthly actions entry, Scenario: Release job permissions, Scenario: Release jobs hold no actions permission (+2 more)

### Community 38 - "ref_node_sqlite"
Cohesion: 0.12
Nodes (18): Migrations on Start, IT Project Data Model (Migration 2), Uni Data Model (Migration 4: semesters, classes), CalendarEntry, insert(), rule(), semester(), sprint() (+10 more)

### Community 39 - "vite.config.ts"
Cohesion: 0.40
Nodes (4): @sveltejs/adapter-node@^6.0.0, @vitest/browser-playwright@^5.1.0, @sveltejs/adapter-node, @vitest/browser-playwright

### Community 40 - "SemesterCard.svelte"
Cohesion: 0.09
Nodes (27): dateLabel(), dayLabel(), dayMonth, daysFrom(), dueLabel(), utc(), weekdayShort, weekLabel() (+19 more)

### Community 41 - "5. Routes"
Cohesion: 0.09
Nodes (27): 5. Routes, /aspects, /aspects/[id], `/backlog`, /calendar, /healthz, /menu, /projects (+19 more)

### Community 42 - "lib/uni.ts"
Cohesion: 0.17
Nodes (13): Sprint List Paging (6 per page), ClassType, Grade, clampPage(), CLASS_TYPES, daysFrom(), examCountdown(), GRADES (+5 more)

### Community 43 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, @axe-core/playwright@^4.14.1, @playwright/test@^1.64.1, svelte@^5.57.3, svelte-check@^4.7.8, @sveltejs/vite-plugin-svelte@^7.3.1, @types/node@^26.6.6, vitest@^5.1.0 (+4 more)

### Community 44 - "TodoFields.svelte"
Cohesion: 0.09
Nodes (16): describedby, {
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
	}, Option, Props, uid, {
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
	}, backwards, classes (+8 more)

### Community 45 - "$app"
Cohesion: 0.05
Nodes (32): Kind, { kind, list, href }, missing, { onoutroend }, open, bare, { children, data }, context (+24 more)

### Community 46 - "(app)/+page.svelte"
Cohesion: 0.07
Nodes (25): addError, allOverdue, allTodos, banner, { data }, daysLeft, destination, groups (+17 more)

### Community 47 - "e2e/uni.test.ts"
Cohesion: 0.14
Nodes (20): activeSemesters(), archivedGroup(), classCards(), classGrid(), emptyState(), notesRegion(), semesterSection(), semesterSections() (+12 more)

### Community 48 - "runtime.test.ts"
Cohesion: 0.39
Nodes (6): createAspect(), runtimePort(), runtimeUrl(), Server, startBuild(), waitUntilHealthy()

### Community 49 - "slot.ts"
Cohesion: 0.33
Nodes (12): Time Slot Rules, endAfter(), lengthLabel(), nextHour(), plannedLabel(), shiftEnd(), SlotError, slotLabel() (+4 more)

### Community 50 - "Uni Paging Helpers"
Cohesion: 0.14
Nodes (13): $app/tsconfig, compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, resolveJsonModule, skipLibCheck (+5 more)

### Community 51 - "@sveltejs/kit"
Cohesion: 0.11
Nodes (5): @sveltejs/kit@^3.1.0, @sveltejs/kit, actions, actions, actions

### Community 52 - "workflows.test.ts"
Cohesion: 0.29
Nodes (3): files, gate(), read()

### Community 53 - "proton-sync.test.ts"
Cohesion: 0.33
Nodes (6): editor(), events(), HEALTH, onlyRef(), openTodo(), UNI

### Community 54 - "uni-hub Specification"
Cohesion: 0.17
Nodes (12): Add Todos on the Class, Class Card (exam countdown, grade), Create and Edit a Class, Delete a Class, Delete a Semester, Grade Averages (ECTS-weighted), Last Revised Date, Semester Management (+4 more)

### Community 55 - "(app)/page.server.test.ts"
Cohesion: 0.18
Nodes (5): ACTIVE, ASPECTS, listed(), titles(), TodayData

### Community 56 - "ref_node_fs"
Cohesion: 0.12
Nodes (9): contract, lock, lockPath, problems, root, hash, root, staging (+1 more)

### Community 57 - "Week and Date Math"
Cohesion: 0.16
Nodes (12): canDrag, DragFrom, draggableTodo(), end(), start(), DragPayload, dropZone(), drop() (+4 more)

### Community 58 - "package.json"
Cohesion: 0.20
Nodes (9): dependencies, marked@^18.1.1, engines, node, name, private, type, version (+1 more)

### Community 59 - "Banned patterns"
Cohesion: 0.07
Nodes (26): accent-word-overuse, animated-blur, avatar-stack, Banned patterns, chunky-display, cream-paper, emoji-icons, explore-showreel-pair (+18 more)

### Community 60 - "Aspects Page"
Cohesion: 0.17
Nodes (12): name, needs, secrets, uses, with, bump, app_id, app_private_key (+4 more)

### Community 61 - "Sprint Page"
Cohesion: 0.26
Nodes (10): C24 (design reference, not on Mobbin), Cohesive Look Mockup (design/cohesive-mockup.html), Design Brief (design/brief.md), Design Tokens and Style Tile, Mobbin, One List Anatomy, Projects Mockup (design/projects-mockup.html), Proton (design reference) (+2 more)

### Community 62 - "Uni Sprint Todos E2E"
Cohesion: 0.17
Nodes (12): Project Status Pill (backlog/active/paused/implemented), Approved Visual Result, New Todo from the Sidebar, Projects Count in Navigation, Proton Sync Link with Warning Marker, Responsive Layout and Navigation (sidebar / phone home list), navigation Specification, Touch Alternatives to Drag (+4 more)

### Community 63 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, check, check:watch, coverage, coverage:e2e, dev, package (+6 more)

### Community 64 - "classes/[id]/+page.svelte"
Cohesion: 0.07
Nodes (22): addError, archived, cls, countdown, { data }, deleteForm, deleteMessage, deleting (+14 more)

### Community 65 - "todos Specification"
Cohesion: 0.14
Nodes (18): Backlog View (aspect groups, Planned section), backlog Specification, IT Aspect Setting, Recurring Instances, Recurring Rules per Class (Uni), recurring Specification, Mid-Sprint Changes, Week-by-Day View (+10 more)

### Community 66 - "setClock"
Cohesion: 0.07
Nodes (26): Design fingerprint, Learnings, Life-Manager, Specs, Tickets, expectNoPageScroll(), pastViewport(), setClock() (+18 more)

### Community 67 - "UniAspectPrompt.svelte"
Cohesion: 0.20
Nodes (10): {
		aspects,
		current = null,
		linkCount,
		open = false,
		onclose
	}, confirming, dropsLinks, form, go(), label, name, post() (+2 more)

### Community 68 - "Layout and Motion"
Cohesion: 0.20
Nodes (10): 6. Cross-cutting behavior, Confirmations, Date handling, Drag and drop, Error pages, Navigation between routes, Offline / runtime facts, Persistence (+2 more)

### Community 69 - "aspects-states.test.ts"
Cohesion: 0.13
Nodes (13): aspectRow(), openDelete(), openMenu(), THREE, trigger(), openNewTodo(), quickAdd(), ASPECTS (+5 more)

### Community 70 - "todo-planning.test.ts"
Cohesion: 0.25
Nodes (7): cellEntries(), plannedLabel(), sprintCard(), ASPECTS, editor(), HEALTH, openEditor()

### Community 71 - "ref_lib"
Cohesion: 0.05
Nodes (30): aspectName(), aspectOf(), {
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
	}, WEEKDAYS, WEEKDAYS (+22 more)

### Community 72 - "Todos Spec and Aspect Links"
Cohesion: 0.20
Nodes (9): patterns, actions, interval, updates, directory, groups, package-ecosystem, schedule (+1 more)

### Community 73 - "jobs"
Cohesion: 0.12
Nodes (17): permissions, name, permissions, runs-on, jobs, check-tag, smoke, name (+9 more)

### Community 74 - "aspects/[id]/+page.svelte"
Cohesion: 0.08
Nodes (21): addError, addForm, all, allBacklog, allSprint, aspect, backForm, backlogList (+13 more)

### Community 75 - "Product"
Cohesion: 0.18
Nodes (10): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Platform, Positioning, Product, Product Principles (+2 more)

### Community 76 - "4. Rituals"
Cohesion: 0.25
Nodes (8): 4.1 Weekly sprint lifecycle, 4.2 Planning flow (`/sprint/plan`), 4.3 Review flow (`/sprint/review`), 4.4 Onboarding (`/welcome`), 4.5 Sync ritual (`/sync`), 4. Rituals, Operating Context, proton()

### Community 77 - "recurring.ts"
Cohesion: 0.12
Nodes (37): Recurring Rules Become Weekly Series, archivedRuleIds(), byTime(), calendarMonth(), DueTodo, projectionStart(), Row, classRooms() (+29 more)

### Community 78 - "aspects/+page.svelte"
Cohesion: 0.09
Nodes (20): { data }, deleting, dragEnd(), dragging, drop, dropOn(), editing, error (+12 more)

### Community 79 - "markdown.ts"
Cohesion: 0.31
Nodes (7): Markdown rendering, decodeEntities(), escapeHtml(), marked, NAMED, renderMarkdown(), safeHref()

### Community 80 - "project-detail.test.ts"
Cohesion: 0.08
Nodes (13): aspectRow(), expectTile(), openDelete(), openEdit(), openNav(), posture(), projectCard(), projectCards() (+5 more)

### Community 81 - "sprint-lifecycle Specification"
Cohesion: 0.20
Nodes (10): Europe/Berlin Time Zone, Planned Todos Become Events, Due-This-Week Suggestions, Missed Planned Days Join Next Sprint Unscheduled, Sprint Planning, sprint-lifecycle Specification, Sprint Phase (running / review-available / review-required / planning / none), Sprint Review (available Sunday, required Monday after) (+2 more)

### Community 82 - "publish"
Cohesion: 0.25
Nodes (8): publish, attestations, id-token, packages, name, needs, permissions, runs-on

### Community 83 - "steps"
Cohesion: 0.31
Nodes (11): steps, steps, GH_TOKEN, steps, steps, env, id, name (+3 more)

### Community 84 - "motion.ts"
Cohesion: 0.17
Nodes (17): place(), arrive(), flipOpts(), ghost(), leave(), MOVE_MS, ms(), NAV_MS (+9 more)

### Community 85 - "todo-utils.ts"
Cohesion: 0.33
Nodes (3): 8. Behavioral data-* allow-list, shownDay(), Status

### Community 86 - "Project Detail Page"
Cohesion: 0.25
Nodes (7): context, rules, design, proposal, specs, tasks, schema

### Community 87 - "DeleteAspectDialog.svelte"
Cohesion: 0.11
Nodes (15): /recurring, Shared todo behavior (appears on Today, Sprint, Backlog, Plan, Review), {
		aspect,
		usage,
		targets,
		onclose
	}, aspect, targets, confirmLabel, error, form (+7 more)

### Community 88 - "ci-pipeline/spec.md"
Cohesion: 0.29
Nodes (6): ADDED Requirements, REMOVED Requirements, Requirement: CI picks its runner by event, Requirement: CI picks its runner with the shared picker, Scenario: A pick job that fails still runs the checks, Scenario: Check jobs wait for the pick

### Community 89 - "Sprint Views E2E"
Cohesion: 0.19
Nodes (8): ASPECTS, CLASS, CLASS_TODOS, markRevised(), revised(), revisedRow(), seedClass(), todoGroup()

### Community 90 - "it-projects Specification"
Cohesion: 0.20
Nodes (10): Create a Project, Delete a Project, Linked Todos on the Project (Open/Planned/Done), Project Detail Page, Project Markdown Notes, Projects Overview (/projects), it-projects Specification, Class Badge on Todo Rows (+2 more)

### Community 91 - "lib/projects.ts"
Cohesion: 0.29
Nodes (5): OVERVIEW_GROUPS, PROJECT_MESSAGES, PROJECT_STATUSES, STATUS_LABELS, ProjectStatus

### Community 92 - "nightly-e2e"
Cohesion: 0.06
Nodes (30): PORT, jobs, nightly-e2e, pick, name, env, if, name (+22 more)

### Community 93 - "nav.ts"
Cohesion: 0.20
Nodes (14): formatCount(), isCurrent(), isMoreCurrent(), menuNav, NavCount, navCount(), NavData, NavItem (+6 more)

### Community 94 - "seed"
Cohesion: 0.12
Nodes (9): ASPECTS, RUNNING, PAGES, seed(), seedRunning(), ACTIVE, ASPECTS, seedClass() (+1 more)

### Community 95 - "projects/[id]/+page.svelte"
Cohesion: 0.09
Nodes (19): aspects, confirming, { data }, deleteForm, deleting, editing, failure, groups (+11 more)

### Community 96 - "today.test.ts"
Cohesion: 0.20
Nodes (6): ACTIVE, addForm(), ASPECTS, PROMPT_HREFS, PROMPT_LINKS, quickAdd()

### Community 98 - "proposal.md"
Cohesion: 0.33
Nodes (5): Appetite, Done criteria, Non-Goals, What Changes, Why

### Community 99 - "e2e-tags.test.ts"
Cohesion: 0.13
Nodes (18): Block, blockEnd(), Found, Listed, listed, loopSizes(), narrowViewport(), nightlyExcluded (+10 more)

### Community 100 - "Field.svelte"
Cohesion: 0.07
Nodes (21): describedby, {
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
	}, Props, uid, description, name, repoUrl, tags (+13 more)

### Community 101 - "Design System: Design fingerprint"
Cohesion: 0.12
Nodes (16): Accent: one per app, Accessibility, Colors, Components, Design System: Design fingerprint, Elevation & Depth, How apps consume it, Known limits (+8 more)

### Community 102 - "Requirement: CI is a required merge check"
Cohesion: 0.33
Nodes (6): Requirement: CI is a required merge check, Scenario: A failed swap merges nothing, Scenario: Merge with a red check, Scenario: No swap before the new check is green, Scenario: Ruleset requires the new check, Scenario: The pick check is not required

### Community 103 - "scripts/contract-copy.test.ts"
Cohesion: 0.12
Nodes (14): contract, NOT_LITERAL, section7, source, targets, walk(), full, lang (+6 more)

### Community 104 - "check-slop.mjs"
Cohesion: 0.11
Nodes (14): args, banned, bannedPath, baselineFlag, checkDecl(), explicitBanned, files, NAMED (+6 more)

### Community 105 - "plan/+page.svelte"
Cohesion: 0.11
Nodes (13): aspect, canDrag, emptyDraft, count, { data, form }, drop, empty, ERRORS (+5 more)

### Community 106 - "spec-tests.test.ts"
Cohesion: 0.53
Nodes (4): allTitles(), testFiles(), titlesIn(), untagged()

### Community 108 - "sync/+page.svelte"
Cohesion: 0.11
Nodes (14): attention, busy, command, layout, status, copied, { data }, errorOpen (+6 more)

### Community 112 - "build"
Cohesion: 0.40
Nodes (5): name, needs, permissions, runs-on, build

### Community 113 - "Design fingerprint: reference"
Cohesion: 0.12
Nodes (16): Accessibility, App icons, Composition tokens (`tokens.css`, "Composition (layout.css)"), Design fingerprint: reference, Elevation and glass, How apps consume it, Icons, Kept out (+8 more)

### Community 114 - "Requirement: Nightly e2e workflow"
Cohesion: 0.40
Nodes (5): Requirement: Nightly e2e workflow, Scenario: A red nightly opens nothing, Scenario: A red nightly uploads its report, Scenario: Nightly ran green once, Scenario: Nightly runs every e2e test

### Community 115 - "copy.test.ts"
Cohesion: 0.50
Nodes (3): literals(), visibleCopy(), walk()

### Community 116 - "review/+page.svelte"
Cohesion: 0.12
Nodes (13): all, closeError, closeLabel, counts, { data, form }, decisionOf(), decisions, KINDS (+5 more)

### Community 117 - "helpers.ts"
Cohesion: 0.09
Nodes (36): Harness, SPRINT, dataBeforeBoot, Server, test, waitForHydration(), calm(), dayMonth (+28 more)

### Community 118 - "coverage-diff.mjs"
Cohesion: 0.50
Nodes (4): after, before, covered(), srcPath()

### Community 119 - "projects/+page.svelte"
Cohesion: 0.12
Nodes (12): active, adding, changing, { data }, failure, groups, implemented, itAspect (+4 more)

### Community 120 - "todos/+page.server.ts"
Cohesion: 0.26
Nodes (8): actions, classType(), num(), optionalDate(), optionalId(), optionalText(), target(), text()

### Community 121 - "todos/page.server.test.ts"
Cohesion: 0.50
Nodes (3): classTodo(), db, insert()

### Community 123 - "backlog/+page.svelte"
Cohesion: 0.14
Nodes (10): addAspectId, addError, closed, { data }, groups, isOpen(), planned, selected (+2 more)

### Community 124 - "ref_node_child_process"
Cohesion: 0.21
Nodes (6): walk(), convert(), decode(), main(), merge(), run()

### Community 125 - "WeekView.svelte"
Cohesion: 0.17
Nodes (12): queue, reloadAfterMove(), chosen, dayOf(), moved, moveToDay(), onDay(), open() (+4 more)

### Community 126 - "calendar/+page.svelte"
Cohesion: 0.14
Nodes (10): { data }, due, dueCount, entries, month, monthLabel, monthName, picked (+2 more)

### Community 127 - "Do's and Don'ts"
Cohesion: 0.50
Nodes (4): Do:, Do's and Don'ts, Don't:, Kept out

### Community 128 - "Primitives"
Cohesion: 0.47
Nodes (6): Primitives, main(), marked(), menu(), openMore(), select()

### Community 129 - "3. Entities"
Cohesion: 0.50
Nodes (4): 3.1 Todo, Sprint, Aspect, Backlog, Review decisions, 3.2 Aspects, recurring rules, IT projects, Uni, 3.3 Calendar items and Proton sync items, 3. Entities

### Community 130 - "sheet/Sheet.svelte"
Cohesion: 0.20
Nodes (9): Buttons, dialog(), form(), closing, finish(), { open = $bindable(false), title, kicker, mode = 'sheet', closeLabel = 'Close', onclose, children, actions }, openers, Props (+1 more)

### Community 131 - "Components"
Cohesion: 0.20
Nodes (11): Cards, rows, toasts, Components, Fields, Menu, Screen skeleton, Signature parts, Type, Typography (+3 more)

### Community 132 - "Requirement: CI cancels superseded PR runs"
Cohesion: 0.50
Nodes (4): Requirement: CI cancels superseded PR runs, Scenario: Required check name is stable, Scenario: Superseded PR run is cancelled, Scenario: Two PRs do not cancel each other

### Community 134 - "TopBar.svelte"
Cohesion: 0.08
Nodes (24): Phone dock, scrolled bar, detail actions, hideOnType(), NOT_TEXT, scrolled(), typing(), vfade(), IconName, { name, aspect, size = 18 } (+16 more)

### Community 135 - "quick-add.svelte.ts"
Cohesion: 0.29
Nodes (8): closeQuickAdd(), contexts, isQuickAddOpen(), open, openQuickAdd(), QuickAddContext, quickAddContext(), setQuickAddContext()

### Community 136 - "welcome/+page.server.ts"
Cohesion: 0.67
Nodes (3): actions, load(), takenNames()

### Community 139 - "vitest"
Cohesion: 0.15
Nodes (8): vitest, colors, icons, appPage, forms, { freshPage }, navigation, db

### Community 140 - "uni/+page.svelte"
Cohesion: 0.20
Nodes (8): adding, archivedOpen, average, changing, { data }, empty, prompting, uniAspect

### Community 157 - "Navigation Cross-Fades (View Transitions API)"
Cohesion: 0.33
Nodes (7): Project Screens Keep Existing Motion, Moves Travel to Their New Place (FLIP/crossfade 200 ms), Navigation Cross-Fades (View Transitions API), prefers-reduced-motion, motion Specification, Add to the Sprint from the Rail, Uni Screens Keep Existing Motion

### Community 159 - "Colour tokens"
Cohesion: 0.33
Nodes (6): Accent sets, Colour tokens, Content palettes (not UI colour), Ink, edges and states, Surfaces, World sets (2.1.0)

### Community 160 - "Release"
Cohesion: 0.33
Nodes (5): CI checks and runners, Cutting a release, Post-merge checklist, Release, The `main` ruleset

### Community 165 - "Today View (default landing screen)"
Cohesion: 0.40
Nodes (5): Sprint Summary Header, Overdue Group, today Specification, Today Summary Header, Today View (default landing screen)

## Knowledge Gaps
- **52 isolated node(s):** `$app/tsconfig`, `Aspect Cards on Wide Screens`, `First-Run Onboarding (aspect presets)`, `SvelteKit App HTML Shell`, `Overdue Group` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1438 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `todos.ts`, `server/aspects.test.ts`, `ClassForm.svelte`, `sprints.ts`, `server/uni.test.ts`, `quick-add.svelte.ts`, `Todo Fields and Date Formatting`, `release.test.ts`, `welcome/page.server.test.ts`, `Proton E2E Tests`, `RuleForm.component.test.ts`, `desired.test.ts`, `CI Gate Workflow`, `proton-sync Specification`, `Proton Sync Journey Tests`, `aspects/+page.server.ts`, `proton/types.ts`, `sprint/+page.svelte`, `server/projects.ts`, `reconciler.test.ts`, `ref_node_sqlite`, `vite.config.ts`, `lib/uni.ts`, `devDependencies`, `TodoFields.svelte`, `slot.ts`, `workflows.test.ts`, `(app)/page.server.test.ts`, `ref_node_fs`, `package.json`, `ref_lib`, `recurring.ts`, `markdown.ts`, `DeleteAspectDialog.svelte`, `nav.ts`, `e2e-config.test.ts`, `e2e-tags.test.ts`, `scripts/contract-copy.test.ts`, `plan/+page.svelte`, `spec-tests.test.ts`, `plan-actions.server.test.ts`, `sync/+page.svelte`, `copy.test.ts`, `helpers.ts`, `todos/page.server.test.ts`, `aspect-filter.ts`, `ref_node_child_process`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `reset()` (e.g. with `Harness` and `Learnings`) actually correct?**
  _`reset()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$app/tsconfig`, `Aspect Cards on Wide Screens`, `First-Run Onboarding (aspect presets)` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `todos.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1064102564102564 - nodes in this community are weakly interconnected._
- **Why does `Requirement: CI gate on every change to main` connect `Requirement: CI gate on every change to main` to `RuleForm.component.test.ts`, `MODIFIED Requirements`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Requirement: Releases are published only from matching tags` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `ClassForm.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.06463414634146342 - nodes in this community are weakly interconnected._