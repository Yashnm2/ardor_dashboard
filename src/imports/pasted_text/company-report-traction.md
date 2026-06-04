Design the “Traction & Milestones” section inside the existing Company Report page for 6igma Investment OS.

Do not redesign the full Company Report. Keep the same simple report-style design used across the existing sections:

* Compact section header with a thin vertical purple line on the left
* Title only: “Traction & Milestones”
* No subtitle under the section title
* Light grey page background
* White cards with soft borders and rounded corners
* Compact professional typography
* Purple accent for actions and active states
* Source metadata at the bottom-left of every main card
* Edit and Comment icon buttons at the bottom-right of every main card
* Responsive layout with no horizontal scrolling

MAIN GOAL

Create a clean Traction & Milestones section where investors can understand, at one glance:

* Latest user or customer metrics
* Latest revenue and profitability metrics
* 12-month performance trends
* Achieved milestones
* Planned milestones
* Detailed operating and financial performance
* Missing information that has not yet been provided

Important context:
There is no separate Financials tab in this Company Report. Therefore, key financial performance information should be included inside Traction & Milestones.

Keep the page presentation-focused and easy to read. Do not turn it into a heavy operational dashboard.

DATA AND LABEL RULES

Use flexible metric labels based on the company’s business model.

Examples:

* SaaS: MRR, ARR, Active Users, Churn
* D2C / Retail: Monthly Revenue, Annualized Revenue Run Rate, Paying Customers, Repeat Purchase Rate
* Marketplace: GMV, Take Rate, Active Buyers / Sellers
* Fintech: TPV, Revenue, Active Accounts, Default Rate

Important:

* Do not force MRR or ARR for every business.
* If a metric does not apply, show “N/A” with a short reason.
* If information has not been provided, show “Missing Data”.
* Do not invent financial or traction numbers.
* Any calculated figure should be labelled “Calculated”.
* Any company-provided figure should be labelled “Company Reported”.
* Any externally checked figure may be labelled “Verified”.

PROTOTYPE DATA RULE

Populate the prototype with neutral generic demo data so the UI does not appear empty.

Do not use a specific company name or industry-specific wording.

Label data in the UI as:

* Company Reported
* Calculated
* Missing Data
* N/A

Example demo values may be used only to illustrate layout:

* Paying Customers: 2,450
* Monthly Revenue: US$125K
* Annualized Revenue Run Rate: US$1.50M
* Total Revenue: US$1.18M YTD
* Gross Margin: 56%
* Net Profit / Loss: (US$32K) monthly
* Runway: 14 months

The final product must be designed to replace these demo values dynamically from backend data.

USE ONLY THESE FOUR MAIN CARDS

1. Latest Metrics Snapshot
2. Performance Trends — Last 12 Months
3. Milestones
4. Traction & Financial Performance

Do not add extra summary cards or separate Key Notes cards.

1. LATEST METRICS SNAPSHOT CARD

Create one full-width card directly below the section header.

Card title:
Latest Metrics Snapshot

Helper text:
“Latest available operating and financial indicators.”

Inside the card, show six compact KPI tiles.

KPI Tile 1:

* Default Label: Users / Customers
* Demo Value: 2,450
* Period: Latest Month
* Trend: +18% vs prior month
* Status: Company Reported

KPI Tile 2:

* Default Label: MRR / Monthly Revenue
* Demo Value: US$125K
* Period: Latest Month
* Trend: +12% vs prior month
* Status: Company Reported

KPI Tile 3:

* Default Label: ARR / Annualized Revenue Run Rate
* Demo Value: US$1.50M
* Period: Latest Month Annualized
* Trend: +12% vs prior month
* Status: Calculated

KPI Tile 4:

* Default Label: Total Revenue
* Demo Value: US$1.18M
* Period: Year to Date
* Trend: +34% vs prior year period
* Status: Company Reported

KPI Tile 5:

* Default Label: Gross Margin
* Demo Value: 56%
* Period: Latest Month
* Trend: -2 percentage points vs prior month
* Status: Company Reported

KPI Tile 6:

* Default Label: Net Profit / Loss or Burn Rate
* Demo Value: (US$32K)
* Period: Latest Month
* Trend: Improved by 8% vs prior month
* Status: Company Reported

Tile design:

