Refine the existing Deal Pipeline page responsiveness and table layout.

Do not redesign the page from scratch. Keep the existing 6igma visual style, colors, table view, buttons and navigation. Fix the current usability problem: the main content becomes too narrow and forces users to horizontally scroll the toolbar and table.

Main requirement:
The Deal Pipeline page must always fit within the visible viewport. Users should never need to drag a horizontal scrollbar to review companies, filters, or key deal information.

1. Responsive Page Shell

The current fixed left sidebar reduces too much width from the pipeline table.

Update sidebar behavior:

Large desktop, 1280px and above:

* Keep the full left sidebar visible.
* Main content uses all remaining width.

Compact desktop / laptop, below 1280px:

* Automatically collapse the left sidebar into a narrow icon-only rail, approximately 64px wide.
* Show tooltips on hover for each icon.
* Add an expand/collapse button so users can manually reopen it.
* The pipeline table should expand into the newly available space.

Tablet / very small width, below 900px:

* Hide the sidebar behind a menu button.
* Show the pipeline content at full width.

Do not keep a wide sidebar while forcing the table into horizontal scrolling.

2. Pipeline Header and Toolbar

Keep the page title and top search/header.

Redesign the pipeline toolbar so it never overflows horizontally.

Primary toolbar row:

* Search companies
* Stage filter
* Owner filter
* More Filters button
* Group by dropdown

Actions aligned on the right when space allows:

* My Views
* Save View
* Export CSV
* Add Company
* Kanban / Table toggle

Responsive behavior:

* On smaller widths, move action buttons into a second row.
* Do not crop controls.
* Do not place controls outside the visible viewport.
* Do not require horizontal scrolling.
* Secondary filters such as Sector, Market, Risk, Priority and Sub-group should be inside the More Filters popover.

Active filters row:

* Show only when filters or grouping are active.
* Display removable chips such as:

  * Stage: Due Diligence ×
  * Owner: Khang ×
  * Grouped by: Stage ×
  * Clear All

3. Remove Horizontal Scroll from Pipeline Table

Do not show a wide table with a horizontal scrollbar at the bottom.

Create an adaptive table with priority-based columns.

Large desktop table, 1280px and above:
Show:

* Company
* Sector
* Market
* HQ
* Funding Stage
* Pipeline Stage
* Round Size
* Committed
* Valuation / SAFE Cap
* Overall Score
* Risk Level
* Deal Owner
* Next Step
* Status

Compact desktop / laptop table, 1000px–1279px:
Show only:

* Company
* Sector
* Pipeline Stage
* Committed
* Overall Score
* Risk Level
* Deal Owner
* Next Step
* Status

Move these secondary fields into expandable row details:

* Market
* HQ
* Funding Stage
* Round Size
* Valuation / SAFE Cap
* Revenue / Traction
* Due Date
* Last Updated

Tablet / small screen, below 1000px:
Use a compact stacked row layout, not horizontal scrolling.

Each row should show:

* Company name and sector
* Pipeline stage badge
* Committed amount
* Risk badge
* Owner
* Next step

Clicking a row opens expanded details or a right-side company preview drawer.

4. Table Column Updates

Remove these columns permanently:

* Web3 / Crypto
* Allocation

Replace Allocation with:

* Committed

Committed represents the amount already committed by investors in the company’s current fundraising round.

5. Expandable Row / Quick Preview

Add an expandable detail interaction for hidden information.

When a user clicks a company row or expand icon, show:

* Market
* HQ
* Funding stage
* Round size
* Committed
* Valuation / SAFE cap
* Revenue / traction
* Overall score
* Risk
* Owner
* Next step
* Due date
* Last updated

Add actions:

* Open Company Report
* Add Note
* Create Task
* Move Stage

This allows the main table to remain compact without losing important information.

6. Grouped Table Behavior

Keep the Group by feature, but grouped tables must also follow the responsive column rules.

Group headers should show:

* Group name
* Number of companies
* High-priority count
* Overdue count
* High-risk count
* Expand / collapse icon

Examples:

* Due Diligence — 5 Companies | 2 High Priority | 1 Overdue
* IC Review — 3 Companies | 1 High Risk
* Invested — 4 Companies | Stable

Do not create horizontal scrolling inside grouped sections.

7. Alignment and Spacing

Fix the visual alignment:

* Main content should begin immediately after the collapsed or expanded sidebar.
* Use fluid width for the table container.
* Avoid large empty left indentation.
* Keep action buttons aligned and readable.
* Keep row heights compact.
* Keep status badges visible without clipping.
* Use consistent padding across header, filters, toolbar and table.

8. Create Responsive States

Generate updated designs for these states:

A. 1440px desktop:

* Full sidebar visible
* Full pipeline table
* One or two toolbar rows as needed
* No horizontal scrollbar

B. 1280px laptop:

* Collapsed icon-only sidebar
* Compact pipeline table
* Secondary information hidden in expandable rows
* No horizontal scrollbar

C. 1024px compact screen:

* Collapsed sidebar or menu
* Compact table with only priority columns
* Actions wrapped into second row
* No horizontal scrollbar

D. 768px tablet:

* Sidebar hidden behind menu
* Stacked company rows
* Row details open on click
* No horizontal scrollbar

Final goal:
Make the Deal Pipeline page fluid and easy to scan at any screen size. Prioritize investment-relevant information, collapse navigation when space is limited, hide secondary table fields behind expandable row details, and completely remove the need for horizontal scrolling.
