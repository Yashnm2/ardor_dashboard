Design the “Team Tasks” page for an internal VC platform called “6igma Investment OS”.

Do not design this as a generic task management tool. This page is an internal investment execution workspace where:

* A lead can assign tasks, monitor team deadlines and intervene when tasks are overdue.
* Each team member can immediately see what they need to do next.
* Tasks stay linked to investment workflow sources such as Due Diligence, Q&A, Investment Memo, IC Review and Portfolio.

Keep the product simple and action-oriented. Users should not need to select many views, queues or filters before understanding what requires attention.

VISUAL STYLE

Keep the existing 6igma dashboard style:

* Light grey background
* White rounded cards with subtle borders and shadows
* Purple primary actions: #7030A0
* Deep green for completed / on-track signals: #005128
* Red for overdue or critical alerts
* Orange/yellow for approaching deadline or external dependency
* Blue/purple for in-progress or review-needed items
* Compact professional typography
* Desktop-first and responsive
* No horizontal scrolling

PAGE HEADER

Show:

* Title: Team Tasks
* Subtitle: Track actions, owners and deadlines across investment activities
* Search field
* Notification bell icon
* User profile
* Primary button: + Add Task

1. USE ONLY TWO MAIN VIEWS

At the top of the page, show only two tabs:

* My Tasks
* Team Tasks

Do not show:

* All Tasks
* Work Queues
* Saved Views
* Complex Group By controls
* Too many page-level filters

Logic:

* My Tasks = personal task view for the logged-in user.
* Team Tasks = management view for the lead to track team execution and deadlines.

For the main prototype, show Team Tasks as selected because the user is a lead.

2. REMOVE GENERIC KPI CARDS

Do not use large generic KPI cards such as:

* Total Tasks
* In Progress
* Overdue
* Due This Week
* Waiting on Founder

Replace them with practical actionable sections that show exactly what needs attention.

3. TEAM TASKS VIEW — PENDING ACTIONS

At the top of Team Tasks, create a section called:

Pending Actions

Purpose:
Immediately show the most important tasks requiring attention from the lead.

Use a compact actionable card list with no more than 4–5 items.

Automatically sort Pending Actions in this order:

1. Overdue tasks
2. High-priority tasks due today
3. High-priority tasks due tomorrow
4. Tasks requiring lead review
5. Tasks waiting on external information, such as founder documents or responses

Each pending action item should include:

* Task title
* Deadline / attention label
* Related company
* Workflow source or stage
* Assigned owner
* Short context line
* Primary action button: Review or Open

Example items:

A. Review MedVault Investor Update — Overdue

* Company: MedVault
* Source: Portfolio Update
* Owner: Kwame A.
* Context: Q1 investor update review is past deadline.
* Label: 5 days late
* Button: Review

B. Review FinVault Cap Table Issue — Due Today

* Company: FinVault
* Source: DD > Requests & Documents > Cap Table
* Owner: Amara Diallo
* Context: Phantom shares identified; founder clarification required.
* Button: Review

C. Finalize CognifyAI IC Memo — Due Tomorrow

* Company: CognifyAI
* Source: IC Review > Investment Memo
* Owner: James Okonkwo
* Context: Memo requires partner review before IC decision.
* Button: Review

D. Request Missing Employment Contracts — Waiting on Founder

* Company: FinVault
* Source: DD > Required Documents
* Owner: Amara Diallo
* Context: Required employment agreements have not been provided.
* Button: Open

Visual labels:

* Overdue = red
* Due Today = orange/red
* Due Tomorrow = orange
* Need Review = purple
* Waiting on Founder = yellow

4. TEAM WORKLOAD SECTION

Below Pending Actions, create a compact section called:

Team Workload

Purpose:
Allow the lead to understand who is busy, who has overdue tasks and who has capacity for new tasks.

Use simple rows, not a complex analytical dashboard.

Each team member row should show:

* Team member name
* Open tasks count
* Due soon count
* Overdue count
* Workload status
* Action button

Example rows:

* Amara Diallo | 8 Open | 3 Due Soon | 1 Overdue | Busy | View
* James Okonkwo | 5 Open | 2 Due Soon | 0 Overdue | Normal | View
* Fatima Sy | 3 Open | 1 Due Soon | 0 Overdue | Available | Assign
* Kwame A. | 4 Open | 1 Due Soon | 1 Overdue | Normal | View

Workload status:

* Available = green
* Normal = neutral / blue
* Busy = yellow
* Overloaded = red

Interaction:

* Clicking View filters Active Tasks to that team member.
* Clicking Assign opens the Add Task modal with that team member already selected.
* If a team member has overdue tasks, show the overdue number in red.
* If a team member has more than 2 overdue tasks, automatically show status: Overloaded.

5. ACTIVE TASKS LIST

Below Team Workload, create a section called:

Active Tasks

Keep controls minimal.

Toolbar:

* Search tasks...
* Owner: All
* Status: All
* Priority: All
* * Add Task

Do not show More Filters, Saved Views or Group By in the main prototype.

Use compact task rows rather than large task cards.

Each task row should show:

* Completion checkbox
* Task title
* Company badge
* Source / Stage
* Owner
* Priority badge
* Working status badge
* Due date or overdue label
* Three-dot action menu

Example task rows:

* Review FinVault cap table discrepancy | FinVault | DD > Cap Table | Amara Diallo | High | In Progress | Due Today
* Prepare CognifyAI IC memo final draft | CognifyAI | IC Review | James Okonkwo | High | Need Review | Due Tomorrow
* Request employment contracts | FinVault | DD > Required Documents | Amara Diallo | High | In Progress | Due 07 Jun
* Review MedVault Q1 investor update | MedVault | Portfolio | Kwame A. | High | In Progress | Overdue — 5 days late

Priority options:

* Low
* High

Manual working status options:

* Not Started
* In Progress
* Need Review
* Completed

Important logic:

* Overdue is not a manually selected working status.
* Overdue is an automatic deadline condition applied when due date has passed and task is not Completed.
* Waiting on Founder can appear as a dependency label or context tag, not as a required main status.

6. AUTOMATIC OVERDUE AND DEADLINE ALERT SYSTEM

Add a simple automatic deadline protection system.

Overdue logic:

* A task becomes Overdue automatically when its due date has passed and status is not Completed.
* Show a red Overdue badge on the task row.
* Show how late the task is, e.g. “5 days late”.
* Move overdue tasks automatically to the top of Pending Actions.
* Move overdue tasks automatically to the top of Do Now in the assigned user’s My Tasks view.
* Update the overdue count in Team Workload.

Deadline approaching logic:

* For High priority tasks, send an alert one day before the due date.
* Show a Due Tomorrow label in orange.
* Move the task into Pending Actions.

Notification recipients:

* Notify the assigned owner when a task becomes overdue.
* Notify the lead when a task becomes overdue.
* Notify both owner and lead when a High priority task is due tomorrow.

Notification examples:

* “Task overdue: Review MedVault investor update was due on 30 May.”
* “Deadline approaching: Finalize CognifyAI IC memo is due tomorrow.”
* “Amara Diallo has 1 overdue task requiring attention.”

Notification UI:

* Use the existing bell icon in the top header.
* Show a small red notification dot when unread deadline alerts exist.
* Clicking the bell opens a compact notification dropdown.

Each notification item should show:

* Task title
* Company
* Assigned owner
* Alert type: Overdue / Due Tomorrow
* Alert timestamp
* Action button: Open Task

7. MY TASKS VIEW

When the user clicks My Tasks, show only tasks assigned to the logged-in user.

Do not create too many categories.

Use only three sections:

A. Do Now
Show:

* Overdue tasks
* High-priority tasks due today
* High-priority tasks due tomorrow
* Tasks requiring the user’s review

B. Waiting
Show:

* Items waiting on founder response
* Items waiting on partner review
* Blocked or dependent tasks

C. Later
Show:

* Other upcoming tasks that are not urgent yet

At the top of My Tasks, show one short personal summary sentence rather than large KPI cards.

Example:
“You have 2 actions requiring attention today and 1 overdue task.”

Example My Tasks content:

Do Now

* Review MedVault investor update — Overdue, 5 days late
* Review FinVault cap table issue — Due Today

Waiting

