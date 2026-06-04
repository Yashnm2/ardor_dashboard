Redesign the existing **Team Tasks module** for the “6igma Ventures – Investment OS” dashboard, using the attached screenshots as the visual reference and current design baseline.

## Main Objective

Improve task visibility and information density so an investment team can immediately understand:

* What requires action now
* Which tasks are overdue or due soon
* Who owns each task
* Which company/deal each task belongs to
* Whether the team workload is balanced
* How to filter and review active tasks quickly

The redesigned UI must feel clean, professional, compact, and easy to scan. Avoid large empty spaces and overly tall task cards.

---

# 1. Preserve Existing Product Style

Keep the existing visual identity and application shell:

## Left Sidebar

Preserve the current left navigation:

* 6igma Ventures logo and “Investment OS”
* Dashboard
* Pipeline
* Due Diligence
* IC Review
* Portfolio
* Activities
* Company Reports
* Documents
* Team Tasks — active state
* Settings

Keep:

* White sidebar background
* Thin divider line
* Purple active menu background for “Team Tasks”
* Minimal outlined navigation icons
* Clean enterprise SaaS appearance

## Top Header

Preserve:

* Page title: **Team Tasks**
* Subtitle: **Track team to-dos by deal, stage, and owner**
* Search bar on the right: “Search companies, deals...”
* Notification bell
* User avatar

## Visual System

Use the existing interface style:

* Primary purple: approximately `#7531A8` or matching the current design
* Light purple active highlights
* White background
* Very light gray page background: approximately `#F8F9FC`
* Thin neutral borders: approximately `#E5E7EB`
* Dark navy text for primary information
* Muted gray text for metadata
* Green company/deal pills where appropriate
* Red overdue badges
* Orange due-today / due-soon badges
* Soft blue in-progress badges
* Rounded corners, subtle shadows only where needed
* Font style similar to Inter
* Compact spacing and clear hierarchy

Create desktop frames at approximately **1440px width**.

---

# 2. Create Two Main Desktop Frames

Create two polished desktop frames representing the two tab states:

1. **My Tasks — Active tab**
2. **Team Tasks — Active tab**

Both frames should use the same app shell, navigation, header, and visual design.

Tabs below the header:

* My Tasks
* Team Tasks

Active tab should have:

* Purple text
* Purple underline
* Clear selected state

---

# 3. Frame 1: My Tasks — Optimized Personal Overview

## Purpose

This page should help an individual user immediately identify all tasks requiring personal attention, with no risk of missing an overdue, urgent, blocked, or upcoming task.

## Replace the Current Single Sentence Summary

Remove the plain sentence:
“You have 0 actions requiring attention today and 1 overdue task.”

Replace it with a compact, clickable summary strip directly under the tabs.

### Summary Metric Cards / Chips

Display 6 small horizontal metric cards:

1. **Overdue**

   * Count: `1`
   * Red accent
   * Small warning icon

2. **Due Today**

   * Count: `2`
   * Orange accent

3. **Due Tomorrow**

   * Count: `3`
   * Yellow/orange accent

4. **In Progress**

   * Count: `5`
   * Blue accent

5. **Waiting / Blocked**

   * Count: `2`
   * Gray or muted purple accent

6. **Completed This Week**

   * Count: `8`
   * Green accent

Each metric card should:

* Be compact, approximately 150–175px wide and 64–72px high
* Display the count prominently
* Include the label underneath or next to it
* Be clickable as a filter
* Avoid taking too much vertical space

## Quick Action Filter Row

Below the metric cards, add a compact filter/action row:

Left side:

* Search field: `Search tasks...`
* Filter chips:

  * `Priority: All`
  * `Source: All`
  * `Company: All`
  * `Sort: Due Date`

Right side:

* Secondary button: `View: List`
* Primary purple button: `+ Add Task`

Use small labelled dropdown chips rather than large input fields.

---

## My Tasks Sections

Organize tasks into three sections:

### A. Do Now

Section title: **Do Now**
Subtitle: `Overdue, due today, and high-priority actions`

On the right of the section header:

* `3 tasks`
* Link/button: `View all`

Use compact task rows rather than large cards.

#### Task Row Design

Each task row should be approximately 64–72px high and show:

Left:

* Checkbox
* Task title in bold
* Secondary metadata line: `Company · Source · Owner`

Middle/right:

* Priority badge
* Status badge
* Due-date badge
* Three-dot action menu

#### Use Sample Tasks:

1. **Review MedVault Q1 investor update**

   * Company: MedVault
   * Source: Portfolio Update
   * Owner: Kwame Asante
   * Priority: High
   * Status: In Progress
   * Due: `Overdue · 5 days`
   * Red due badge

2. **Review FinVault cap table discrepancy**

   * Company: FinVault
   * Source: DD > Cap Table
   * Owner: Me
   * Priority: High
   * Status: Needs Review
   * Due: `Due Today`
   * Orange due badge

3. **Approve SigmaRemote DD follow-up questions**

   * Company: SigmaRemote
   * Source: Due Diligence
   * Owner: Me
   * Priority: Medium
   * Status: Draft Ready
   * Due: `Due Today`
   * Orange due badge

For the first overdue row, use a subtle light-red background highlight or red left border to make it impossible to miss.

---

### B. Coming Up

Section title: **Coming Up**
Subtitle: `Tasks due within the next 7 days`

Show 3 compact task rows:

1. **Finalize CognifyAI IC memo**

   * Company: CognifyAI
   * Source: IC Review > Investment Memo
   * Owner: Me
   * Priority: High
   * Status: Partner Review
   * Due: `Tomorrow`

2. **Prepare Synscribe group call summary**

   * Company: Synscribe
   * Source: Pipeline
   * Owner: Me
   * Priority: Medium
   * Status: Not Started
   * Due: `05 Jun`

3. **Review Eazy Digital contract flags**

   * Company: Eazy Digital
   * Source: Due Diligence
   * Owner: Me
   * Priority: High
   * Status: In Progress
   * Due: `06 Jun`

---

### C. Waiting / Blocked

Section title: **Waiting / Blocked**
Subtitle: `Actions pending external input or internal approval`

Show 2 compact rows:

1. **Await founder clarification on revenue reconciliation**

   * Company: Fineksi
   * Source: DD > Financials
   * Owner: Me
   * Status: Waiting Founder
   * Due: `Waiting 3 days`

2. **Await partner approval for next meeting**

   * Company: Synscribe
   * Source: Pipeline
   * Owner: Me
   * Status: Waiting Partner
   * Due: `Waiting 2 days`

Use muted styling for blocked/waiting tasks, but keep them visible.

---

# 4. Frame 2: Team Tasks — Compact Team Monitoring View

## Purpose

This page should let the investment team monitor all pending actions, workload distribution, and active tasks without needing to scroll through oversized cards.

## Tab State

Activate the **Team Tasks** tab with purple underline.

## Top Summary Bar

Display a compact team-level summary row with 5 metric cards:

1. **Pending Actions** — `12`
2. **Overdue** — `3`
3. **Due Today** — `4`
4. **High Priority** — `6`
5. **Team Members at Capacity** — `2`

Keep the cards compact and visually consistent with the My Tasks page.

---

# 5. Team Tasks > Pending Actions Section

## Main Change Required

The current Pending Actions cards are too tall and consume too much space. Replace them with a highly scannable compact table/list component.

## Section Header

Title: **Pending Actions**
Subtitle: `Tasks requiring review or follow-up across active deals`

Right side:

* Link: `View all`
* Dropdown button: `Sort: Urgency`

## Compact Filter Chips

Directly under the header, add one compact filter row:

* `All`
* `Overdue`
* `Due Today`
* `High Priority`
* `Due Diligence`
* `IC Review`
* `Portfolio`

