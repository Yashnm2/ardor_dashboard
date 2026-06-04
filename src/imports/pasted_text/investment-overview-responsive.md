Refine the existing Investment Overview dashboard to be fully responsive and remove all horizontal scrolling.

Keep the current 6igma Investment OS visual style, colors, cards, charts, and content. Do not redesign from scratch. Improve only the responsive layout, spacing, readability, and card distribution.

Main problem:
The current dashboard is squeezed on smaller screens. The sidebar remains too wide, the Priority Deals cards become cramped, the Company Breakdown chart is too narrow, and the Portfolio Snapshot requires horizontal scrolling.

Main requirement:
The dashboard must automatically redistribute content based on available screen width. Users should never need to horizontally scroll to view dashboard information.

1. Responsive Sidebar Behavior

Large desktop, 1280px and above:

* Keep the full left navigation sidebar visible.

Compact desktop / laptop, below 1280px:

* Automatically collapse the sidebar into an icon-only rail, approximately 64px wide.
* Show tooltips on hover.
* Add a manual expand/collapse control.

Tablet, below 900px:

* Hide the sidebar behind a menu button.
* Allow dashboard content to use full width.

Do not keep the full sidebar visible while squeezing dashboard cards.

2. Header Responsiveness

Keep:

* Page title: Investment Overview
* Subtitle: 6igma Investment OS — Command Center
* Search bar
* Notification icon
* User profile

Improve behavior:

* Keep title and subtitle readable without unnecessary line breaks.
* On smaller screens, move search and profile actions into a second row or compact header layout.
* Do not compress the title area.

3. Dashboard Grid Layout

Use responsive auto-layout and fluid cards.

Wide desktop, 1280px and above:

* Top row: Investment Funnel 55% width | Company Breakdown 45% width
* Second row: Priority Deals 65% width | Recent Activity 35% width
* Third row: Portfolio Snapshot full width

Compact desktop, 1024px–1279px:

* Top row: Investment Funnel 50% | Company Breakdown 50%
* Second row: Priority Deals full width
* Third row: Recent Activity full width
* Fourth row: Portfolio Snapshot full width

Tablet / narrow width, below 1024px:

* Stack all cards vertically:

  1. Investment Funnel
  2. Company Breakdown
  3. Priority Deals
  4. Recent Activity
  5. Portfolio Snapshot

Do not force side-by-side cards when content becomes unreadable.

4. Investment Funnel Card

Keep the horizontal stage bars.

Improve:

* Use full available card width.
* Keep stage labels fully readable.
* Keep count values aligned.
* Avoid excessive blank space.
* Ensure all stages remain visible without overflow.

Stages:

* Sourced
* Intro Call
* Pre-Memo
* Group Call
* Due Diligence
* IC Review
* Watchlist
* Portfolio

5. Company Breakdown Card

Keep the donut chart and category toggle.

Fix the current narrow layout:

* Make the donut chart larger and centered.
* Show complete legend labels, not truncated abbreviations.
* Example legend labels:

  * Fintech
  * Applied AI
  * Insurtech
  * Retail Technology
* Place the legend below the chart when the card width is narrow.
* Allow the Funding / Industry toggle to remain visible and usable.

6. Priority Deals Card

The current card becomes too cramped on narrow screens. Redesign each deal item into a clean responsive row.

Each priority deal should show:

* Company name
* Sector
* Short next-action summary
* Stage badge
* Risk badge
* Overall score
* Owner avatar
* Due date

Wide layout:

* Keep details in a single aligned row.

Narrow layout:

* First line: Company name, sector, score
* Second line: Next action
* Third line: Stage badge, risk badge, owner, due date

Do not overlap text, badges, avatar, or date.
Do not squeeze all content into one line.

7. Recent Activity Card

Keep recent activity as a vertical timeline.

Improve:

* Give it full width on smaller screens.
* Keep activity title and company/date metadata readable.
* Do not truncate important activity descriptions unnecessarily.
* Allow the card to display more items when stacked vertically.

8. Portfolio Snapshot Card

Remove the horizontal scrollbar from Portfolio Snapshot.

Use an adaptive portfolio table.

Wide desktop:
Show columns:

* Company
* Investment Date
* Ownership
* Latest Revenue
* Runway
* Last Update
* Health
* Next Action

Compact desktop:
Show only:

* Company
* Ownership
* Latest Revenue
* Runway
* Health
* Next Action

Move secondary details into expandable row content:

* Investment Date
* Last Update
* Full support action details

Tablet / narrow screen:
Replace the table with stacked portfolio company rows/cards showing:

* Company name
* Latest revenue
* Runway
* Health badge
* Next action
* Expand details icon

Do not show horizontal scrollbars anywhere in Portfolio Snapshot.

9. Add Risk & Alerts Card

Add a compact Risk & Alerts section below Recent Activity or Portfolio Snapshot.

Show actionable alerts such as:

* 2 companies missing DD documents
* 1 IC vote overdue
* 1 portfolio company with runway below 6 months
* 3 founder follow-ups due this week

Use status badges:

* Red for urgent
* Yellow for watch
* Purple for IC/action required

10. Visual Alignment Requirements

* All cards should use fluid widths and Fill Container behavior.
* Use consistent card padding and vertical spacing.
* Keep card titles aligned.
* Avoid content clipping.
* Avoid awkward blank space.
* Avoid horizontal scrolling across the full page or inside cards.
* Let cards reflow from multiple columns into stacked layouts naturally.

11. Create Responsive Design States

Create updated versions for:

A. 1440px Desktop

* Full sidebar
* Two-column dashboard cards
* Full portfolio table
* No horizontal scrollbar

B. 1280px Laptop

* Collapsed icon-only sidebar
* Balanced two-column top cards
* Full-width Priority Deals and Portfolio Snapshot where needed
* No horizontal scrollbar

C. 1024px Compact Screen

* Collapsed sidebar
* Stacked or simplified dashboard cards
* Adaptive portfolio table
* No horizontal scrollbar

D. 768px Tablet

* Hidden sidebar behind menu
* Single-column dashboard
* Stacked portfolio rows
* No horizontal scrollbar

Final goal:
Keep the existing Investment Overview dashboard design, but make it fluid, readable, and easy to scan on every screen size. The dashboard should show the whole investment picture immediately without requiring horizontal dragging or zoom adjustment.
