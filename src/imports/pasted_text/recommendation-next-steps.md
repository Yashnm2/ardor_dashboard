Design the “Recommendation & Next Steps” tab in the existing 6igma Investment OS Company Report.

Keep the design clean and action-oriented:

* Compact section header with purple left accent line
* Title only: “Recommendation & Next Steps”
* Light grey background
* White rounded cards
* Minimal text, clear status badges, compact tables
* Edit and Comment icons
* No charts
* No voting
* No page-level horizontal scrolling

Purpose:
This tab should show the analyst’s current recommendation and immediately convert unresolved decision items into trackable next actions.

Important:

* Detailed investment rationale remains in Investment Memo.
* Committee voting remains in IC Review.
* Full DD tracking remains in Due Diligence.
* This tab is a concise decision-and-action workspace.

Use only 3 main cards:

1. Current Recommendation

2. Conditions / Decision Gaps

3. Next Steps & Linked Tasks

4. CURRENT RECOMMENDATION

Create one compact full-width card.

Show:

* Recommendation status selector:

  * Proceed
  * Proceed with Conditions
  * More DD Required
  * Watch
  * Pass
* Selected demo status: Proceed with Conditions
* Current Stage: Due Diligence
* Last Updated: 05 Jun 2026
* Owner: Amara Diallo

Display one short editable rationale paragraph:

“The opportunity appears aligned with the investment thesis and shows promising early validation. Further progress is subject to clarification of ownership, financial assumptions and final deal terms.”

Key Decision Points:

* Thesis Fit: Positive
* Traction: To Validate
* Deal Terms: Missing Data
* DD Status: Open Items Remaining

Actions:

* Edit Recommendation
* Add Comment
* Open Investment Memo

Editing:

* Recommendation rationale uses Rich Text Editor with Write / Preview.
* Support bold, italic, underline, highlight, bullet points and links.
* Keep the displayed rationale concise.

2. CONDITIONS / DECISION GAPS

Create one compact full-width card below Current Recommendation.

Purpose:
Show only the critical unresolved items that affect the investment decision.

Use a simple editable table:

| Condition / Decision Gap | Related Area | Priority | Status | Required Action | Owner |
| Confirm fully diluted cap table and ownership | Funding / Cap Table | High | Open | Request updated cap table | Amara Diallo |
| Validate financial assumptions and runway | Traction & Financial Performance | High | In Review | Review financial model | James Okonkwo |
| Confirm final round terms and remaining allocation | Investment Needs & Funding | High | Missing Data | Follow up with founder | Amara Diallo |
| Review material DD red flags | Due Diligence | Medium | Open | Open DD Workspace | James Okonkwo |

Status options:

* Open
* In Review
* Resolved
* Missing Data
* Waived

Priority options:

* High
* Medium
* Low

Row actions:

* View Source
* Add Note
* Create Task
* Mark Resolved
* Delete

Interactions:

* Allow inline editing.
* Allow + Add Condition.
* Each row can link to Due Diligence, Funding, Traction or another Company Report section.
* Use red badge for High priority, amber for Medium, green for Resolved, grey for Missing Data.

Do not create long narrative analysis inside this card.

3. NEXT STEPS & LINKED TASKS

Create one full-width card below Conditions / Decision Gaps.

Purpose:
Allow the investment lead or analyst to assign actions, monitor deadlines and avoid missing follow-ups.

Header actions:

* * Add Task
* View All Team Tasks

Show a compact task table:

| Next Action | Linked Condition / Area | Owner | Due Date | Priority | Status | Action |
| Request updated cap table from founder | Cap Table Ownership | Amara Diallo | 10 Jun 2026 | High | In Progress | View Task |
| Review updated financial model | Financial Assumptions | James Okonkwo | 12 Jun 2026 | High | Not Started | Start |
| Confirm remaining allocation for 6igma | Round Terms | Amara Diallo | 11 Jun 2026 | High | Waiting on Founder | Follow Up |
| Prepare recommendation update after DD | Investment Memo | Kwame A. | 14 Jun 2026 | Medium | Not Started | Start |

Task status options:

* Not Started
* In Progress
* Waiting on Founder
* Completed
* Overdue

Task behaviour:

* Tasks created here are automatically linked to Team Tasks.
* Clicking View Task opens task details.
* Clicking a linked condition opens the related item.
* Overdue tasks show a visible red Overdue badge.
* Waiting on Founder tasks show amber status.
* Completed tasks can be collapsed or filtered out.

Add Task interaction:
Open a compact drawer with:

* Task Title
* Linked Condition / Related Area
* Owner
* Due Date
* Priority
* Status
* Notes
* Toggle: Link to Team Tasks, enabled by default

Buttons:

* Cancel
* Save Task

GLOBAL ACTION RULES

Read-only mode:

* Cards retain subtle Edit and Comment actions.
* Tables use row-level actions.

Narrative content:

* Use Rich Text Editor only for recommendation rationale or short analyst note.

Structured content:

* Conditions and tasks use flexible editable tables.
* Do not use rich text for status, owner, priority or due date fields.

MISSING DATA RULE

* Any unavailable information shows “Missing Data”.
* Do not leave blank fields.
* Do not invent investment recommendation evidence or conditions.

BACKEND-READY REQUIREMENTS

Design as dynamic components supporting:

* Recommendation status and rationale
* Linked decision gaps
* Condition status and priority
* Tasks linked to conditions and Team Tasks
* Owners and due dates
* Comments
* Last updated timestamp
* Links to Investment Memo and Due Diligence

FINAL LAYOUT

Recommendation & Next Steps

[ Current Recommendation ]
Status + short rationale + key decision points

[ Conditions / Decision Gaps ]
Compact editable table of unresolved investment conditions

[ Next Steps & Linked Tasks ]
Compact task table with owner, deadline, priority and status

Do not add:

* IC voting
* Full investment memo content
* Full DD checklist
* Large KPI cards
* Charts
* Extra note panels

Responsive requirement:

* No page-level horizontal scrolling.
* On smaller screens, table rows become stacked action cards.
* Keep recommendation status and overdue tasks visible first.

Final goal:
Create a clean, practical Recommendation & Next Steps tab where the team can see the current recommendation, identify the few critical decision gaps and immediately assign and track actions linked to Team Tasks.
