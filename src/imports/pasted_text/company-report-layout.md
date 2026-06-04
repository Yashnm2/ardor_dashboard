Refine the existing Company Report page layout to be fully responsive and fluid.

Do not redesign the visual style. Keep the current premium VC report look, cards, colors, content, and left-side navigation. Only improve alignment, spacing, responsiveness, and layout behavior.

Main requirement:
The page must adapt automatically when the screen is resized or browser zoom changes. Users should never need to horizontally scroll left or right to view the Company Report content.

Responsive principles:

* Use responsive auto-layout and fluid widths, not fixed-width content blocks.
* All cards should use “Fill container” behavior.
* Allow cards and buttons to wrap naturally.
* Maintain consistent gaps and alignment.
* Do not shrink text excessively to force everything into one row.
* Reflow content into fewer columns as the viewport becomes smaller.
* No horizontal scrollbar for the Company Report page, timeline, action bar, or report content.

1. Page Shell and Left Navigation

Keep the left-side report navigation on wide desktop screens.

Desktop behavior, width 1280px and above:

* Left navigation remains fixed / sticky.
* Sidebar width: approximately 180–200px.
* Main report content fills the remaining available width.
* Maintain clear spacing between sidebar and content.

Medium desktop / tablet behavior, below 1100px:

* Collapse the left-side navigation into a compact “Sections” dropdown or slide-out menu.
* The main report content should expand to full width.
* Do not allow the sidebar to squeeze the report cards.

Navigation items such as “Investment Needs and Funding” and “Recommendation & Next Steps” should remain readable without awkward clipping.

2. Top Company Header

Keep the existing company header with:

* Logo and company name
* Stage badge
* Recommendation badge
* Priority badge
* Website, location, sector, last updated
* Overall score
* Export Report, Create Task, Add Note

Responsive behavior:

* On wide screens, keep company information on the left and actions / score on the right.
* On smaller screens, allow the action buttons and overall score to wrap into a second line.
* Do not compress badges, company metadata, or buttons into unreadable widths.
* Header should remain clean and aligned at all screen sizes.

3. Quick Action Bar

Keep:

* Upload Document
* Add Meeting
* Create Task
* Move Stage
* Review DD
* Generate IC Memo

Responsive behavior:

* Use flex-wrap.
* On wide screens, show actions in one row.
* On smaller screens, wrap buttons into a second row.
* Do not create a horizontal scrollbar.
* Keep consistent spacing between buttons.

4. Main Company Summary Card Grid

Use a responsive grid instead of fixed card widths.

Wide desktop, 1280px and above:

* Three-column layout for compact insight cards:
  Key Strengths | Key Concerns | Market View
  Why Now | Why 6igma May Be Interested | Current Recommendation Snapshot

Medium desktop, 900px–1279px:

* Two-column layout:
  Key Strengths | Key Concerns
  Market View | Why Now
  Why 6igma May Be Interested | Current Recommendation Snapshot

Small screen, below 900px:

* One-column stacked layout.

Card behavior:

* Cards in the same row should align cleanly.
* Card heights may grow based on content; do not crop text.
* Keep Edit and Comment actions anchored at the bottom-right of each card.
* Keep source metadata anchored at the bottom-left.

5. Pitch Deck Attachment Card

Keep the Pitch Deck as a file attachment card, not an embedded slide preview.

Responsive behavior:

* On wide screens, file details appear on the left and actions appear on the right.
* On smaller screens, actions wrap below the file information.
* Buttons Open, Replace, and Download should remain accessible without horizontal scrolling.

6. To-Dos, Notes and Votes Layout

The bottom collaboration section should be responsive.

Wide desktop, 1280px and above:

* Three-column layout:
  To-Dos: 38% width
  Notes: 38% width
  Votes: 24% width

Medium desktop, 900px–1279px:

* Two-column layout:
  To-Dos: 50%
  Notes: 50%
  Votes: full width below them

Small screen, below 900px:

* Stack all cards vertically:
  To-Dos
  Notes
  Votes

Important:

* Votes should never become too narrow.
* Team comments and dates inside Votes must remain readable.
* To-Dos and Notes should not clip long text.

7. Text and Card Alignment

Maintain consistent internal card spacing:

* Equal card padding
* Consistent card title alignment
* Consistent metadata footer position
* Consistent Edit / Comment button placement
* Consistent vertical gaps between rows

Reduce excessive empty space while keeping the page readable.

8. Documents, Tables and Long Content

For sections containing tables or long document lists:

* Prioritize important columns on smaller screens.
* Move secondary data into expandable row details or a “View More” panel.
* Avoid full-page horizontal scrolling.
* Do not require users to drag left and right to access important content.

9. Create Responsive Design States

Create responsive versions of this same Company Report page for:

* 1440px desktop
* 1280px desktop
* 1024px compact desktop / tablet landscape
* 768px tablet

Expected layout:

* 1440px: fixed left navigation, three-column card grid
* 1280px: fixed left navigation, carefully balanced card grid
* 1024px: collapsed navigation, two-column card grid
* 768px: collapsed navigation, one-column stacked cards

Final goal:
Preserve the current clean VC intelligence report design, but make the layout fluid and responsive so all content automatically redistributes based on available width, with no horizontal scrollbar required to view the Company Report.
