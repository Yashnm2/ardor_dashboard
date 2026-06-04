Modify the existing Company Report design to improve the user journey for Documents and Meetings.

IMPORTANT NAVIGATION CHANGE

Split the current combined “Documents & Meetings” tab into two separate sidebar tabs:

1. Documents
2. Meetings

Remove the combined “Documents & Meetings” page.

Reason:
Documents and Meetings are different workflows. Analysts should not need to scroll through a long document table before reaching meeting records.

Keep the existing visual style:

* Light grey page background
* White rounded cards
* Purple accents
* Compact professional typography
* Simple table-based layout
* No page-level horizontal scrolling
* Backend-ready components

DOCUMENTS TAB

Purpose:
A central file library for the selected company, including files linked to DD, meetings and IC review.

Header:

* Section title: Documents
* Small subtitle: “Manage company files, data room links and review status.”
* Small summary counts only:

  * Total Files
  * Pending Review
  * Issues Found
  * Linked to DD

Top action bar:

* Primary button: + Add Document
* Secondary button: Link File
* Search documents
* Filter: Category
* Filter: Stage
* Filter: Status

Default table columns:

* Document Name
* Category
* Related Stage
* Review Status
* Linked To
* Reviewer
* Added Date
* Actions

Move secondary information such as File Source, full Notes and source reference into the Document Details drawer instead of showing too many columns in the default table.

Table behaviour:

* Sort by attention required first:

  1. Issue Found
  2. Pending Review / In Review
  3. Not Reviewed
  4. Reviewed
* Sticky table header.
* Freeze Document Name column only if internal horizontal scrolling is needed.
* Empty information shows Missing Data.
* Long tables scroll inside the card only.

Document row actions:
Show two quick actions at the right side of each row:

* Open File icon
* Three-dot menu

Three-dot menu, opened on click:

* View Details
* Edit Metadata
* Replace Link
* Add Note
* Link to DD
* Link to Meeting
* Link to IC Review
* Mark Reviewed
* Flag Issue
* Archive Document

Important:

* For rows marked Issue Found, show a subtle red status badge and keep them near the top.
* For rows linked to DD, show a clickable “Linked to DD” badge.
* For rows linked to a meeting, show “Linked to Meeting”.
* Do not use a footer Edit icon to edit the whole table; editing happens per row or in the detail drawer.

DOCUMENT DETAIL DRAWER

When clicking View Details, open a right-side drawer showing:

* Document Name
* Category
* File Source
* External File Link
* Related Stage
* Added Date
* Reviewer
* Review Status
* Linked Records: DD / Meeting / IC Review
* Notes
* Comments

Primary actions:

* Open File
* Mark Reviewed
* Flag Issue

Secondary actions:

* Replace Link
* Edit Metadata
* Add Note
* Link to DD
* Link to Meeting

Document Notes:

* Editable through a small Rich Text Editor
* Support bold, italic, underline, highlight, bullet points, numbered lists and links

LINK FILE INTERACTION

When clicking Link File:
Open a small modal with:

* Document Name
* Category
* Paste OneDrive / SharePoint / Google Drive Link
* Related Stage
* Reviewer
* Review Status
* Link to DD Item, optional
* Link to Meeting, optional
* Notes

Buttons:

* Cancel
* Save File

MEETINGS TAB

Purpose:
A chronological interaction history with clear next actions, linked files, transcript and tasks.

Header:

* Section title: Meetings
* Small subtitle: “Track founder calls, internal reviews and follow-up actions.”
* Small summary counts only:

  * Upcoming
  * Action Pending
  * Completed

Top action bar:

* Primary button: + Add Meeting
* Secondary button: Upload / Link Transcript
* Search meetings
* Filter: Meeting Type
* Filter: Stage
* Filter: Status

MEETINGS PRIORITY FLOW

At the top of the Meeting History card, create two compact priority groups before the full history list:

1. Upcoming Meetings

* Show scheduled meetings requiring preparation.
* Each row shows: Date, Meeting Type, Stage, Attendees, Preparation / Next Action.

2. Action Pending

