Refine the existing “Investment Overview” Dashboard for 6igma Investment OS.

Keep the current visual style:

* Light grey background
* White rounded cards
* Purple accents
* Clean professional typography
* Existing sidebar and top search bar
* No page-level horizontal scrolling

Main goal:
Optimize the dashboard for an investment lead or partner. The first screen should prioritise actions, risks and priority deals, not only descriptive charts.

REORDER THE PAGE LAYOUT

1. Compact KPI Summary Bar — top row

2. Action Required / Risk & Alerts + Priority Deals — second row

3. Investment Funnel + Company Breakdown — third row

4. Portfolio Snapshot + Recent Activity — fourth row

5. COMPACT KPI SUMMARY BAR

Move the KPI cards to the top of the dashboard, directly under the page header.

Use one compact horizontal summary row with these metrics:

* Active Deals
* Due Diligence
* IC Review
* Portfolio Companies
* Overdue Actions
* Missing Documents
* High Conviction
* Watch / Passed

Keep KPI cards small and consistent.
Use status colours:

* Purple = active workflow
* Red = urgent / overdue / missing documents
* Green = high conviction / healthy portfolio
* Grey = neutral

KPI cards must be clickable and filter the relevant workspace.

2. ACTION REQUIRED / RISK & ALERTS

Move this card near the top-left, directly below the KPI row.

Rename card:
Action Required

Show only items requiring follow-up or decision.

Each alert row should display:

* Alert title
* Related company
* Severity badge: Urgent / Action Required / Watch
* Owner
* Due date
* Quick action button

Demo rows:

* Missing DD documents | FinVault | Urgent | Amara Diallo | Due 06 Jun | Open DD
* IC vote overdue | CognifyAI | Action Required | Kwame A. | Overdue | Open IC Review
* Runway below 6 months | Portfolio Company | Urgent | James Okonkwo | Review Now | Open Portfolio
* Founder follow-up due this week | InsurFlow | Watch | Fatima Sy | Due 09 Jun | Create Task

Display urgent items first.
Add small link: View All Alerts

3. PRIORITY DEALS

Place Priority Deals at the top-right beside Action Required.

Keep only the most important active deals.

Each priority deal row should show:

* Company
* Sector
* Current Stage
* Risk level
* Score
* Owner
* Next Action
* Due Date

Demo display:

* FinVault | Fintech | Due Diligence | Medium Risk | 8.3 | AD | Review cap table | 10 Jun
* CognifyAI | Applied AI | IC Review | Low Risk | 8.5 | JO | Complete IC vote | 29 May
* ClimateGrid | Climate Infrastructure | Term Negotiation | Low Risk | 8.5 | JO | Confirm pro-rata terms | 03 Jun

Actions:

* Open Company
* Create Task
* Move Stage

Add link:
View All Pipeline

Important:
Next Action and Due Date must be clearly visible; do not show only a descriptive sentence.

4. INVESTMENT FUNNEL

Move Investment Funnel below Action Required.

Keep the current funnel visual, but make it slightly more compact.

Stages:

* Sourced
* Intro Call
* Group Call
* Due Diligence
* IC Review
* Watchlist
* Portfolio

Interaction:

* Clicking a stage filters the Pipeline page by that stage.
* Show number of companies per stage.
* Keep total company count in the card header.

5. COMPANY BREAKDOWN

Place beside Investment Funnel.

Keep the chart compact with toggle:

* Funding Stage
* Industry
* Geography

Interaction:

* Clicking a chart segment filters the Pipeline list.
* Show count and percentage in legend.
* Do not make this card larger than Action Required or Priority Deals.

6. PORTFOLIO SNAPSHOT

Place below Investment Funnel.

Show a compact portfolio table:

* Company
* Investment Date
* Ownership
* Latest Revenue / ARR
* Runway
* Health
* Next Action
* Last Update

Important:

* Highlight companies with runway below 6 months.
* Health badges: Green / Yellow / Red.
* Make Next Action readable, not cut off excessively.
* Add link: View Full Portfolio.

7. RECENT ACTIVITY

Place beside Portfolio Snapshot.

Show latest activities only:

* Activity description
* Company
* Date
* Related action link

Examples:

* IC memo finalised and distributed | CognifyAI | 25 May | Open Memo
* Cap table uploaded — pending review | FinVault | 24 May | Review File
* Term sheet call completed | ClimateGrid | 23 May | View Notes

Keep the card short and scrollable internally if needed.

8. USER JOURNEY RULES

The dashboard should answer these questions immediately:

* What requires my attention today?
* Which deals are the highest priority?
* What decisions or deadlines are approaching?
* How is the overall pipeline performing?
* Which portfolio companies need support?

Therefore:

* Urgent actions must appear above overview charts.
* Charts should support navigation but should not dominate the first view.
* Every action-required item must link directly to the relevant workspace: DD, IC Review, Company Report, Team Task or Portfolio.

9. RESPONSIVE RULES

Desktop:

* KPI bar at top.
* Action Required and Priority Deals side by side.
* Funnel and Breakdown side by side.
* Portfolio Snapshot and Recent Activity side by side.

Compact desktop:

* KPI cards wrap into two rows.
* Action Required appears before Priority Deals.
* No content clipping.

Tablet / mobile:

* Stack sections vertically in priority order:

  1. KPI Summary
  2. Action Required
  3. Priority Deals
  4. Investment Funnel
  5. Company Breakdown
  6. Portfolio Snapshot
  7. Recent Activity

Do not use page-level horizontal scrolling.

Required prototype states:

1. Default dashboard with the revised layout.
2. Action Required card showing urgent and overdue items.
3. Priority Deals card showing visible next actions and due dates.
4. KPI card selected to filter relevant workflow.
5. Funnel stage selected.
6. Portfolio row with red runway alert.
7. Responsive version without horizontal scrolling.

Final goal:
Create an action-first investment dashboard. Leads and partners should see urgent risks, pending decisions and priority deals immediately, while pipeline charts and portfolio monitoring remain available as secondary overview information.
