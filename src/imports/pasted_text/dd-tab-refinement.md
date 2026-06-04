Refine the existing “Requests & Documents” tab in the Due Diligence workspace.

Do not redesign the page from scratch. Keep the current checklist table, expandable DD categories, status badges, manual SharePoint / OneDrive link workflow, and right-side item detail drawer.

Improve two areas:

1. Add a proper Notes and Follow-up workflow for each required document item.

2. Create a more detailed Edit Item interaction so users can update document status, links, review findings, risks and follow-up actions in one place.

3. Add Notes to Each Required Document Item

Each required document item should support its own notes.

In the checklist table:

* Do not display long notes permanently for every row.
* Show a small Notes indicator where relevant, e.g. “2 Notes” or a note icon with count.
* For important latest notes or red flags, allow one short highlighted note preview below the row, as currently shown for the cap table discrepancy.
* Keep the table compact and easy to scan.

Examples:

* Cap table row: show yellow highlighted latest note preview because an issue was found.
* Company Structure row: show “1 Note” indicator only, without expanding the full note in the table.
* N/A row: show the mandatory N/A reason directly below the item.

2. Upgrade the Right-Side Item Detail Drawer

When a user opens a required document item, keep the right-side drawer but organise it into three internal tabs:

* Details
* Notes & Follow-ups
* Activity Log

Drawer header should show:

* Required document name
* DD category
* Current document status badge
* Current review status badge
* Red flag badge if applicable
* Close button

3. Details Tab

The Details tab should show the current stored information in a clean read-only summary:

Document Information:

* Required document name
* Category
* Document status
* Linked file name
* Source type: SharePoint / OneDrive / Other Data Room
* External file link
* Open Linked File button

Review Information:

* Reviewer
* Review status
* Requested date
* Received / linked date
* Last reviewed date
* Red flag level
* IC Blocker: Yes / No

N/A Information, only when relevant:

* N/A reason

Issue Information, only when relevant:

* Issue summary
* Impact
* Required clarification
* Related task

Actions:

* Edit Item
* Replace Link
* Open Linked File
* Add Note
* Create Follow-up Task
* Flag Issue
* Mark Cleared

4. Notes & Follow-ups Tab

Create a notes and follow-up panel for the selected document item.

At the top, add:

* * Add Note button
* * Add Follow-up button
* Create Task button

Each note should show:

* Note type
* Note content
* Author
* Date and time
* Visibility label if applicable
* Linked task if any
* Edit / delete actions

Note types:

* Internal Review Note
* Founder Clarification Needed
* Follow-up Sent
* Founder Response
* Issue Identified
* Resolution Note

Example notes for the Cap Table item:

* Issue Identified: “Discrepancy found on row 14 — phantom shares. Awaiting founder clarification.”
* Follow-up Sent: “Requested fully diluted cap table and confirmation of cancelled options.”
* Founder Response: “Founder confirmed updated cap table will be provided by 7 June.”

Add note input interaction:
When clicking “+ Add Note”, show an inline form:

* Note type dropdown
* Note content text area
* Author, pre-filled
* Date, auto-filled
* Link to task toggle
* Mark as important toggle
* Cancel
* Save Note

Important notes should appear as highlighted preview messages below the related checklist row.

5. Activity Log Tab

Create an audit trail for each document item.

Show all item activities in chronological order:

* Request created
* File linked
* File replaced
* Status changed
* Reviewer assigned
* Note added
* Follow-up sent
* Issue flagged
* Task created
* Item cleared

Each activity should show:

* Date and time
* User
* Action
* Previous value → Updated value, where relevant

Example:

* 20 May 2026 — Amara Diallo — Requested document
* 22 May 2026 — Amara Diallo — Linked SharePoint file: Cap_Table_v4.xlsx
* 27 May 2026 — Amara Diallo — Review status changed: Under Review → Issue Found
* 27 May 2026 — Amara Diallo — Added note: Phantom shares discrepancy identified

6. Add Detailed Edit Item State

Add an “Edit Item” button in the detail drawer and in the three-dot menu of each checklist row.

When clicked, open an edit mode inside the same right-side drawer.

Edit Item form should include these grouped sections:

A. Requirement Information

* Required document name
* DD category
* Item number
* Optional request description

B. Document Availability

* Document status dropdown:

  * Not Requested
  * Requested
  * Available in Data Room
  * Pending
  * Not Applicable
* Source type dropdown:

  * SharePoint
  * OneDrive
  * Google Drive
  * Dropbox
  * Other Data Room
* Linked file name
* Paste external file link
* Requested date
* Received / linked date

Conditional behavior:

* If status = Available in Data Room, require file name and external file link.
* If status = Pending, show follow-up due date and create follow-up task option.
* If status = Not Applicable, require N/A reason.

C. Review Status

* Reviewer dropdown
* Review status:

  * Not Reviewed
  * Under Review
  * Reviewed
  * Issue Found
  * Cleared
* Review note text area
* Last reviewed date

D. Risk / Issue Flagging

* Red flag level:

  * None
  * Low
  * Medium
  * High
  * IC Blocker
* Issue summary text area
* Impact text area
* Clarification required text area
* IC Blocker toggle

Conditional behavior:

* If Review Status = Issue Found, require Issue Summary and Red Flag Level.
* If IC Blocker is selected, visibly highlight the item in red and flag it for Investment Memo DD Findings.

E. Follow-up and Task

* Follow-up required toggle
* Follow-up due date
* Follow-up owner
* Create linked task toggle
* Task priority
* Task notes

F. Notes

* Add an internal note while editing
* Mark note as important toggle

Bottom actions:

* Cancel
* Save Changes

7. Row Actions Menu

In the three-dot action menu for every checklist row, include:

* View Details
* Edit Item
* Link Existing File / Replace Link
* Add Note
* Add Follow-up
* Create Task
* Flag Issue
* Mark Cleared
* Mark N/A

8. Visual Design Requirements

Keep the existing clean, compact DD checklist style.

Use:

* White content area
* Soft borders and rounded corners
* Purple primary actions
* Green badges for available / reviewed / cleared
* Yellow note previews for clarification or pending follow-up
* Red highlighting for issue found or IC blocker
* Compact right-side drawer with clear grouping

Do not create horizontal scrolling.
Do not overload the main table with full note histories.
Keep detailed notes, editing and activity history inside the right-side drawer.

9. MVP Rule

Keep the simple manual-link MVP workflow:

* Users paste external OneDrive / SharePoint links manually.
* The dashboard stores links, statuses, notes, tasks and risk information.
* Do not add automatic folder sync, API integration or duplicate file storage yet.

Final goal:
Make every Required Document item editable and reviewable in detail, with its own notes, follow-ups, issue flags, linked tasks and activity history, while keeping the main DD checklist compact and easy to scan.