* Show completed meetings where follow-up action is still outstanding.
* Each row shows: Meeting Type, Next Action, Owner, Due Date, Create Task action.

Below these priority groups, show:
All Meeting History

The full history table should be chronological, newest first.

Default meeting table columns:

* Date
* Meeting Type
* Related Stage
* Attendees
* Summary
* Files / Transcript
* Next Action
* Owner
* Status
* Actions

Meeting status badges:

* Scheduled = purple
* Action Pending = amber
* Completed = green
* Cancelled = grey

Meeting row quick actions:

* View Details icon
* Three-dot menu

Three-dot menu, opened on click:

* View Details
* Edit Meeting
* Add Notes
* Upload / Link Transcript
* Attach Document
* Link to DD
* Create Task
* Mark Completed
* Cancel Meeting
* Delete Meeting

Important:

* If a meeting has an unfinished Next Action, show a visible “Create Task” text action directly in the row or detail drawer.
* Do not hide all follow-up actions only inside the three-dot menu.
* Upcoming and Action Pending meetings should be easy to identify without searching.

MEETING DETAIL DRAWER

When clicking View Details, open a right-side drawer showing:

* Meeting Title and Type
* Date and Time
* Related Stage
* Attendees
* Meeting Summary
* Discussion Notes
* Key Takeaways
* Attached Documents
* Transcript / Recording Link
* Next Action
* Task Owner
* Linked Tasks
* Comments

Primary actions:

* Add Notes
* Create Linked Task
* Mark Completed

Secondary actions:

* Edit Meeting
* Upload / Link Transcript
* Attach Document
* Link to DD

Meeting Notes and Key Takeaways:

* Use Rich Text Editor with Write / Preview
* Support:

  * Font size
  * Bold
  * Italic
  * Underline
  * Text colour presets
  * Highlight colour presets
  * Bullet list
  * Numbered list
  * Links

ADD MEETING INTERACTION

When clicking + Add Meeting, open a right-side drawer with:

* Meeting Type
* Meeting Title
* Date and Time
* Related Stage
* Attendees
* Summary
* Meeting Link, optional
* Attach Document, optional
* Transcript / Recording Link, optional
* Next Action
* Owner
* Due Date
* Status
* Toggle: Create Linked Team Task

Buttons:

* Cancel
* Save Meeting

If “Create Linked Team Task” is enabled:

* Save the meeting.
* Create a task in Team Tasks.
* Keep a backlink from the task to the meeting.

GLOBAL LINKING RULES

Documents and Meetings must connect with other parts of the workflow:

* Document ↔ Due Diligence
* Document ↔ Meeting
* Document ↔ IC Review
* Meeting ↔ Due Diligence
* Meeting ↔ Document
* Meeting ↔ Team Task

Use small clickable badges such as:

* Linked to DD
* Linked to Meeting
* Linked Task
* Linked to IC Review

MISSING DATA RULE

Any missing field shows:
Missing Data

Do not leave blank cells.
Do not auto-fill unavailable data.

RESPONSIVE RULES

Desktop:

* Documents and Meetings are separate tabs.
* Tables remain full-width and compact.
* Detail drawers open from the right.

Smaller screens:

* Show only essential table columns.
* Open secondary information through row detail drawer.
* Never create page-level horizontal scrolling.

REQUIRED PROTOTYPE STATES

Create these updated states:

1. Documents tab default view with attention-prioritized document table.
2. Documents tab with Issue Found row shown first.
3. Document three-dot menu open.
4. Document Detail Drawer open with review actions.
5. Link File modal open.
6. Meetings tab default view with Upcoming Meetings and Action Pending shown above All Meeting History.
7. Meeting row showing visible Create Task action.
8. Meeting three-dot menu open.
9. Meeting Detail Drawer open with Add Notes and Create Linked Task.
10. Rich Text Meeting Notes editor open.
11. Add Meeting drawer with Create Linked Team Task enabled.
12. Responsive state with no page-level horizontal scrolling.

Final goal:
Create two separate, action-oriented tabs. Documents should help analysts quickly review, link and flag company files. Meetings should help analysts capture discussions and immediately convert follow-up items into tasks, without scrolling through unrelated content or missing deadlines.