* Compact rectangular metric tiles inside one main white card
* Metric label at top
* Main value prominent
* Small period and trend underneath
* Small status badge
* Green text for positive improvement
* Amber or red text for deterioration or loss
* Grey badge for Missing Data
* Neutral badge for N/A

Metric configuration rule:

* Each tile label must be editable.
* Analyst can switch metric labels depending on business model.
* Examples:

  * Replace MRR with Monthly Revenue
  * Replace ARR with Annualized Revenue Run Rate
  * Replace Revenue with GMV
  * Replace Users with Active Accounts
  * Replace Burn Rate with Net Profit / Loss or Runway

Footer:

* Source: Dynamic Backend Data
* Updated: Latest Reporting Period
* Bottom-right icons: Edit, Comment

2. PERFORMANCE TRENDS — LAST 12 MONTHS CARD

Create one full-width card below Latest Metrics Snapshot.

Card title:
Performance Trends — Last 12 Months

Purpose:
Show the latest monthly operating and financial trend in a simple, readable format.

Inside this card, show three equal-width line charts on desktop.

A. USERS / CUSTOMERS CHART

Chart title:
Users / Customers

Default metric:
Paying Customers

Demo monthly data:

* Jul: 1,020
* Aug: 1,110
* Sep: 1,180
* Oct: 1,260
* Nov: 1,340
* Dec: 1,470
* Jan: 1,590
* Feb: 1,680
* Mar: 1,840
* Apr: 2,010
* May: 2,230
* Jun: 2,450

Display:

* Single clean line chart
* X-axis: latest 12 months
* Y-axis: customer count
* Tooltip on hover
* Latest month value highlighted

Configurable metric alternatives:

* Registered Users
* Monthly Active Users
* Paying Customers
* Active Customers
* Transactions

B. REVENUE CHART

Chart title:
Revenue

Default metric:
Monthly Revenue

Demo monthly data:

* Jul: US$54K
* Aug: US$58K
* Sep: US$62K
* Oct: US$68K
* Nov: US$74K
* Dec: US$81K
* Jan: US$87K
* Feb: US$91K
* Mar: US$99K
* Apr: US$108K
* May: US$116K
* Jun: US$125K

Display:

* Single clean line chart
* X-axis: latest 12 months
* Y-axis: revenue
* Currency-formatted tooltip
* Latest month value highlighted

Configurable metric alternatives:

* Monthly Revenue
* MRR
* GMV
* Net Revenue
* TPV

C. PROFIT / LOSS CHART

Chart title:
Net Profit / Loss

Default metric:
Monthly Net Profit / Loss

Demo monthly data:

* Jul: (US$96K)
* Aug: (US$91K)
* Sep: (US$88K)
* Oct: (US$82K)
* Nov: (US$77K)
* Dec: (US$71K)
* Jan: (US$66K)
* Feb: (US$59K)
* Mar: (US$51K)
* Apr: (US$46K)
* May: (US$38K)
* Jun: (US$32K)

Display:

* Single clean line chart
* X-axis: latest 12 months
* Y-axis: profit or loss
* Allow negative values
* Show a subtle zero baseline
* Tooltip on hover
* Latest month value highlighted

Configurable metric alternatives:

* Net Profit / Loss
* EBITDA
* Operating Profit / Loss
* Burn Rate

CHART DESIGN RULES

Keep the charts compact and consistent:

* Line charts only
* One metric per chart
* No dual axis
* No stacked areas
* No decorative visualisations
* No complex legends
* Same height across all three charts
* Same 12-month x-axis format
* Clean tooltip
* Latest value visible and easy to identify

Below the charts, show a short note area:

Trend Summary

Demo content:
“Customer and revenue metrics have increased over the latest 12 months, while monthly net loss has narrowed. Data should be reviewed together with retention, margin and runway metrics before drawing investment conclusions.”

Label:
AI Draft — Review Required

Actions inside the Trend Summary area:

* Review
* Edit
* Approve

Important:
The Trend Summary is designed to be generated by OpenAI API later, based only on backend metrics and available source data. It must never override the underlying numbers.

Missing Data behavior:
If monthly data is unavailable for any chart, show:

* Grey badge: Missing Data
* Helper text: “Monthly data has not been provided for this metric.”

Footer:

* Source: Dynamic Backend Data + AI Draft Summary
* Updated: Latest Reporting Period
* Bottom-right icons: Edit, Comment

3. MILESTONES CARD

