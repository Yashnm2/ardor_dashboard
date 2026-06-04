Refine the existing “Q&A” tab in the Due Diligence workspace for 6igma Investment OS.

Do not redesign the page. Keep the current Q&A structure, summary cards, accordion sections, question rows, founder response preview blocks, eye icon, three-dot icon, and purple / green / yellow / red status styling.

Main product goal:
This dashboard is an internal tracking and action workspace for analysts. It should help the investment team review information, capture findings, assign next actions and track resolution. It is not intended to be a founder communication or outbound email-sending tool.

1. Remove Unnecessary Header Actions

Remove these top-level buttons from the Q&A toolbar:

* Send Questions
* Send Follow-up

Keep only:

* * Add Question
* Export Q&A

Optionally add compact utility controls if space allows:

* Status Filter
* Issues Only toggle

The top toolbar should remain simple and focused on tracking, not communication.

2. Keep Existing Question and Founder Response Layout

Keep the existing structure where:

* Each question row shows question number, question text, owner, response date or sent date, status badge, eye icon and three-dot icon.
* When a founder response is available, show a compact green Founder Response preview block below the related question.
* Do not display excessive information in the main list.

3. Eye Icon Interaction — View Details

The eye icon is the primary way to review the full information for a question.

When the analyst clicks the eye icon:

* Open a right-side detail drawer.
* Keep the Q&A list visible in the background.
* Highlight the selected question row subtly.
* Do not open a new page.

Drawer header:

* Question number
* Section / sub-section
* Current status badge
* Issue severity badge if relevant
* Close icon

Drawer content should use three compact tabs:

A. Details
Show:

* Full question text
* Category and sub-section
* Owner
* Priority
* Date added / sent date
* Current status
* Full founder response
* Response date
* Linked file or supporting evidence, if any
* Open Linked File action

If no response exists, show:
“No founder response recorded yet.”

B. Notes & Actions
Show:

* Internal analyst notes
* Team comments
* Follow-up questions
* Linked tasks
* Material findings
* Small buttons:

  * Add Note
  * Add Comment
  * Add Next Action

C. Activity Log
Show:

* Question added
* Status changed
* Response recorded
* Note added
* Comment posted
* Task created
* Issue flagged
* Finding added to Investment Memo
* Item resolved

Each activity entry should show date, user and action.

4. Drawer Quick Actions

Inside the right-side View Details drawer, show these main actions only:

* Add Note
* Add Comment
* Create Task
* Flag Issue
* Add to Investment Memo
* Mark Resolved

Keep these actions visible and easy to access.

Do not add sending-email or sending-question actions.

5. Three-Dot Icon Interaction — Simple Action Menu

When the analyst clicks the three-dot icon on any question row:

* Open a small persistent dropdown menu anchored to the row.
* The menu must open on click, not hover.
* It must remain visible while the analyst moves the cursor into the menu.
* It closes only after selecting an action, clicking outside, clicking the icon again, or pressing Escape.

Keep the menu simple.

Menu items:

* Add Note
* Add Comment
* Create Task
* Flag Issue
* Add to Investment Memo
* Mark Resolved

Do not include View Details in the three-dot menu because the eye icon already provides that action.
Do not include Send Question or Send Follow-up.

6. Add Note Action

When clicking Add Note:

* Open a lightweight inline composer below the selected question or inside the Notes & Actions drawer tab.
* Automatically link the note to the selected question.

Fields:

* Note type:

  * Internal Review Note
  * Clarification Needed
  * Founder Response Observation
  * Issue Identified
  * Resolution Note
* Note content
* Mark as Important toggle

Buttons:

* Cancel
* Save Note

After saving:

* Show a note count on the question row, e.g. “1 Note”.
* If important, show a highlighted note preview block below the question.
* Add the note to the Activity Log.

7. Add Comment Action

When clicking Add Comment:

* Open a small internal comment composer linked to the selected question or response block.

Fields:

* Comment text
* @Mention teammate, optional

Buttons:

* Cancel
* Post Comment

After posting:

* Show a small comment count or comment thread in the drawer.
* Notify mentioned teammate visually.
* Do not change the formal Q&A status.