* Employment contracts request — Waiting on Founder

Later

* Review pipeline update — Due next week

8. ADD TASK MODAL FOR LEAD

When the lead clicks + Add Task, open a simple modal titled:

Create and Assign Task

Keep only essential fields:

* Task title
* Related company
* Source / Stage
* Assign to
* Priority: Low / High
* Due date
* Status: Not Started / In Progress / Need Review / Completed
* Short note

Source / Stage examples:

* Pipeline
* Due Diligence > Requests & Documents
* Due Diligence > Q&A
* Due Diligence > Timeline
* Investment Memo
* IC Review
* Portfolio Update

Buttons:

* Cancel
* Assign Task

After saving:

* Show a small confirmation toast: “Task assigned to Amara Diallo.”
* Add the task to Team Tasks.
* Add the task to the assigned person’s My Tasks view.
* Preserve the link to the original company and source item.

9. TASK DETAIL DRAWER

When a user clicks a task row, open a simple right-side drawer.

Show:

* Task title
* Related company
* Source / Stage
* Owner
* Created by
* Priority
* Working status
* Due date
* Deadline condition if applicable: Due Today / Due Tomorrow / Overdue
* Number of days overdue, if applicable
* Short note
* Comments
* Activity history
* Link back to original source item

Actions:

* Mark Complete
* Edit Task
* Reassign
* Change Due Date
* Add Comment
* Open Source

For overdue tasks:

* Show the red Overdue badge prominently.
* Show original due date.
* Show number of days overdue.

10. THREE-DOT QUICK ACTION MENU

Each task row should have a short, clickable three-dot action menu.

Menu behavior:

* Open only on click, not hover.
* Stay open while the cursor moves inside the menu.
* Close when the user selects an action, clicks outside, clicks the icon again or presses Escape.

Menu items:

* View Details
* Mark Complete
* Reassign
* Change Due Date
* Add Comment
* Open Source

Keep the menu short and practical.

11. CONNECTION WITH INVESTMENT WORKFLOW

Tasks created from other investment modules should automatically appear in Team Tasks:

* Due Diligence > Requests & Documents
* Due Diligence > Q&A
* Due Diligence > Timeline
* Investment Memo
* IC Review
* Portfolio Updates

Each task must clearly show its origin.

Example:
Request updated diluted cap table

* Company: FinVault
* Source: DD > Requests & Documents > Cap Table
* Owner: Amara Diallo
* Priority: High
* Due date: 06 Jun 2026

Clicking Open Source should take the user back to that original DD item, Q&A question, IC memo or portfolio update.

12. RESPONSIVE REQUIREMENTS

Do not create horizontal scrolling.

Desktop:

* Team Tasks selected
* Pending Actions at the top
* Team Workload below
* Active Tasks list below
* Task detail drawer opens on the right

Smaller desktop:

* Sidebar collapses into an icon-only rail
* Pending Action items stack if needed
* Task list keeps only essential visible columns
* Secondary information appears inside the task drawer

Tablet:

* Sidebar hidden behind menu
* All sections stack vertically
* Task rows become compact stacked cards
* Drawer becomes a full-screen overlay

13. PROTOTYPE STATES TO CREATE

Create these states:

1. Team Tasks view selected for lead

* Pending Actions visible
* Team Workload visible
* Active Tasks visible

2. My Tasks view selected

* Personal summary sentence
* Do Now / Waiting / Later sections

3. - Add Task modal open

* Lead assigning a High-priority DD task to Amara Diallo

4. Task overdue state

* Overdue task at top of Pending Actions
* Red overdue badge and days-late indicator

5. Team Workload overdue state

* Amara row showing 1 overdue task in red

6. Notification bell dropdown open

* Overdue task alert
* Due Tomorrow high-priority alert

7. Task detail drawer open

* Overdue task detail and source link shown

8. Three-dot menu open and clickable

Final goal:
Create a simple and practical Team Tasks page for an investment team. Leads should immediately see pending actions, assign work and prevent missed deadlines. Individual users should click My Tasks and immediately know what to do now, what is waiting and what can be handled later. Overdue and approaching-deadline alerts should happen automatically without requiring users to configure complex views or filters.