Create one full-width card called:
Milestones

Use two internal columns on desktop.

LEFT COLUMN:
Milestone(s) Achieved

Show one short paragraph:
“The company has reported the following milestones achieved during its current operating period:”

Demo bullet points:

* Product Launch: Core product or service launched and available to customers.
* Customer Milestone: Initial customer or user adoption milestone achieved.
* Revenue Milestone: First meaningful commercial revenue generated.
* Partnership Milestone: Key pilot or commercial partnership established.
* Operational Milestone: Supporting operational capability implemented.

Missing Information:

* Achievement dates
* Supporting documents
* Revenue contribution by milestone
* Independent verification

RIGHT COLUMN:
Milestone(s) Planned

Show one short paragraph:
“The company references the following milestones for its next growth phase. These should be treated as plans rather than completed results.”

Demo bullet points:

* Product Expansion: Introduce additional features, products or services.
* Market Expansion: Expand into additional customer groups or geographies.
* Revenue Growth: Increase commercial activity through additional sales channels.
* Partnership Expansion: Develop further strategic or distribution partnerships.
* Team Expansion: Hire for key operational or leadership capabilities.

Missing Information:

* Target dates
* Budget requirements
* Expected financial impact
* Signed supporting agreements
* Clear completion criteria

Display rules:

* Achieved milestones and planned milestones must be clearly separated.
* Planned items must never appear as completed traction.
* Use Missing Data where evidence or timing is unavailable.
* Use paragraph and bullet formatting only.
* Do not use a large timeline diagram.

Footer:

* Source: Company Data
* Updated: Latest Review Date
* Bottom-right icons: Edit, Comment

4. TRACTION & FINANCIAL PERFORMANCE CARD

Create one full-width card called:
Traction & Financial Performance

Purpose:
Present detailed operating traction and key financial performance because there is no separate Financials tab.

Inside the card, show two compact tables.

A. OPERATING TRACTION METRICS TABLE

Columns:

* Metric
* Latest Information
* Reporting Period
* Status / Note

Populate with neutral demo rows:

| Metric | Latest Information | Reporting Period | Status / Note |
| Users / Paying Customers | 2,450 | Latest Month | Company Reported |
| Customer Growth | +18% | Month-on-Month | Calculated |
| Active Usage / Transactions | Missing Data | — | Missing Data |
| Retention / Repeat Purchase | Missing Data | — | Missing Data |
| Churn / Return Rate | Missing Data | — | Missing Data |
| Key Partnerships / Pilots | Initial commercial pilots mentioned | Latest Review | Company Reported |
| Pipeline / Adoption Signal | Missing Data | — | Missing Data |

B. FINANCIAL PERFORMANCE TABLE

Columns:

* Metric
* Previous Period
* Current Period
* Change / Note
* Status

Populate with neutral demo rows:

| Metric | Previous Period | Current Period | Change / Note | Status |
| Revenue | US$880K | US$1.18M | +34% | Company Reported |
| MRR / Monthly Revenue | US$112K | US$125K | +12% | Company Reported |
| ARR / Annualized Revenue Run Rate | US$1.34M | US$1.50M | Calculated annualized figure | Calculated |
| Gross Margin | 58% | 56% | Decreased by 2 percentage points | Company Reported |
| Operating Expenses | Missing Data | Missing Data | Not provided | Missing Data |
| Burn Rate | Missing Data | Missing Data | Not provided | Missing Data |
| Net Profit / Loss | (US$38K) | (US$32K) | Loss narrowed | Company Reported |
| Cash Runway | Missing Data | 14 Months | Latest reported runway | Company Reported |

Below the tables, add a compact financial interpretation area:

Financial Summary

Demo content:
“Revenue and customer metrics show positive growth in the latest period. Gross margin has slightly declined while monthly loss has narrowed. Further information is required on retention, burn rate, cash runway quality and revenue predictability.”

Label:
AI Draft — Review Required

Actions:

* Review
* Edit
* Approve

Important:
This summary is intended for later OpenAI API generation and must remain editable and reviewable by the investment team.

Footer:

* Source: Dynamic Backend Data + AI Draft Summary
* Updated: Latest Reporting Period
* Bottom-right icons: Edit, Comment

5. BACKEND-READY DATA DESIGN REQUIREMENTS

This UI will later be connected to a backend database.

Do not hard-code the interface around the demo data. Design reusable dynamic components.

