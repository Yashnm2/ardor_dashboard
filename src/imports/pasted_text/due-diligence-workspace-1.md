Refine the existing Due Diligence workspace for 6igma Investment OS.

Keep the current visual style, but update the page structure and hierarchy.

Main changes:

1. Move the Active DD company section to the top of the page.
2. Remove the KPI cards entirely.
3. Add a clear button on each DD company card to open that company’s Company Report page.
4. Keep only three internal tabs for the selected company:

   * Requests & Documents
   * Q&A
   * Timeline

Do not redesign the page from scratch. Keep the same clean VC dashboard style.

1. Remove KPI Cards

Remove the top KPI card row completely:

* Companies in DD
* Documents Pending
* Open Questions
* Awaiting Founder Response
* Red Flag Issues
* Follow-ups Overdue
* Ready for IC

These are not needed because the key context is already visible within the DD company cards and selected DD workspace.

2. Move Active DD to the Top

Make the Active DD section the first and most prominent section under the page header.

Instead of placing Active DD as a side panel first, move it to the top as a horizontal selection area or a more prominent top panel.

Preferred layout:

* Header
* Active DD company selector section
* Selected company DD workspace below

The Active DD section should help users quickly understand which companies are currently in due diligence and switch between them easily.

3. Active DD Company Card Design

For each Active DD company card, show:

* Company logo / initials
* Company name
* DD owner
* DD progress %
* Documents pending count
* Open questions count
* Red flag count
* Target IC date
* Status badge:

  * On Track
  * Waiting on Founder
  * Issues Found
  * Ready for IC

Add clear actions to each company card:

* Open DD Workspace
* Open Company Report

The “Open Company Report” button should take the user directly to that company’s Company Report / Investment Report page.

Style:

* Secondary ghost/outline button for “Open Company Report”
* Primary or selected state for the currently active DD company
* Make the selected DD company card clearly highlighted

4. Recommended Layout for Active DD

Use one of these layouts:

Option A — Horizontal cards:
A horizontal row of DD company cards at the top, scrollable only if absolutely needed, but preferably wrapping into multiple rows.

Option B — Responsive grid:
A grid of compact company cards at the top, 2–4 cards per row depending on screen width.

Preferred behavior:

* On wide screens: show cards in a row or grid
* On smaller screens: wrap cards into multiple rows
* Do not force a narrow side column if it makes the content cramped

5. Selected Company DD Workspace

Below the Active DD section, show the selected company’s DD workspace.

Keep only these three tabs:

* Requests & Documents
* Q&A
* Timeline

Use purple active tab styling and clean compact navigation.

6. Requests & Documents Tab

For now, keep Requests & Documents as a placeholder only.

Show:

* Title: Requests & Documents
* Helper text: “Track requested documents, received files and review status.”
* Primary button: + Request Document
* Secondary button: Upload File
* Placeholder content area for future table design

Do not add the full detailed table yet.

7. Q&A Tab

For now, keep Q&A as a placeholder only.

Show:

* Title: Q&A
* Helper text: “Track DD questions, founder responses and follow-up items.”
* Primary button: + Add Question
* Secondary button: Send Questions
* Placeholder content area for future Q&A tracker

Do not add the full detailed Q&A table yet.

8. Timeline Tab

Keep Timeline as the most detailed tab for this phase.

The Timeline tab should show the DD process milestones clearly, such as:

* DD Announced to Founder
* Data Room Requested
* Data Room Received
* Initial Requests & Questions Sent
* Documents / Responses Received
* Follow-up Request Sent
* Follow-up Response Received
* DD Review Completed
* Ready for IC
* Started Drafting IC Memo

Each timeline item should show:

* Milestone
* Date
* Owner
* Status
* Note
* Optional linked document or linked Q&A item

Include top actions above the timeline:

* * Add Milestone
* Add Follow-up
* Attach Document
* Link Q&A Item
* Create Task
* Start Drafting IC Memo

Also include a small DD Summary card above the timeline showing:

* DD Start Date
* Days in DD
* Current DD Step
* Last Founder Response
* Target IC Date
* Current Status

9. Navigation Logic

Clicking a DD company card should:

* Select that company
* Load its DD workspace below

Clicking “Open Company Report” should:

* Open the full Company Report page for that company
* Preserve the existing Company Report structure

10. Responsive Behavior

Do not use horizontal scrolling for the full page layout.

Desktop:

* Active DD cards/grid at the top
* Selected company workspace below

Smaller screens:

* Active DD cards wrap or become a compact horizontal selector
* Selected company tabs and timeline become full width
* Keep the design readable and clean

Final goal:
Make Due Diligence feel like a practical working page where users first choose the DD company from a prominent Active DD section, then work inside that company’s DD tabs. Remove KPI clutter, and provide a direct path from each DD company to its Company Report.
