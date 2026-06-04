Refine the existing “Requests & Documents” tab in the Due Diligence workspace for 6igma Investment OS.

Do not redesign the entire page. Keep the current DD checklist layout, expandable document categories, document status badges, linked SharePoint / OneDrive file workflow, N/A Reason blocks, Latest Note blocks, row actions, and right-side item detail drawer.

Main goal:
Optimize the analyst workflow so they can read a document finding, N/A explanation or latest note and immediately add an observation, leave a collaboration comment, create a follow-up action, flag an issue, or push a finding into the Investment Memo without navigating away from the DD workspace.

1. Add Contextual Quick Actions to Note-Style Blocks

For each of these visible blocks:

* N/A Reason block
* Latest Note block
* Important Note preview block
* Highlighted issue / clarification block

Add 3 small contextual action icons inside the block, aligned at the bottom-right:

* Add Note — pencil / note icon
* Add Comment — chat bubble icon
* Add Next Action — check-circle / arrow / task icon

Design requirements:

* Use compact icon buttons, not large CTA buttons.
* Keep them subtle by default with soft grey or purple outlines.
* On hover or focus, show a light purple background or border.
* Keep icons faintly visible by default so analysts can discover them easily.
* Show tooltip labels on hover:

  * Add Note
  * Add Comment
  * Add Next Action

Keep the existing block styling:

* N/A Reason = neutral light grey background
* Latest Note / clarification = soft yellow background
* Issue / risk note = soft yellow or light red highlight depending on severity

Allow optional metadata inside each note block:

* Note type
* Author
* Date and time
* Linked task indicator, if available

2. Distinguish the Three Actions Clearly

Use this product logic:

* Notes = structured DD working notes and evidence
* Comments = lightweight internal team discussion
* Next Actions = operational follow-ups, tasks, escalations or memo actions

Do not treat comments as formal DD findings unless the analyst explicitly converts them.

3. Add Note Interaction

When the analyst clicks “Add Note” from a note-style block:

* Open a small inline quick-add composer directly within or below the related block.
* Alternatively, open the right-side drawer directly in the “Notes & Follow-ups” tab with the Add Note form active.
* Automatically link the new note to the current required document item.

Add Note form fields:

* Note Type dropdown:

  * Internal Review Note
  * Founder Clarification Needed
  * Follow-up Sent
  * Founder Response
  * Issue Identified
  * Resolution Note
* Note content text area
* Mark as Important toggle
* Link to Existing Task toggle
* Author, auto-filled
* Date and time, auto-filled

Buttons:

* Cancel
* Save Note

After saving:

* Add the note to the selected item’s Notes & Follow-ups history.
* Update the note count on the checklist row, e.g. “2 Notes”.
* If “Mark as Important” is enabled, display the new note as the highlighted Latest Note preview below the row.
* Add the event to Activity Log.

Example:
Analyst reads the N/A Reason for “Patents and IP Assignment” and adds:
“Need to confirm whether contractor IP assignments cover all historical product development work.”

4. Add Comment Interaction

When the analyst clicks “Add Comment”:

* Open a lightweight inline comment composer directly below the related note block.
* Keep the comment visibly linked to that specific N/A reason, note or issue.

Comment form fields:

* Comment text area
* @Mention teammate option
* Author, auto-filled
* Timestamp, auto-filled

Buttons:

* Cancel
* Post Comment

After posting:

* Show a compact comment thread below the related block or inside the Notes & Follow-ups drawer tab.
* Display commenter name, timestamp and message.
* Show notification indicator for any mentioned teammate.
* Do not change the formal review status automatically.

Example comments:

* “Please verify this with legal counsel.”
* “Need Khang to double-check whether these phantom shares were cancelled options.”

5. Add Next Action Interaction

When the analyst clicks “Add Next Action”:

* Open a compact contextual action menu anchored to the clicked icon.
* The menu must stay open after clicking and allow the user to select an action.
* Do not use hover-only behavior.

Show these next-action options:

* Create Follow-up Task
* Request Founder Clarification
* Assign Review to Team Member
* Set Reminder
* Flag / Escalate as Issue
* Mark for Investment Memo

After selecting an option, open the related quick form described below.

6. Create Follow-up Task Flow

When “Create Follow-up Task” is selected:

* Open a compact task creation modal or right-side drawer form.
* Automatically link the task to:

  * Current company
  * Current DD document item
  * Current DD category
  * Related note, comment or issue block