Each KPI metric should be able to receive:

* metric_name
* metric_value
* unit
* reporting_period
* previous_value
* trend_value
* status
* source_reference
* last_updated

Each monthly chart should be able to receive:

* metric_name
* metric_type
* month
* value
* unit
* source_status
* source_reference

Each milestone should be able to receive:

* milestone_type: Achieved / Planned
* milestone_title
* milestone_description
* target_date or achieved_date
* status
* source_reference
* supporting_evidence_status

Each detailed table row should be able to receive:

* metric_name
* previous_period
* current_period
* change
* status
* source_reference

Important:
These backend field names are for component logic and developer handoff only. Do not show raw field names in the visible user-facing UI.

6. OPENAI API-READY SUMMARY AREAS

Reserve two small AI-assisted narrative areas:

A. Trend Summary
Location:
Inside Performance Trends — Last 12 Months

B. Financial Summary
Location:
Inside Traction & Financial Performance

AI summary design:

* Show a short paragraph only.
* Display badge: AI Draft — Review Required
* Actions: Review, Edit, Approve
* After approval, badge changes to: Analyst Approved
* Store reviewed content separately from raw metrics.

Important AI logic:

* AI-generated summaries must only summarise available backend metrics and linked source information.
* AI must not create or infer unsupported numbers.
* AI summaries must remain reviewable and editable before being treated as approved report content.
* If there is insufficient data, show:
  “Insufficient data available to generate summary.”

7. EDIT EXPERIENCE — KPI METRICS

When clicking Edit on Latest Metrics Snapshot:

* Open a simple structured edit mode or right-side drawer.
* Allow the analyst to add, edit, reorder, hide or remove KPI tiles.

Fields:

* Metric Label
* Metric Value
* Unit
* Reporting Period
* Previous Value, optional
* Trend
* Metric Status:

  * Verified
  * Company Reported
  * Calculated
  * Missing Data
  * N/A
* Source Reference
* Visible on Snapshot toggle

Buttons:

* Cancel
* Save Changes

Rules:

* Empty values return to Missing Data.
* N/A requires a short explanation.
* Metric labels must be customisable by business model.

8. EDIT EXPERIENCE — 12-MONTH CHARTS

When clicking Edit on Performance Trends:

* Open a structured monthly data editor, not a rich text editor.
* Show tabs:

  * Users / Customers
  * Revenue
  * Profit / Loss

For each tab, show a 12-row table:

Columns:

* Month
* Value
* Metric Label
* Source Status

Allow:

* Paste monthly values
* Edit individual months
* Change metric label
* Clear unavailable values
* Choose source status
* Hide chart when no relevant metric exists

Buttons:

* Cancel
* Save Changes

Rules:

* Chart only available monthly values.
* Do not auto-generate missing monthly data.
* If less than 12 months is available, show the actual period clearly.
* If no data exists, show Missing Data.

9. EDIT EXPERIENCE — MILESTONES

When clicking Edit on Milestones:

* Keep the card in the same position.
* Replace content with a Rich Text Editor.
* Show Write and Preview tabs.

Rich Text Editor must support:

* Paragraph text
* Heading and sub-heading
* Bold
* Italic
* Underline
* Bullet points
* Numbered lists
* Indented sub-bullets
* Hyperlinks
* Undo and redo
* Limited preset text colours
* Limited preset highlights

Compact toolbar:
[ Paragraph ▾ ] [ B ] [ I ] [ U ] [ Text Colour ▾ ] [ Highlight ▾ ] [ • List ] [ 1. List ] [ Link ] [ Undo ] [ Redo ]

Allowed text colours:

* Default Dark Text
* Purple Emphasis
* Green Positive
* Amber Highlight
* Red Concern

Allowed highlights:

* None
* Light Yellow
* Light Purple
* Light Green
* Light Red

Do not allow unlimited colours.

Editor structure:

Milestone(s) Achieved

[Enter introductory paragraph]

* [Enter achieved milestone]
* [Enter achieved milestone]

Missing Information:

* [Enter missing evidence]

Milestone(s) Planned

[Enter introductory paragraph]

* [Enter planned milestone]
* [Enter planned milestone]

Missing Information:

* [Enter missing timeline, target or evidence]

Editor footer:

* Source Type
* Source Date
* Source Reference, optional
* Cancel
* Save Changes

After saving:

* Return to clean read-only report format.
* Restore Edit and Comment icons.

10. EDIT EXPERIENCE — PERFORMANCE TABLES

When clicking Edit on Traction & Financial Performance:

* Open a compact editable table state.
* Allow the user to:

  * Add metric row
  * Edit existing row
  * Remove metric row
  * Change reporting periods
  * Set source status
  * Add source reference

Status options:

* Verified
* Company Reported
* Calculated
* Missing Data
* N/A

Buttons:

* * Add Metric
* Cancel
* Save Changes

11. COMMENT INTERACTION

When clicking Comment on any main card:

* Open a lightweight internal comment composer below the card footer or in a small side panel.
* Keep the underlying card in read-only mode.

Fields:

* Comment text
* @Mention teammate, optional

Buttons:

* Cancel
* Post Comment

After posting:

* Show a small comment count beside the Comment icon.
* Do not change metric data or report content.

12. MISSING DATA AND EMPTY STATE

Whenever a metric has not been provided:

* Show a small grey badge: Missing Data
* Never leave the value blank
* Never auto-generate a number

Whenever a metric does not apply to the business model:

* Show a neutral badge: N/A
* Display a short explanation

Examples:

* MRR: N/A — No recurring revenue model confirmed
* Churn: N/A — Not applicable to one-time product sales model
* Monthly Active Users: Missing Data

If an entire card has no information, show:

Card Title

Missing Data

“No information has been added for this section.”

Actions:

* Add Information
* Comment

13. CARD ACTION RULE

In read-only mode, every main card should display only:

* Edit icon
* Comment icon

Apply this to:

* Latest Metrics Snapshot
* Performance Trends — Last 12 Months
* Milestones
* Traction & Financial Performance

AI summary areas may additionally show:

* Review
* Edit
* Approve

Do not add large workflow action buttons inside the main cards.

14. FINAL PAGE LAYOUT

Use only this layout:

Traction & Milestones

[ Latest Metrics Snapshot ]
Six compact KPI tiles:
Users / Customers | MRR or Monthly Revenue | ARR or Revenue Run Rate | Total Revenue | Gross Margin | Burn Rate or Net Profit / Loss

[ Performance Trends — Last 12 Months ]
Users / Customers Chart | Revenue Chart | Profit / Loss Chart
Trend Summary: AI Draft — Review Required

[ Milestones ]
Milestone(s) Achieved                         Milestone(s) Planned

[ Traction & Financial Performance ]
Operating Traction Metrics Table
Financial Performance Table
Financial Summary: AI Draft — Review Required

Do not add extra sections beyond these four main cards.

15. RESPONSIVE REQUIREMENTS

Do not create horizontal scrolling.

Desktop:

* Six KPI tiles fit in one row or a balanced two-row layout.
* Three charts display side by side.
* Achieved and Planned Milestones display side by side.
* Tables remain full width and readable.

Compact desktop:

* KPI tiles reflow into three columns by two rows.
* Charts reflow into two charts above and one chart below.

Tablet / mobile:

* KPI tiles display in one or two columns.
* Charts stack vertically.
* Milestones stack vertically.
* Tables become stacked metric rows.
* Edit drawers become full-screen overlays where needed.

16. REQUIRED PROTOTYPE STATES

Create these prototype states:

1. Default Traction & Milestones read-only page populated with neutral demo data.
2. Latest Metrics Snapshot edit mode showing configurable KPI metrics.
3. Performance Trends card showing three 12-month line charts.
4. Performance Trends edit mode with 12-month monthly data input table.
5. Performance Trends state with one chart showing Missing Data.
6. Trend Summary showing AI Draft — Review Required and Analyst Approved states.
7. Milestones card in Rich Text Write mode.
8. Milestones card in Preview mode.
9. Traction & Financial Performance card in table edit mode.
10. Financial Summary showing AI Draft — Review Required and Analyst Approved states.
11. Comment composer open from the bottom-right Comment icon.
12. Responsive state with KPI tiles and charts wrapped without horizontal scrolling.

Final goal:
Create a clean, flexible and backend-ready Traction & Milestones section for an investment report. Investors should be able to review the company’s latest operating traction, financial indicators, 12-month trends and milestone progress in one place. The interface should support different business models, clearly display Missing Data or N/A, and reserve simple reviewable AI-generated summary areas for later OpenAI API integration.