The selected filter can be `All` using a soft-purple filled state.

## Compact Pending Action Table

Use a clean table with approximately 52–60px rows.

### Columns:

* Checkbox
* Task
* Company
* Source
* Owner
* Priority
* Status / Due
* Action

### Sample Rows:

1. Review MedVault Q1 investor update

   * MedVault
   * Portfolio Update
   * Kwame Asante
   * High
   * Overdue · 5 days
   * Button: `Review`

2. Review FinVault cap table discrepancy

   * FinVault
   * DD > Cap Table
   * Amara Diallo
   * High
   * Due Today
   * Button: `Review`

3. Finalize CognifyAI IC memo

   * CognifyAI
   * IC Review > Memo
   * James Okonkwo
   * High
   * Due Tomorrow
   * Button: `Review`

4. Confirm SigmaRemote data room completeness

   * SigmaRemote
   * Due Diligence
   * Phong Nguyen
   * Medium
   * Due 05 Jun
   * Button: `Open`

5. Follow up with Synscribe on group call availability

   * Synscribe
   * Pipeline
   * Khang Nguyen
   * Medium
   * Due 06 Jun
   * Button: `Open`

Use:

* Red badges for overdue
* Orange badges for due today
* Light yellow badges for due tomorrow
* Small priority pills
* Minimal row separators
* Hover state
* Three-dot menu for additional actions

Do not use tall standalone cards.

---

# 6. Team Workload Section

## Purpose

Create a new section underneath Pending Actions to show whether team members are overloaded or have capacity for additional assignments.

## Section Header

Left:

* Title: **Team Workload**
* Subtitle: `Monitor ownership, capacity, and urgent task allocation`

Right:

* Labelled view switcher: `View: Workload`
* Dropdown options:

  * Workload Table
  * Capacity
  * By Owner
  * By Stage

Also include:

* Filter chip: `Team: Investment`
* Filter chip: `Period: This Week`

## Default View: Workload Table

Create a compact table with these columns:

* Team Member
* Active Tasks
* Overdue
* Due Today
* Due This Week
* High Priority
* Capacity
* Action

### Sample Data:

1. **Khang Nguyen**

   * Active Tasks: 8
   * Overdue: 2
   * Due Today: 1
   * Due This Week: 5
   * High Priority: 3
   * Capacity: `High Load`
   * Capacity progress bar: 85%
   * Action: `View`

2. **Phong Nguyen**

   * Active Tasks: 6
   * Overdue: 0
   * Due Today: 2
   * Due This Week: 4
   * High Priority: 2
   * Capacity: `Balanced`
   * Progress bar: 60%
   * Action: `View`

3. **Kwame Asante**

   * Active Tasks: 5
   * Overdue: 1
   * Due Today: 0
   * Due This Week: 3
   * High Priority: 1
   * Capacity: `Balanced`
   * Progress bar: 50%
   * Action: `View`

4. **Amara Diallo**

   * Active Tasks: 3
   * Overdue: 0
   * Due Today: 1
   * Due This Week: 2
   * High Priority: 1
   * Capacity: `Available`
   * Progress bar: 35%
   * Action: `View`

5. **James Okonkwo**

   * Active Tasks: 7
   * Overdue: 0
   * Due Today: 0
   * Due This Week: 4
   * High Priority: 3
   * Capacity: `High Load`
   * Progress bar: 78%
   * Action: `View`

## Capacity Styling

Use simple compact capacity indicators:

* Available: green badge
* Balanced: blue badge
* High Load: orange badge
* Overloaded: red badge

The `View` action should appear as a small outlined button or clickable text. Clicking it would open that team member’s task list or workload detail panel.

## Create One Additional Component State

Create an alternate component state for the `View: Capacity` option:

* Display team members as compact horizontal workload bars
* Each row shows avatar, name, workload percentage, overdue count, and available capacity
* This can be shown as an interactive variant, not necessarily a separate full page

---

# 7. Active Tasks Section

