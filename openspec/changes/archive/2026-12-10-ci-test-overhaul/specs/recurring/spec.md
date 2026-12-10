## MODIFIED Requirements

### Requirement: Recurring screen on the fingerprint
`/recurring` SHALL render on the fingerprint with the rule list and the rule form (title, aspect, weekdays, slot, checklist template, and the class field only when the aspect is the Uni aspect); delete keeps its confirmation. From 1280 px the rule list runs in two columns (gate 5, Q11); "New rule" in the page head is a secondary (glass) pill (gate 5, Q3) and the empty state carries its own add, with no header copy about a new rule (gate 4 pick). (S15)

**Reason**: Scenario dropped: "Rules sit in two columns from 1280": the top edges of the rule rows at two widths, geometry cut by S10; the two-column clause is no longer asserted (accepted gap, listed in the coverage report).

#### Scenario: No rules shows the empty copy
- **WHEN** no recurring rule exists and `/recurring` is opened
- **THEN** it reads the heading "No recurring rules yet" and offers adding a rule
- **proof:** e2e

#### Scenario: Class field only for the Uni aspect
- **WHEN** Rue opens the rule form with the aspect Health, then switches the aspect to the Uni aspect
- **THEN** no Class field is shown for Health, and a Class field appears for Uni
- **proof:** e2e ("Scenario: Rule class fields appear only for the Uni aspect")

#### Scenario: Long checklist template stays usable
- **WHEN** a rule with a 25-item checklist template of 120-character items is edited on a phone
- **THEN** every item can be reached and edited, and the rule saves
- **proof:** e2e
