Redesign the current FinVault Company Profile page using the existing visual style and components as the base. Do not create an entirely new design. Keep the premium clean VC dashboard style, but improve the information architecture and layout to be closer to a Kruncher-style private-market intelligence report.

Main issues to fix:

* The current horizontal report navigation is too long and creates horizontal overflow.
* The Executive Summary cards have too much empty space.
* The timeline should not require horizontal scrolling.
* Scorecard detail should not be a main Summary card.
* The Summary page should include collaboration and decision tools: To-Dos, Notes, and Votes.

1. Keep the Existing Top Company Header

Keep the current top header structure:

* Company logo
* Company name: FinVault
* Current stage badge: Due Diligence
* Recommendation badge: Proceed
* Priority badge: High Priority
* Website
* Geography
* Sector
* Last updated date
* Overall score
* Export Report button
* Add Note button

Improve the header slightly:

* Make it more compact vertically.
* Add a small “Create Task” secondary action beside Add Note.
* Keep the overall score visible on the right.
* Keep the header sticky at the top while scrolling.

2. Replace Horizontal Tabs with Left-Side Navigation

Remove the current long horizontal tab bar entirely.

Replace it with a fixed left-side vertical navigation menu below the company header.

Use these sections:

1. Company Summary
2. Management Team
3. Product / Tech Solution
4. Market
5. Business Model
6. Traction & Milestones
7. Go To Market
8. Competitive Landscape
9. Investment Needs and Funding
10. Co-Investments / Exit Opportunities
11. News
12. Documents & Meetings
13. Investment Memo
14. Recommendation & Next Steps

Navigation style:

* Narrow fixed sidebar, approximately 210–230px wide
* Active section shown as a soft purple pill background
* Use purple #7030A0 for active state
* Use dark navy text for inactive items
* Compact text size and spacing
* Sticky while the main report content scrolls
* Make it feel like a report table of contents, not a general app sidebar

3. Keep a Compact Quick Action Bar

Below the top company header and above the report content, keep a compact action bar with:

* Upload Document
* Add Meeting
* Create Task
* Move Stage
* Review DD
* Generate IC Memo

Make the action bar fit within the main content width and avoid excessive empty space.

4. Redesign the Company Summary Main Content

Rename “Executive Summary” to “Company Summary”.

Use a compact report-style card grid in the main content area.

Recommended structure:

Top row:

* TLDR Snapshot: wider card, around 60% width
* Deal Progress / Lifecycle Timeline: around 40% width

Second row:

* What the Company Does
* Customer Pain Point
* Product Solution

Third row:

* Key Strengths
* Key Concerns
* Market View

Fourth row:

* Why Now
* Why 6igma May Be Interested
* Current Recommendation Snapshot

Do not show a detailed “Scorecard Overview” card in Company Summary.
Keep only the overall score in the top header.
The detailed scorecard should appear inside the Investment Memo section.

5. Improve Deal Progress Timeline

Keep the Deal Progress / Company Lifecycle Timeline card, but redesign it so it fits inside the card without any horizontal scrollbar.

Timeline stages:

* Sourced
* Intro Call
* Pre-Memo
* Group Call
* DD Started
* DD Completed
* IC Review
* IC Decision
* Invested

Design behavior:

* Use smaller nodes and shorter labels.
* Allow completed steps to be green.
* Current step should be purple.
* Future steps should be light grey.
* If necessary, wrap the final stages into a second line rather than using horizontal scrolling.
* Do not display a black horizontal scrollbar.

6. Add Pitch Deck as a File Attachment Card

Do not embed full slide previews inside the Company Summary page.

Create a compact “Pitch Deck” attachment card with:

* File name
* File type
* File size
* Upload date
* Uploaded by
* Review status badge
* Open / Preview button
* Replace File button
* Download button

When no deck is attached, show:

* Drag and drop area
* Attach File button

7. Add To-Dos, Notes and Votes at the End of Company Summary

At the bottom of the Company Summary page, create a collaboration and preliminary decision section with three cards:

A. To-Dos Card
Include:

* Title: To-Dos
* Active task count
* * Add To-Do button
* Checkbox task list
* Task owner
* Due date
* Priority indicator
* Status

Example tasks:

* Clarify revenue split and unit economics
* Request missing customer contracts
* Review CAC / LTV by customer segment
* Confirm regulatory requirements

Tasks created here should also appear in Recommendation & Next Steps and the main Team Tasks page.

B. Notes Card
Include:

* Title: Notes
* Note count
* * Add Note button
* Extracted notes summary or internal notes list
* Author
* Date
* Optional source tag, such as Meeting Note or 6igma Analysis

C. Votes Card
Include:

* Title: Votes
* Voting buttons: No / Maybe / Yes
* Soft red, yellow and green button states
* Individual team member vote
* Short comment
* Voter name and timestamp

Show that votes are preliminary team sentiment, not the final IC decision.

Layout:

* Place these three cards at the end of the Company Summary content.
* On desktop, use one horizontal row:
  To-Dos: 40% width | Notes: 40% width | Votes: 20% width
* Keep these cards compact and consistent with the report design.

8. Card Interaction Pattern

Every report card should retain the existing bottom-right actions:

* Edit button with pencil icon
* Comment button with chat icon

Edit state:

* Inline editor inside the same card
* Write / Preview toggle
* Markdown-supported text area
* Cancel and Save buttons

Comment state:

* Inline comment input below card content
* Placeholder: “Type your comment here”
* Cancel and Save buttons

9. Visual Refinement

Keep the current visual language, but refine it:

* Reduce unnecessary whitespace inside cards.
* Make cards more compact and information-dense.
* Maintain light grey background and white cards.
* Use subtle borders and soft shadows.
* Use purple accents for active navigation, edits, actions and insight tags.
* Use green for positive signals and progress.
* Use yellow for pending/watch.
* Use red for concerns and overdue tasks.
* Keep the page clean and investor-friendly.

Final target:
The redesigned page should preserve the current FinVault look and feel, but become a compact, source-backed, editable VC company intelligence report. It should be easier to navigate, avoid horizontal overflow, and give the investment team immediate visibility into company summary, deal progress, collaboration notes, preliminary votes and next actions.