## Purpose

Allow the user to browse all ongoing tasks with clear filters while keeping the filter area compact.

## Section Header

Left:

* Title: **Active Tasks**
* Subtitle: `All open work items across deals and investment stages`

Right:

* Button: `Export`
* Primary button: `+ Add Task`

## Compact Labelled Filter Bar

Add a single-row filter bar with clear named filter dropdowns.

Use compact pill-style dropdowns:

* `Status: All Open`
* `Owner: Anyone`
* `Priority: All`
* `Due: Any Time`
* `Stage: All`
* `Source: All`
* `Sort: Due Date`

At the end of the row:

* Secondary small button: `More Filters`
* Text button: `Clear All`

Important:

* Each filter must include its category name, not just the selected option.
* Keep the controls small and horizontal.
* Avoid large search/filter panels taking vertical space.

## Active Tasks View Toggle

Above the list or in the section header add:

* `View: Table`
* Alternate options: `List`, `Board`, `Calendar`

Default should be **Table** because it provides the strongest overview.

## Active Tasks Table

Columns:

* Task
* Company
* Stage
* Owner
* Priority
* Status
* Due Date
* Updated
* Action

Show 6 sample rows, using tasks from:

* MedVault
* FinVault
* CognifyAI
* SigmaRemote
* Synscribe
* Eazy Digital

Use compact row height and clear badges.

---

# 8. Task Row / Quick Action Behaviour

Design the three-dot action menu for any task row.

When clicking the three-dot icon, show a compact dropdown menu with:

* View Details
* Mark as Completed
* Edit Task
* Reassign Owner
* Change Due Date
* Add Note
* Archive Task

For overdue tasks, include:

* Escalate

Use a simple white dropdown with subtle shadow and small icons.

## View Details Interaction

Clicking task title or `View Details` should open a right-side drawer, approximately 420px wide.

The task detail drawer should include:

* Task title
* Company
* Source / linked module
* Owner
* Priority
* Status
* Due date
* Description
* Related document or company report link
* Activity / comments
* Buttons:

  * Mark Complete
  * Update Status
  * Add Comment

Do not overcrowd the main table with this information; keep it in the drawer.

---

# 9. Layout and Spacing Rules

Apply the following layout rules:

* Reduce excessive vertical padding compared to the current design.
* Show at least 5 Pending Action rows without scrolling on a standard desktop screen.
* Use task tables and compact rows rather than tall cards.
* Maintain generous enough spacing to remain readable, but prioritize scanability.
* Section spacing: approximately 24px between sections.
* Internal card padding: approximately 16–20px.
* Compact table row height: approximately 52–60px.
* Badge height: approximately 22–24px.
* Filter chip height: approximately 32–36px.
* Metric summary card height: approximately 64–72px.

---

# 10. Responsive and Component Requirements

Create reusable components for:

* Summary metric card
* Filter chip dropdown
* Task table row
* Priority badge
* Due-date badge
* Status badge
* Capacity bar
* Three-dot action menu
* View switcher
* Right-side task detail drawer

Use variants for:

* Overdue / Due Today / Due Tomorrow / Normal due badge
* High / Medium / Low priority
* In Progress / Waiting / Completed / Needs Review status
* My Tasks active tab / Team Tasks active tab
* Table view / Capacity view

---

# 11. Expected Final Result

The result should feel like a refined investment operations dashboard where:

* The user instantly sees urgent work at the top.
* Overdue tasks cannot be missed.
* Team Tasks uses compact rows rather than oversized cards.
* Team Workload clearly shows capacity and supports a `View` action.
* Active Tasks filters are clearly labelled but take minimal space.
* The overall interface stays consistent with the current 6igma Ventures Investment OS design.
* The screen feels practical for daily deal tracking, DD follow-up, IC tasks, and portfolio monitoring.

Do not redesign the whole application from scratch. Improve the existing Team Tasks module while preserving the visual identity, navigation structure, and existing product language.
