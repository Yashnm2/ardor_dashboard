Refine the existing Due Diligence workspace for 6igma Investment OS.

Keep the current visual style, KPI cards at the top, Active DD company list on the left, and selected company workspace on the right.

Simplify the selected company workspace into only three internal tabs:

1. Requests & Documents
2. Q&A
3. Timeline

At this stage, do not design the detailed content for Requests & Documents or Q&A yet. Create only a clean placeholder layout for these two tabs, as their detailed requirements will be provided later.

1. KPI Cards

Keep the KPI cards at the top, but update them to reflect the DD workflow:

* Companies in DD
* Documents Pending
* Open Questions
* Awaiting Founder Response
* Red Flag Issues
* Follow-ups Overdue
* Ready for IC

Keep the cards compact, clickable, and visually consistent with the existing dashboard.

2. Active DD Company List

Keep the left-side Active DD list.

Each company card should show:

* Company name
* DD owner
* DD progress %
* Documents pending count
* Open questions count
* Red flag count
* Target IC date
* Status badge: On Track / Waiting on Founder / Issues Found / Ready for IC

3. Internal Tab Navigation

At the top of the selected company workspace on the right, add these tabs:

* Requests & Documents
* Q&A
* Timeline

Use purple active state and clean compact tab styling.

Do not create separate Overview or Issues & Risks tabs.

4. Requests & Documents Placeholder Tab

Create only a placeholder structure for now.

Show:

* Tab title: Requests & Documents
* Short helper text: “Track requested documents, received files and review status.”
* Primary action button: + Request Document
* Secondary action button: Upload File
* Empty or light placeholder content area for a future document request table

Do not build detailed categories, columns or document rows yet.

5. Q&A Placeholder Tab

Create only a placeholder structure for now.

Show:

* Tab title: Q&A
* Short helper text: “Track DD questions, founder responses and follow-up items.”
* Primary action button: + Add Question
* Secondary action button: Send Questions
* Empty or light placeholder content area for a future Q&A tracker

Do not build detailed categories, columns or question rows yet.

6. Timeline Tab — Design in Detail Now

Design the Timeline tab as the main detailed section for this iteration.

Purpose:
Track the DD process from the first announcement to the start of IC memo drafting.

Create a clear vertical timeline or milestone tracker showing:

1. DD Announced to Founder
2. Data Room Requested
3. Data Room Received
4. Initial Requests & Questions Sent
5. Documents / Responses Received
6. Follow-up Request Sent
7. Follow-up Response Received
8. DD Review Completed
9. Ready for IC
10. Started Drafting IC Memo

Each timeline entry should show:

* Milestone name
* Date
* Owner
* Status
* Short note
* Related attachment or linked item if available
* Next action where relevant

Status options:

* Completed
* In Progress
* Waiting on Founder
* Overdue
* Upcoming

Use visual status colors:

* Completed = green
* Current active step = purple
* Waiting on Founder = yellow
* Overdue / Blocked = red
* Upcoming = grey

Example timeline data:

* DD Announced to Founder — 20 May 2026 — Completed
  Owner: Amara Diallo
  Note: Founder informed of DD process and document requirements.

* Data Room Requested — 20 May 2026 — Completed
  Owner: Amara Diallo
  Note: Initial request for data room access sent.

* Data Room Received — 22 May 2026 — Completed
  Owner: Amara Diallo
  Note: Founder shared initial data room files.

* Initial Requests & Questions Sent — 23 May 2026 — Completed
  Owner: Amara Diallo
  Note: First DD checklist and questionnaire sent to founder.

* Documents / Responses Received — 27 May 2026 — Completed
  Owner: Amara Diallo
  Note: Initial founder responses and supporting documents received.

* Follow-up Request Sent — 29 May 2026 — Waiting on Founder
  Owner: Amara Diallo
  Note: Requested missing customer contracts and clarification on cap table.

* Follow-up Response Received — Pending — Upcoming

* DD Review Completed — Pending — Upcoming

* Ready for IC — Pending — Upcoming

* Started Drafting IC Memo — Pending — Upcoming

Timeline actions:

* * Add Milestone
* Add Follow-up
* Attach Document
* Link Q&A Item
* Create Task
* Start Drafting IC Memo

Add a small summary card above the timeline showing:

* DD Start Date
* Days in DD
* Current DD Step
* Last Founder Response
* Target IC Date
* Current Status

7. Issue Flagging Logic

Do not create a separate Issues & Risks tab.

Show a small note in the design logic:

* Red flags will be identified within Requests & Documents or Q&A.
* Material findings will later flow into the Investment Memo.
* Detailed issue tracking will be designed later together with the Requests & Documents and Q&A content.

8. Responsive Layout

Do not use horizontal scrolling.

Desktop:

* Active DD company list on the left
* Selected company tabs and Timeline content on the right

Smaller screens:

* Replace the Active DD list with a company selector dropdown
* Show the selected tab full width
* Keep timeline readable in one vertical flow

Final goal:
Create a simple, practical DD workspace structure with three tabs only: Requests & Documents, Q&A and Timeline. For this iteration, keep Requests & Documents and Q&A as placeholders, and design the Timeline tab in detail to track the DD process from announcement through the start of IC memo drafting.
