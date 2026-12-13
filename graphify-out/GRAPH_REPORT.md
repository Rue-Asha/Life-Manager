# Graph Report - flow-efficiency  (2026-12-13)

## Corpus Check
- 326 files · ~284,567 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 26 file(s) not represented in the graph (top: .css 12, .woff2 6, (none) 4)

## Summary
- 2621 nodes · 5146 edges · 140 communities (131 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 113 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af7167ca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- todos.ts
- server/aspects.test.ts
- DayPicker.svelte
- aspect-style.ts
- Proton Sync Change and Runtime Specs
- sprints.ts
- Life-Manager: Functional Contract
- server/uni.test.ts
- ThisWeek.svelte
- svelte
- reconciler.ts
- welcome/+page.svelte
- QuickAdd.svelte
- Todo Fields and Date Formatting
- Todos Service
- seed
- release.test.ts
- steps
- TodoRow.svelte
- Proton E2E Tests
- e2e/calendar.test.ts
- RuleForm.component.test.ts
- desired.test.ts
- CI Gate Workflow
- app-runtime Specification
- Proton Sync Journey Tests
- BacklogRail.svelte
- Fake Proton CLI
- ClassForm.svelte
- Semester Sections and Archive
- sprint/+page.svelte
- server/projects.ts
- Desired State and Calendar Month
- sprint-views Specification
- reconciler.test.ts
- Recurring Rule Form
- setClock
- week.ts
- db.ts
- PillBar.svelte
- SemesterCard.svelte
- 5. Routes
- lib/uni.ts
- package.json
- TodoFields.svelte
- $app
- (app)/+page.svelte
- e2e/uni.test.ts
- runtime.test.ts
- slot.ts
- Uni Paging Helpers
- ref_types
- workflows.test.ts
- ref_node_fs
- uni-hub Specification
- (app)/page.server.test.ts
- ref_node_path
- Week and Date Math
- Gate-1 decisions (16 decisions by Rue, with type)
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
- ref_lib
- Todos Spec and Aspect Links
- jobs
- aspects/[id]/+page.svelte
- Product
- 4. Rituals
- ref_node_sqlite
- aspects/+page.svelte
- markdown.ts
- project-detail.test.ts
- proton-sync Specification
- publish
- steps
- motion.ts
- todo-utils.ts
- Project Detail Page
- Aspect
- e2e-server.ts
- Sprint Views E2E
- it-projects Specification
- lib/projects.ts
- nightly-e2e
- nav.ts
- e2e/aspects.test.ts
- projects/[id]/+page.svelte
- today.test.ts
- e2e-config.test.ts
- DayList.svelte
- e2e-tags.test.ts
- Field.svelte
- Design System: Design fingerprint
- server/calendar.test.ts
- DeleteAspectDialog.svelte
- check-slop.mjs
- plan/+page.svelte
- spec-tests.test.ts
- calendar Specification
- sync/+page.svelte
- app.d.ts
- Todo Planning E2E
- build
- Design fingerprint: reference
- (app)/+layout.svelte
- copy.test.ts
- review/+page.svelte
- helpers.ts
- Toast.svelte
- projects/+page.svelte
- todos/+page.server.ts
- Life-Manager
- vitest
- backlog/+page.svelte
- ref_node_child_process
- WeekView.svelte
- calendar/+page.svelte
- sheet/Sheet.svelte
- Components
- smoke.sh
- TopBar.svelte
- quick-add.svelte.ts
- component.ts
- uni/+page.svelte
- welcome/+page.server.ts
- check-tag.sh
- recurring/+page.server.ts
- Navigation Cross-Fades (View Transitions API)
- Release

## God Nodes (most connected - your core abstractions)
1. `test` - 73 edges
2. `seed()` - 68 edges
3. `reset()` - 67 edges
4. `vitest` - 62 edges
5. `setClock()` - 57 edges
6. `svelte` - 47 edges
7. `todoRow()` - 42 edges
8. `@playwright/test` - 41 edges
9. `todoRows()` - 31 edges
10. `with` - 26 edges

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

## Communities (140 total, 9 thin omitted)

### Community 0 - "todos.ts"
Cohesion: 0.10
Nodes (38): Backlog View (aspect groups, Planned section), backlog Specification, Planned Label on Todo Rows, Slot Data Model (Migration 5: start_time/end_time), inWeek(), Landing, landing(), sprintOf() (+30 more)

### Community 1 - "server/aspects.test.ts"
Cohesion: 0.17
Nodes (21): Aspect Cards on Wide Screens, Create and Edit Aspects (unique name, fixed palette and icons), Delete Aspects (move todos and rules to target), First-Run Onboarding (aspect presets), aspects Specification, One Proton Calendar per Aspect, aspectUsage(), countAspects() (+13 more)

### Community 2 - "DayPicker.svelte"
Cohesion: 0.10
Nodes (21): menu, MenuItem, {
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
	}, open, place_, pop (+13 more)

### Community 3 - "aspect-style.ts"
Cohesion: 0.10
Nodes (20): tokens, ASPECT_COLORS, AspectColor, AspectIcon, PRESET_ASPECTS, ASPECT_ERRORS, chosenColor, chosenIcon (+12 more)

### Community 4 - "Proton Sync Change and Runtime Specs"
Cohesion: 0.09
Nodes (25): OPSX: Apply command, OPSX: Archive command, OPSX: Explore command, OPSX: Propose command, OPSX: Sync command, openspec-apply-change skill, Workspace-planning guard (actionContext.mode), Dated archive move (changesDir/archive/YYYY-MM-DD-<name>) (+17 more)

### Community 5 - "sprints.ts"
Cohesion: 0.11
Nodes (43): `/todos`, Done Todos Keep Event with Check Mark, Unplanned and Deleted Todos Lose Their Event, Planned Todos Join Their Week's Sprint, Aspect Progress in Group Headers, activeTodos(), carryInto(), addToActiveSprint() (+35 more)

### Community 6 - "Life-Manager: Functional Contract"
Cohesion: 0.17
Nodes (11): 10. Graph notes, 11. Open questions for Rue, 1. Purpose and usage context, 2. Jobs to be done, 3.1 Todo, Sprint, Aspect, Backlog, Review decisions, 3.2 Aspects, recurring rules, IT projects, Uni, 3.3 Calendar items and Proton sync items, 3. Entities (+3 more)

### Community 7 - "server/uni.test.ts"
Cohesion: 0.10
Nodes (41): /uni, Archive a Semester (read-only), now(), archiveSemester(), classCounts(), ClassRow, classRules(), classTodos() (+33 more)

### Community 8 - "ThisWeek.svelte"
Cohesion: 0.12
Nodes (11): WEEKDAYS, { rules }, full, { type, bare = false }, analysis, page, pages, refs (+3 more)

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

### Community 10 - "reconciler.ts"
Cohesion: 0.15
Nodes (21): specHash(), base, runPass(), Abort, expectOk(), Failure, frozen(), pendingCount() (+13 more)

### Community 11 - "welcome/+page.svelte"
Cohesion: 0.11
Nodes (14): color, { data, form }, edited, formError, icon, label, n, NAME_ERRORS (+6 more)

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
Cohesion: 0.13
Nodes (25): readConfig(), forgetHashes(), ProtonConfig, SyncStatus, WorkerOptions, block(), configureWorker(), database() (+17 more)

### Community 14 - "Todos Service"
Cohesion: 0.07
Nodes (28): AddToSprintError, AspectInput, AspectProgress, ChecklistItem, ClassInput, ClassLink, ClassSummary, ClassTodos (+20 more)

### Community 15 - "seed"
Cohesion: 0.08
Nodes (41): ASPECTS, aspectGroup(), dayColumn(), seed(), todoRows(), todoTitles(), day(), expectAspectPage() (+33 more)

### Community 16 - "release.test.ts"
Cohesion: 0.19
Nodes (9): checkTag, fixture(), freePort(), git(), record(), root, runSmoke(), serving() (+1 more)

### Community 17 - "steps"
Cohesion: 0.07
Nodes (29): env, name, runs-on, steps, PORT, runner, jobs, build-and-test (+21 more)

### Community 18 - "TodoRow.svelte"
Cohesion: 0.05
Nodes (32): planError(), postTodo(), saved(), aspects, checkable, checked, classRef, confirmingDelete (+24 more)

### Community 19 - "Proton E2E Tests"
Cohesion: 0.15
Nodes (16): aspect(), classInput(), kinds(), klass(), ok(), ops(), pass(), plan() (+8 more)

### Community 20 - "e2e/calendar.test.ts"
Cohesion: 0.08
Nodes (9): exam, HEALTH, UNI, withExam, HEALTH, JOB, calendarCell(), dayListEntries() (+1 more)

### Community 22 - "desired.test.ts"
Cohesion: 0.27
Nodes (7): insert(), rule(), semester(), sprint(), todo(), uniClass(), DesiredItem

### Community 23 - "CI Gate Workflow"
Cohesion: 0.07
Nodes (26): moved, moveForm, PLACEHOLDERS, shown, STATUSES, {
		todos,
		aspects,
		today,
		sprintDays,
		onadd
	}, ActionError, submit() (+18 more)

### Community 24 - "app-runtime Specification"
Cohesion: 0.10
Nodes (17): Environment Configuration, Harness Commands (proof, proof:full, package, dev), Health Check (GET /healthz), Node Version Declared (engines.node >=22.5 for node:sqlite), Persistence Across Restarts (SQLite file), Setup README Requirement, app-runtime Specification, CI Gate (ci.yml -> gate.yml) (+9 more)

### Community 25 - "Proton Sync Journey Tests"
Cohesion: 0.13
Nodes (15): FAKE, CHILD_ENV, createRunner(), errorLine(), exec(), specFlags(), calendar(), FAKE (+7 more)

### Community 26 - "BacklogRail.svelte"
Cohesion: 0.13
Nodes (18): {
		backlog,
		aspects,
		progress = {},
		canAdd,
		addAction,
		addLabel = 'Add to sprint',
		onadd,
		onreturn
	}, collapsed, failure, groups, matches, query, uid, dateLabel() (+10 more)

### Community 27 - "Fake Proton CLI"
Cohesion: 0.09
Nodes (23): with, context, fetch-depth, file, if-no-files-found, images, labels, name (+15 more)

### Community 28 - "ClassForm.svelte"
Cohesion: 0.12
Nodes (16): { cls, error }, color, ects, examAt, examDate, examRoom, examTime, grade (+8 more)

### Community 29 - "Semester Sections and Archive"
Cohesion: 0.18
Nodes (19): ACCENTS, bad(), createFake(), injected(), load(), log(), perform(), run() (+11 more)

### Community 30 - "sprint/+page.svelte"
Cohesion: 0.05
Nodes (28): addOpen, addTarget, backlog, aspect, stray, { data }, dayNo, daysLeft (+20 more)

### Community 31 - "server/projects.ts"
Cohesion: 0.13
Nodes (19): setTestNow(), today(), deleteProject(), getItAspectId(), getProject(), listProjects(), projectLinkCounts(), ProjectRow (+11 more)

### Community 32 - "Desired State and Calendar Month"
Cohesion: 0.08
Nodes (25): if, needs, uses, with, concurrency, cancel-in-progress, group, jobs (+17 more)

### Community 33 - "sprint-views Specification"
Cohesion: 0.12
Nodes (17): Aspect Page (/aspects/<id>), Wide Desktop Layout with Context Rail, Backlog Rail on the Sprint Tab, Board View, By-Aspect View, Compact Week Cards, Manage Sheet on Phone, Quiet Status and Day Controls in Rows (+9 more)

### Community 34 - "reconciler.test.ts"
Cohesion: 0.21
Nodes (12): PROTON_COLORS, failedItems(), aspect(), health(), item(), kinds(), ops(), Row (+4 more)

### Community 35 - "Recurring Rule Form"
Cohesion: 0.08
Nodes (21): aspectId, { aspects, rule = null, formId, onsaved }, checklist, CLASS_MESSAGES, classes, classId, classShown, endTime (+13 more)

### Community 36 - "setClock"
Cohesion: 0.08
Nodes (22): ASPECTS, RUNNING, Confirm, CONFIRMS, expectConfirm(), focusAt(), staysInside(), trapsAndReturns() (+14 more)

### Community 37 - "week.ts"
Cohesion: 0.40
Nodes (12): Month Calendar Page (/calendar), addDays(), berlinDate, berlinToday(), monthGrid(), parseMonth(), reviewState(), targetWeek() (+4 more)

### Community 38 - "db.ts"
Cohesion: 0.44
Nodes (7): Migrations on Start, Uni Data Model (Migration 4: semesters, classes), getDb(), migrate(), openDb(), resetDb(), migrations

### Community 39 - "PillBar.svelte"
Cohesion: 0.16
Nodes (9): IconName, pill(), icons, nav, needs, tabs, url, { view, onselect } (+1 more)

### Community 40 - "SemesterCard.svelte"
Cohesion: 0.11
Nodes (16): plural(), action, adding, average, classError, confirm, form, items (+8 more)

### Community 41 - "5. Routes"
Cohesion: 0.14
Nodes (15): 5. Routes, /aspects/[id], /calendar, /healthz, /menu, /projects, /projects/[id], `/sprint` (+7 more)

### Community 42 - "lib/uni.ts"
Cohesion: 0.17
Nodes (13): Sprint List Paging (6 per page), ClassType, Grade, clampPage(), CLASS_TYPES, daysFrom(), examCountdown(), GRADES (+5 more)

### Community 43 - "package.json"
Cohesion: 0.08
Nodes (31): dependencies, marked@^18.1.1, devDependencies, @axe-core/playwright@^4.14.1, @playwright/test@^1.64.1, svelte@^5.57.3, svelte-check@^4.7.8, @sveltejs/adapter-node@^6.0.0 (+23 more)

### Community 44 - "TodoFields.svelte"
Cohesion: 0.11
Nodes (14): describedby, {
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
	}, backwards, classes (+6 more)

### Community 45 - "$app"
Cohesion: 0.06
Nodes (23): dark, inert, Props, {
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
	}, Kind, { kind, list, href }, missing, failure (+15 more)

### Community 46 - "(app)/+page.svelte"
Cohesion: 0.07
Nodes (25): addError, allOverdue, allTodos, banner, { data }, daysLeft, destination, groups (+17 more)

### Community 47 - "e2e/uni.test.ts"
Cohesion: 0.14
Nodes (20): activeSemesters(), archivedGroup(), classCards(), classGrid(), emptyState(), notesRegion(), semesterSection(), semesterSections() (+12 more)

### Community 48 - "runtime.test.ts"
Cohesion: 0.36
Nodes (7): createAspect(), runtimePort(), runtimeUrl(), Server, startBuild(), waitUntilHealthy(), waitForHealthy()

### Community 49 - "slot.ts"
Cohesion: 0.33
Nodes (12): Time Slot Rules, endAfter(), lengthLabel(), nextHour(), plannedLabel(), shiftEnd(), SlotError, slotLabel() (+4 more)

### Community 50 - "Uni Paging Helpers"
Cohesion: 0.14
Nodes (13): $app/tsconfig, compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, resolveJsonModule, skipLibCheck (+5 more)

### Community 51 - "ref_types"
Cohesion: 0.05
Nodes (11): @sveltejs/kit@^3.1.0, @sveltejs/kit, actions, actions, actions, VIEWS, actions, actions (+3 more)

### Community 52 - "workflows.test.ts"
Cohesion: 0.29
Nodes (3): files, gate(), read()

### Community 53 - "ref_node_fs"
Cohesion: 0.15
Nodes (5): contract, agents, gate, nightly, pkg

### Community 54 - "uni-hub Specification"
Cohesion: 0.17
Nodes (12): Add Todos on the Class, Class Card (exam countdown, grade), Create and Edit a Class, Delete a Class, Delete a Semester, Grade Averages (ECTS-weighted), Last Revised Date, Semester Management (+4 more)

### Community 55 - "(app)/page.server.test.ts"
Cohesion: 0.12
Nodes (6): ACTIVE, ASPECTS, listed(), titles(), TodayData, SeedResult

### Community 56 - "ref_node_path"
Cohesion: 0.13
Nodes (12): after, before, covered(), srcPath(), lock, lockPath, problems, root (+4 more)

### Community 57 - "Week and Date Math"
Cohesion: 0.16
Nodes (12): canDrag, DragFrom, draggableTodo(), end(), start(), DragPayload, dropZone(), drop() (+4 more)

### Community 58 - "Gate-1 decisions (16 decisions by Rue, with type)"
Cohesion: 0.17
Nodes (12): /aspects, `/backlog`, `/welcome`, Decision 11: plain-http 403 is a README deployment requirement, no in-app warning, Decision 15: accessible three-state status on every todo presentation, data-status dropped, Decision 1: project statuses stay five (incl. in_progress), Decision 2: /welcome presets that already exist are disabled and marked existing, Decision 4: /backlog?aspect non-numeric shows empty filtered list (+4 more)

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
Cohesion: 0.17
Nodes (15): IT Aspect Setting, Recurring Instances, Recurring Rules per Class (Uni), recurring Specification, Mid-Sprint Changes, Week-by-Day View, Class Link Follows the Aspect, Delete Todos (+7 more)

### Community 66 - "navigation.test.ts"
Cohesion: 0.09
Nodes (20): expectNoPageScroll(), pastViewport(), corePages(), excused, main(), navigateAndSwitchView(), openMore(), PROJECTS (+12 more)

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
Cohesion: 0.09
Nodes (15): { name, aspect, size = 18 }, groups, {
		todos,
		aspects,
		today,
		sprintDays,
		onadd
	}, {
		open = $bindable(false),
		backlog,
		aspects,
		progress,
		onadd
	}, {
		todo,
		aspect,
		today,
		sprintDays,
		variant = 'card',
		named = true,
		mixed = false
	}, typing, { phase }, prompt (+7 more)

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

### Community 77 - "ref_node_sqlite"
Cohesion: 0.14
Nodes (28): Recurring Rules Become Weekly Series, archivedRuleIds(), byTime(), calendarMonth(), DueTodo, projectionStart(), Row, classRooms() (+20 more)

### Community 78 - "aspects/+page.svelte"
Cohesion: 0.09
Nodes (20): { data }, deleting, dragEnd(), dragging, drop, dropOn(), editing, error (+12 more)

### Community 79 - "markdown.ts"
Cohesion: 0.31
Nodes (7): Markdown rendering, decodeEntities(), escapeHtml(), marked, NAMED, renderMarkdown(), safeHref()

### Community 80 - "project-detail.test.ts"
Cohesion: 0.12
Nodes (6): projectCard(), ASPECTS, LINKED, OPEN_TODOS, PROJECT, seedProject()

### Community 81 - "proton-sync Specification"
Cohesion: 0.09
Nodes (23): Diff Reconciliation, Due Bundles Follow Their Todos, Edits Follow the Todo, Europe/Berlin Time Zone, Event Content Hash, Exams Become Events in the Uni Calendar, Fake Proton CLI (scripts/fake-proton.mjs), First-Run Backfill (+15 more)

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

### Community 87 - "Aspect"
Cohesion: 0.50
Nodes (5): /recurring, Shared todo behavior (appears on Today, Sprint, Backlog, Plan, Review), Aspect, Priority, Project

### Community 88 - "e2e-server.ts"
Cohesion: 0.29
Nodes (4): assertPortFree(), removeStale(), serverEnv(), workerDb()

### Community 89 - "Sprint Views E2E"
Cohesion: 0.19
Nodes (8): ASPECTS, CLASS, CLASS_TODOS, markRevised(), revised(), revisedRow(), seedClass(), todoGroup()

### Community 90 - "it-projects Specification"
Cohesion: 0.18
Nodes (11): Create a Project, Delete a Project, Linked Todos on the Project (Open/Planned/Done), IT Project Data Model (Migration 2), Project Detail Page, Project Markdown Notes, Projects Overview (/projects), it-projects Specification (+3 more)

### Community 91 - "lib/projects.ts"
Cohesion: 0.29
Nodes (5): OVERVIEW_GROUPS, PROJECT_MESSAGES, PROJECT_STATUSES, STATUS_LABELS, ProjectStatus

### Community 92 - "nightly-e2e"
Cohesion: 0.06
Nodes (33): PORT, jobs, nightly-e2e, pick, name, env, if, name (+25 more)

### Community 93 - "nav.ts"
Cohesion: 0.20
Nodes (14): formatCount(), isCurrent(), isMoreCurrent(), menuNav, NavCount, navCount(), NavData, NavItem (+6 more)

### Community 94 - "e2e/aspects.test.ts"
Cohesion: 0.36
Nodes (5): aspectRow(), expectTile(), openDelete(), openEdit(), ASPECT_ICONS

### Community 95 - "projects/[id]/+page.svelte"
Cohesion: 0.09
Nodes (19): aspects, confirming, { data }, deleteForm, deleting, editing, failure, groups (+11 more)

### Community 96 - "today.test.ts"
Cohesion: 0.20
Nodes (6): ACTIVE, addForm(), ASPECTS, PROMPT_HREFS, PROMPT_LINKS, quickAdd()

### Community 98 - "DayList.svelte"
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

### Community 102 - "server/calendar.test.ts"
Cohesion: 0.31
Nodes (7): CalendarEntry, insert(), rule(), semester(), sprint(), todo(), uniClass()

### Community 103 - "DeleteAspectDialog.svelte"
Cohesion: 0.07
Nodes (24): contract, NOT_LITERAL, section7, source, targets, walk(), full, lang (+16 more)

### Community 104 - "check-slop.mjs"
Cohesion: 0.11
Nodes (14): args, banned, bannedPath, baselineFlag, checkDecl(), explicitBanned, files, NAMED (+6 more)

### Community 105 - "plan/+page.svelte"
Cohesion: 0.11
Nodes (13): aspect, canDrag, emptyDraft, count, { data, form }, drop, empty, ERRORS (+5 more)

### Community 106 - "spec-tests.test.ts"
Cohesion: 0.53
Nodes (4): allTitles(), testFiles(), titlesIn(), untagged()

### Community 107 - "calendar Specification"
Cohesion: 0.36
Nodes (8): Calendar Entries, Calendar Layouts (dots / titles / rail), Due Marker and Due List, Opening Calendar Entries, Projected Recurring Occurrence, calendar Specification, Due Dates Become Bundled All-Day Events per Aspect and Day, Recurring Rules (with optional time slot)

### Community 108 - "sync/+page.svelte"
Cohesion: 0.11
Nodes (14): attention, busy, command, layout, status, copied, { data }, errorOpen (+6 more)

### Community 112 - "build"
Cohesion: 0.40
Nodes (5): name, needs, permissions, runs-on, build

### Community 113 - "Design fingerprint: reference"
Cohesion: 0.09
Nodes (22): Accent sets, Accessibility, App icons, Colour tokens, Composition tokens (`tokens.css`, "Composition (layout.css)"), Content palettes (not UI colour), Design fingerprint: reference, Elevation and glass (+14 more)

### Community 114 - "(app)/+layout.svelte"
Cohesion: 0.29
Nodes (5): bare, { children, data }, context, routeAspectId, target

### Community 115 - "copy.test.ts"
Cohesion: 0.50
Nodes (3): literals(), visibleCopy(), walk()

### Community 116 - "review/+page.svelte"
Cohesion: 0.12
Nodes (13): all, closeError, closeLabel, counts, { data, form }, decisionOf(), decisions, KINDS (+5 more)

### Community 117 - "helpers.ts"
Cohesion: 0.08
Nodes (41): Harness, SPRINT, PAGES, dataBeforeBoot, Server, test, waitForHydration(), calm() (+33 more)

### Community 118 - "Toast.svelte"
Cohesion: 0.33
Nodes (3): {
		message,
		actionLabel,
		onaction,
		ontimeout,
		duration = 5000
	}, resume(), start()

### Community 119 - "projects/+page.svelte"
Cohesion: 0.12
Nodes (12): active, adding, changing, { data }, failure, groups, implemented, itAspect (+4 more)

### Community 120 - "todos/+page.server.ts"
Cohesion: 0.17
Nodes (11): actions, classType(), num(), optionalDate(), optionalId(), optionalText(), target(), classTodo() (+3 more)

### Community 121 - "Life-Manager"
Cohesion: 0.33
Nodes (5): Design fingerprint, Learnings, Life-Manager, Specs, Tickets

### Community 122 - "vitest"
Cohesion: 0.18
Nodes (5): vitest, AspectFilter, parseAspectFilter(), exact, props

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

### Community 130 - "sheet/Sheet.svelte"
Cohesion: 0.20
Nodes (9): Buttons, dialog(), form(), closing, finish(), { open = $bindable(false), title, kicker, mode = 'sheet', closeLabel = 'Close', onclose, children, actions }, openers, Props (+1 more)

### Community 131 - "Components"
Cohesion: 0.15
Nodes (17): Cards, rows, toasts, Components, Fields, Menu, Primitives, Screen skeleton, Signature parts, Type (+9 more)

### Community 134 - "TopBar.svelte"
Cohesion: 0.13
Nodes (14): Phone dock, scrolled bar, detail actions, hideOnType(), NOT_TEXT, scrolled(), typing(), vfade(), aspectPath, lists (+6 more)

### Community 135 - "quick-add.svelte.ts"
Cohesion: 0.29
Nodes (8): closeQuickAdd(), contexts, isQuickAddOpen(), open, openQuickAdd(), QuickAddContext, quickAddContext(), setQuickAddContext()

### Community 139 - "component.ts"
Cohesion: 0.24
Nodes (6): vitest-browser-svelte@^3.1.0, vitest-browser-svelte, appPage, forms, { freshPage }, navigation

### Community 140 - "uni/+page.svelte"
Cohesion: 0.13
Nodes (10): actions, stamp, adding, archivedOpen, average, changing, { data }, empty (+2 more)

### Community 144 - "welcome/+page.server.ts"
Cohesion: 0.25
Nodes (4): actions, load(), takenNames(), db

### Community 157 - "Navigation Cross-Fades (View Transitions API)"
Cohesion: 0.33
Nodes (7): Project Screens Keep Existing Motion, Moves Travel to Their New Place (FLIP/crossfade 200 ms), Navigation Cross-Fades (View Transitions API), prefers-reduced-motion, motion Specification, Add to the Sprint from the Rail, Uni Screens Keep Existing Motion

### Community 160 - "Release"
Cohesion: 0.33
Nodes (5): CI checks and runners, Cutting a release, Post-merge checklist, Release, The `main` ruleset

## Knowledge Gaps
- **52 isolated node(s):** `$app/tsconfig`, `SvelteKit App HTML Shell`, `Overdue Group`, `Node Version Declared (engines.node >=22.5 for node:sqlite)`, `Persistence Across Restarts (SQLite file)` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1392 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `todos.ts`, `server/aspects.test.ts`, `aspect-style.ts`, `sprints.ts`, `server/uni.test.ts`, `ThisWeek.svelte`, `quick-add.svelte.ts`, `reconciler.ts`, `component.ts`, `Todo Fields and Date Formatting`, `release.test.ts`, `welcome/+page.server.ts`, `Proton E2E Tests`, `RuleForm.component.test.ts`, `desired.test.ts`, `recurring/+page.server.ts`, `Proton Sync Journey Tests`, `sprint/+page.svelte`, `server/projects.ts`, `reconciler.test.ts`, `week.ts`, `db.ts`, `lib/uni.ts`, `package.json`, `slot.ts`, `ref_types`, `workflows.test.ts`, `ref_node_fs`, `(app)/page.server.test.ts`, `ref_lib`, `ref_node_sqlite`, `markdown.ts`, `e2e-server.ts`, `nav.ts`, `e2e-config.test.ts`, `e2e-tags.test.ts`, `server/calendar.test.ts`, `DeleteAspectDialog.svelte`, `plan/+page.svelte`, `spec-tests.test.ts`, `sync/+page.svelte`, `copy.test.ts`, `Toast.svelte`, `todos/+page.server.ts`, `ref_node_child_process`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `reset()` (e.g. with `Harness` and `Learnings`) actually correct?**
  _`reset()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$app/tsconfig`, `SvelteKit App HTML Shell`, `Overdue Group` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `todos.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09634551495016612 - nodes in this community are weakly interconnected._
- **Why does `svelte` connect `svelte` to `DayPicker.svelte`, `aspect-style.ts`, `sheet/Sheet.svelte`, `welcome/+page.svelte`, `QuickAdd.svelte`, `TodoRow.svelte`, `CI Gate Workflow`, `BacklogRail.svelte`, `sprint/+page.svelte`, `SemesterCard.svelte`, `package.json`, `TodoFields.svelte`, `$app`, `(app)/+page.svelte`, `Week and Date Math`, `classes/[id]/+page.svelte`, `UniAspectPrompt.svelte`, `ref_lib`, `aspects/[id]/+page.svelte`, `aspects/+page.svelte`, `motion.ts`, `projects/[id]/+page.svelte`, `Field.svelte`, `plan/+page.svelte`, `backlog/+page.svelte`, `WeekView.svelte`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `DayPicker.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.09788359788359788 - nodes in this community are weakly interconnected._
- **Why does `@playwright/test` connect `setClock` to `today.test.ts`, `e2e-config.test.ts`, `navigation.test.ts`, `aspects-states.test.ts`, `todo-planning.test.ts`, `package.json`, `seed`, `project-detail.test.ts`, `e2e/uni.test.ts`, `e2e/calendar.test.ts`, `helpers.ts`, `Sprint Views E2E`, `e2e/aspects.test.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._