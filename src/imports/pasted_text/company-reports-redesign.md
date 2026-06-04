Redesign the default empty state of the existing “Company Reports” page in 6igma Investment OS.

Do not leave the page blank with only the message “Select a company from the Pipeline to view its full report.”

Instead, make Company Reports a useful report library and quick-access hub where the investment team can find, open, continue editing, and review company reports directly.

Keep the existing 6igma visual style:

* Light grey background
* White rounded cards with subtle borders and shadows
* Purple primary actions: #7030A0
* Deep green positive indicators: #005128
* Clean, compact, investor-friendly layout
* Responsive design with no horizontal scrolling

PAGE HEADER

Keep:

* Page title: Company Reports
* Subtitle: Full company profiles and investment memos
* Global search and user profile in the top header

Add page-level actions:

* Search Reports
* Filter Reports
* Open Recent Report
* Export Report, only after a company is selected

Do not require users to go back to Pipeline before accessing a report.

1. SUMMARY CARDS

At the top of the Company Reports landing page, add compact KPI cards:

* Total Company Reports
* Reports Updated This Week
* Reports in Due Diligence
* Investment Memos in Progress
* Reports Ready for IC
* Reports Needing Attention

Each card should be clickable and filter the report list below.

2. RECENTLY VIEWED / RECENTLY UPDATED REPORTS

Add a “Recently Viewed” or “Recently Updated” section near the top.

Show 3–4 compact company report cards.

Each card should include:

* Company logo
* Company name
* Sector
* Current pipeline stage
* Recommendation badge: Proceed / Watch / Pass / Invested
* Overall score
* Last updated date
* Report owner
* Small progress label, e.g. Summary Complete, DD In Progress, Memo Draft, IC Ready

Actions:

* Open Report
* Continue Editing
* More actions menu

Example reports:

* FinVault — Fintech — Due Diligence — Proceed — Score 8.3
* CognifyAI — Applied AI — IC Review — Proceed — Score 8.5
* InsurFlow — Insurtech — Group Call — Watch — Score 7.4
* ClimateGrid — Climate Infrastructure — Term Negotiation — Proceed — Score 8.5

3. ALL COMPANY REPORTS LIST

Below recent reports, add an “All Company Reports” section.

Use a compact table or responsive list with columns:

* Company
* Sector
* Current Stage
* Recommendation
* Overall Score
* Memo Status
* DD Status
* Owner
* Last Updated
* Action

Memo Status examples:

* Not Started
* Drafting
* Ready for Review
* Finalized

DD Status examples:

* Not Started
* In Progress
* Issues Found
* Cleared
* Ready for IC

Actions:

* Open Report
* Continue Memo
* Export
* More actions

Add labelled filters above the list:

* Search company reports...
* Stage: All
* Recommendation: All
* Memo Status: All
* Owner: All
* More Filters

Do not use unlabeled “All” dropdowns.

4. NEEDS ATTENTION PANEL

Add a compact “Needs Attention” panel to highlight report-related actions.

Show items such as:

* FinVault: 3 missing DD documents
* CognifyAI: IC memo awaiting partner review
* InsurFlow: recommendation not updated after group call
* ClimateGrid: term summary requires confirmation

Each alert should include:

* Company
* Issue
* Priority badge
* Owner
* Action button: Review Now

5. REPORT COMPLETION / STATUS INDICATOR

Show report completion status for each company.

Example progress states:

* Basic Profile Complete
* Product & Market Reviewed
* DD In Progress
* Investment Memo Drafted
* Ready for IC
* Recommendation Pending

Use small progress bars or status badges, not large charts.

6. OPENING A COMPANY REPORT

When a user clicks a report row or “Open Report” button:

* Open the full Company Profile / Investment Report page already designed
* Preserve the Kruncher-style left navigation:
  Company Summary, Management Team, Product / Tech Solution, Market, Business Model, Traction & Milestones, Go To Market, Competitive Landscape, Investment Needs and Funding, Co-Investments / Exit Opportunities, News, Documents & Meetings, Investment Memo, Recommendation & Next Steps

7. EMPTY SEARCH STATE

Only show an empty state when the user searches or filters and there are no results.

Empty state message:
“No company reports match your current filters.”

Actions:

* Clear Filters
* View All Reports

Do not use the current blank default state.

8. RESPONSIVE REQUIREMENTS

Desktop:

* Summary cards at top
* Recent reports card row
* All Reports table below
* Needs Attention panel either on the right or below the recent reports section

Compact desktop / laptop:

* Sidebar collapses to icon-only rail
* Summary cards wrap
* Report list remains readable
* Hide secondary fields inside row details if needed

Tablet:

* Use stacked report cards instead of a wide table
* Hide sidebar behind menu
* No horizontal scrollbar

Final goal:
Turn Company Reports from an empty placeholder page into a useful report library and analysis hub. Users should immediately see recent reports, report statuses, memos in progress, items needing attention, and be able to open any company report directly without returning to the Pipeline page.