8. Create Task Action

When clicking Create Task:

* Open a compact task creation modal.
* Automatically link the task to the current company, Q&A section and selected question.

Fields:

* Task title
* Owner
* Due date
* Priority: Low / Medium / High
* Status:

  * Not Started
  * In Progress
  * Waiting on Founder
  * Waiting on Partner
  * Blocked
  * Completed
* Notes

Buttons:

* Cancel
* Create Task

After saving:

* Show a linked-task indicator on the question row.
* Add the task to Team Tasks.
* Record task creation in Activity Log.

Example:
“Confirm licensing cost assumptions for upcoming compliance requirements.”

9. Flag Issue Action

When clicking Flag Issue:

* Open a compact issue form linked to the selected question or founder response.

Fields:

* Issue summary
* Risk category
* Severity:

  * Low
  * Medium
  * High
  * IC Blocker
* Impact
* Recommended next action
* Include in Investment Memo toggle
* Create linked task toggle

Buttons:

* Cancel
* Save Issue

After saving:

* Change the question status to Issue Found.
* Show a red issue badge and severity badge.
* Show a short highlighted issue preview below the question row.
* Add to Investment Memo if selected.
* Create a linked task if selected.
* Record the action in Activity Log.

10. Add to Investment Memo Action

When clicking Add to Investment Memo:

* Open a small confirmation form.

Fields:

* Finding summary
* Finding type:

  * Supporting Evidence
  * DD Finding
  * Risk
  * Condition Before Investment
* Destination:

  * DD Findings
  * Key Risks & Mitigations
  * Conditions Before Investment
* Include founder response toggle
* Include linked document toggle

Buttons:

* Cancel
* Add to Memo

After saving:

* Show a small “Added to Memo” badge on the selected question or response block.
* Record the action in Activity Log.

11. Mark Resolved Action

When clicking Mark Resolved:

* Open a simple confirmation modal.
* If the question has an issue or pending task, require a short resolution note.

Fields:

* Resolution note
* Close linked tasks toggle
* Update Investment Memo finding as resolved toggle

Buttons:

* Cancel
* Confirm Resolved

After saving:

* Change status to Resolved.
* Preserve prior notes, tasks and issues in Activity Log.
* Show a green Resolved badge.

12. Founder Response Preview Block Micro-Actions

Keep the current Founder Response preview block shown below answered questions.

At the bottom-right of each Founder Response block, add or retain three small contextual icons:

* Add Note
* Add Comment
* Add Next Action

Add Next Action opens a compact menu with:

* Create Task
* Flag Issue
* Add to Investment Memo
* Mark Resolved

These actions should allow analysts to act immediately after reading the response.

13. Additional Question Button

Keep the “+ Additional Question” button in each section and Commercial sub-section.

When clicked:

* Open a small Add Question modal.
* Pre-fill the category and sub-section.
* Do not include Send Immediately or outbound communication options.

Fields:

* Question text
* Owner
* Priority
* Internal note, optional

Buttons:

* Cancel
* Add Question

After saving:

* Add the question to the selected section.
* Status defaults to Draft.
* Show a small Additional Question badge.

14. Prototype States to Create

Create these visible states:

* Simplified Q&A toolbar with only + Add Question and Export Q&A
* Eye icon clicked with View Details drawer open
* Details drawer tab
* Notes & Actions drawer tab
* Activity Log drawer tab
* Three-dot menu open and clickable
* Add Note form open
* Add Comment composer open
* Create Task modal open
* Flag Issue modal open
* Add to Investment Memo modal open
* Mark Resolved modal open
* Founder Response block with micro-actions visible
* Question marked as Issue Found
* Question marked as Added to Memo
* Question marked as Resolved

15. Final UX Principle

Keep the Q&A page simple and action-oriented.

The analyst workflow should be:

* Read the question and founder response
* Open details only when needed
* Add an internal note or comment
* Create a next action or task
* Flag material issues
* Send important findings into the Investment Memo
* Mark the item resolved once reviewed

Do not turn this page into a founder messaging system. Its purpose is internal tracking, review and investment decision support.