Fields:

* Task title
* Task type
* Owner
* Due date
* Priority
* Status
* Task description / notes
* Linked document item, pre-filled
* Reminder toggle

Task types:

* Request missing document
* Request updated document
* Request founder clarification
* Internal review follow-up
* Legal review
* Financial review
* IC preparation item

Task statuses:

* Not Started
* In Progress
* Waiting on Founder
* Waiting on Partner
* Blocked
* Completed

Buttons:

* Cancel
* Create Task

After creating:

* Show a small linked-task badge in the related note block or checklist row.
* Add the task to Team Tasks.
* Add it to Recommendation & Next Steps when relevant.
* Record task creation in Activity Log.

7. Request Founder Clarification Flow

When “Request Founder Clarification” is selected:

* Open a short follow-up request composer.
* Automatically link it to the selected required document item and the note that triggered the action.

Fields:

* Request subject
* Question / clarification requested
* Related document item, pre-filled
* Requested from
* Owner
* Due date
* Create Follow-up Task toggle

Buttons:

* Cancel
* Save Request

After saving:

* Add a Follow-up Sent note in the item history.
* Change related status to “Waiting on Founder” where relevant.
* Create a task if the toggle is enabled.
* Add an Activity Log entry.

Example:
For the Cap Table issue:
“Please provide the latest fully diluted cap table and confirm the nature and current status of the phantom shares identified in row 14.”

8. Assign Review to Team Member Flow

When “Assign Review to Team Member” is selected:

* Open a small assignment form.

Fields:

* Assigned reviewer
* Review scope / instruction
* Due date
* Priority
* Notify assignee toggle

Buttons:

* Cancel
* Assign

After saving:

* Update the reviewer shown on the item if relevant.
* Create a task for the assigned reviewer.
* Add Activity Log entry.

9. Set Reminder Flow

When “Set Reminder” is selected:

* Open a compact reminder form.

Fields:

* Reminder date
* Reminder time
* Reminder reason
* Notify owner toggle

Buttons:

* Cancel
* Set Reminder

After saving:

* Show a reminder icon or upcoming reminder label on the related item.
* Add an Activity Log entry.

10. Flag / Escalate as Issue Flow

When “Flag / Escalate as Issue” is selected, or when the user clicks the existing “Flag Issue” row/drawer action:

* Open an Issue Flagging form inside the right-side drawer.
* Automatically link the selected required document and related note.

Fields:

* Issue title
* Issue summary
* Risk category:

  * Legal
  * Financial
  * Commercial
  * Team
  * Product / Technology
  * Compliance / Regulatory
* Severity:

  * Low
  * Medium
  * High
  * IC Blocker
* Impact
* Founder clarification required
* Recommended next action
* Owner
* Follow-up due date
* Create linked task toggle
* Include in Investment Memo toggle

Buttons:

* Cancel
* Save Issue

After saving:

* Update Review Status to “Issue Found”.
* Show red issue badge and severity badge in the checklist row.
* Display a highlighted Latest Note / Issue Summary block below the row.
* If selected, push the issue into Investment Memo under DD Findings or Key Risks & Mitigations.
* Create a linked task if enabled.
* Add an Activity Log entry.

11. Mark for Investment Memo Flow

When “Mark for Investment Memo” is selected:

* Open a small confirmation form.

Fields:

* Finding summary
* Finding type:

  * Key Finding
  * Risk
  * Condition Before Investment
  * Supporting Evidence
* Include linked document toggle
* Include latest note toggle
* Destination:

  * DD Findings
  * Key Risks & Mitigations
  * Conditions Before Investment

Buttons:

* Cancel
* Add to Investment Memo

After saving:

* Show a small “Added to Memo” badge on the related note or document item.
* Add the selected content to the Investment Memo.
* Add an Activity Log entry.

12. Existing Row / Drawer Action: Mark Cleared

When the user clicks “Mark Cleared”:

* Open a confirmation modal.
* If the item previously had an issue, require a resolution note before clearing.

Modal fields:

* Selected document item
* Existing issue summary, if applicable
* Resolution note text area, required when an issue exists
* Optional linked founder response or supporting file
* Checkbox: Close related follow-up tasks
* Checkbox: Update Investment Memo finding as Resolved

Buttons:

* Cancel
* Confirm Cleared

After confirming:

* Update Review Status to “Cleared”.
* Replace active red flag styling with a green Cleared badge.
* Preserve the issue history in Activity Log.
* Add the resolution note to Notes & Follow-ups.
* Close related tasks if selected.
* Update the memo finding as Resolved if selected.

13. Existing Row / Drawer Action: Edit Item

When the user selects “Edit Item” from the row menu or detail drawer:

* Open an editable form inside the same right-side drawer.

Editable sections:

A. Requirement Information

* Required document name
* DD category
* Item number
* Optional request description

B. Document Availability

* Status:

  * Not Requested
  * Requested
  * Available in Data Room
  * Pending
  * Not Applicable
* Source type:

  * SharePoint
  * OneDrive
  * Google Drive
  * Dropbox
  * Other Data Room
* Linked file name
* External file link
* Requested date
* Received / linked date

Conditional logic:

* Available in Data Room requires file name and external link.
* Pending displays follow-up due date and task creation option.
* Not Applicable requires N/A reason.

C. Review Information

* Reviewer
* Review status:

  * Not Reviewed
  * Under Review
  * Reviewed
  * Issue Found
  * Cleared
* Review note
* Last reviewed date

D. Risk / Issue

* Red flag level:

  * None
  * Low
  * Medium
  * High
  * IC Blocker
* Issue summary
* Impact
* Clarification required
* IC Blocker toggle

Conditional logic:

* If Review Status = Issue Found, require Issue Summary and Red Flag Level.
* If IC Blocker is selected, visually highlight the row and send the issue to Investment Memo when confirmed.

E. Follow-up and Task

* Follow-up required toggle
* Follow-up due date
* Follow-up owner
* Create linked task toggle
* Task priority
* Task note

F. Note

* Add internal note while editing
* Mark note as important toggle

Buttons:

* Cancel
* Save Changes

14. Item Detail Drawer Structure

Keep the existing right-side drawer, but organise it into three tabs:

* Details
* Notes & Follow-ups
* Activity Log

Details tab:

* Requirement information
* Linked file and source
* Status
* Review information
* Risk / issue status
* N/A reason where relevant
* Main actions

Notes & Follow-ups tab:

* Notes list
* Comments thread
* Follow-up requests
* Linked tasks
* Add Note button
* Add Comment button
* Add Next Action button

Activity Log tab:

* Request created
* File linked or replaced
* Status changed
* Reviewer assigned
* Note added
* Comment posted
* Task created
* Issue flagged
* Memo finding created
* Item cleared

Each activity should show:

* Date and time
* User
* Action
* Status change where relevant

15. Persistent Row Action Menu Behavior

Keep the three-dot action menu for each document row, but ensure it works properly:

* Menu opens only on click, not hover.
* Menu stays visible while the cursor moves into it.
* Menu closes only when clicking outside, selecting an action, clicking the icon again, or pressing Escape.
* Use proper overlay layer so it is not clipped by the table.

Menu actions:

* View Details
* Edit Item
* Replace Link
* Add Note
* Add Follow-up
* Create Task
* Flag Issue
* Mark Cleared
* Mark N/A

16. Visible Prototype States to Create

Create these interactive design states:

* N/A Reason block with bottom-right quick-action icons
* Latest Note block with bottom-right quick-action icons
* Add Note composer open
* Comment composer open
* Add Next Action menu open
* Create Follow-up Task form open
* Request Founder Clarification form open
* Flag Issue form open
* Mark for Investment Memo form open
* Mark Cleared confirmation modal open
* Item after issue is flagged
* Item after issue is cleared
* Item showing “Added to Memo” badge
* Right-side drawer: Details tab
* Right-side drawer: Notes & Follow-ups tab
* Right-side drawer: Activity Log tab
* Three-dot row action menu open and clickable

17. MVP Constraint

Keep the manual-link MVP workflow:

* Users manually paste OneDrive / SharePoint / external data room links.
* Dashboard stores links, metadata, status, notes, comments, tasks and risk findings.
* Do not design automatic folder sync, API integration or duplicate document storage yet.

Final UX Goal:
Turn Requests & Documents into a practical analyst working area. Analysts should be able to review a document, understand why an item is N/A, capture findings, collaborate with teammates, create follow-ups, escalate risks and send material findings to the Investment Memo directly from the visible document row or note block.
