Add a complete interaction flow for the “Mark N/A” action in each Required Document item inside the Requests & Documents tab.

Do not redesign the checklist. Keep the current row menu, detail drawer, N/A Reason block, note actions and existing visual style.

Purpose:
Allow an analyst to mark a requested document as Not Applicable only when a clear reason is recorded and reviewed. N/A should not be treated the same as a received and cleared document.

1. Mark N/A Action Entry Points

Allow the user to start the Mark N/A flow from:

* Three-dot row action menu: “Mark N/A”
* Right-side item detail drawer action: “Mark N/A”

When clicked, open a confirmation form in a modal or inside the right-side drawer.

2. Mark N/A Form

Modal / drawer title:
Mark Document as Not Applicable

Show the selected document item at the top:

* Required document name
* DD category
* Current status
* Related company

Form fields:

A. N/A Reason — mandatory

* Large text area
* Label: “Reason this document is not applicable”
* Placeholder: “Explain why this document is not required or does not exist for this company.”

B. Basis for N/A Assessment — mandatory
Dropdown options:

* Founder confirmation
* Document review
* Legal review
* Investment team assessment
* Not relevant to business model
* Not available because company is pre-revenue / early stage
* Other

C. Supporting Evidence — optional

* Link supporting document
* Link meeting note
* Link founder response
* Paste external source link
* Add internal note

D. Reviewer Information

* Reviewed by, auto-filled
* Review date, auto-filled
* Confidence level: High / Medium / Low

E. Additional Follow-up

* Toggle: “Further confirmation required”
* Toggle: “Create follow-up task”
* Toggle: “Add this note to Investment Memo if material”

If “Further confirmation required” is selected, show:

* Clarification required
* Owner
* Due date
* Task priority

3. Buttons

Show:

* Cancel
* Confirm N/A

Do not allow confirmation until the mandatory N/A Reason and Basis for N/A Assessment fields are completed.

4. After Confirming N/A

Update the checklist row:

Document Status:

* Show grey badge: Not Applicable

Review Outcome:

* Replace “Cleared” with a clearer badge:

  * N/A Confirmed
    or
  * Reason Reviewed

Linked File column:

* Show N/A unless supporting evidence is linked

Display an N/A Reason preview block directly below the row:

* Neutral light-grey background
* Title: N/A Reason
* Full reason text
* Optional metadata:

  * Basis: Founder Confirmation
  * Reviewed by: Amara Diallo
  * Date: 06 Jun 2026
  * Confidence: High

Example:
N/A Reason: No registered patents; company confirms all relevant software IP is assigned through employment agreements.
Basis: Founder Confirmation | Reviewed by: Amara Diallo | 06 Jun 2026

5. Add Quick Actions to the N/A Reason Block

At the bottom-right of the N/A Reason block, add small contextual action icons:

* Add Note
* Add Comment
* Add Next Action
* Edit N/A Reason

Use small subtle icon buttons with tooltips.

Behavior:

* Add Note opens a quick internal note composer linked to this N/A item.
* Add Comment opens a lightweight collaboration comment box.
* Add Next Action opens options:

  * Request Further Confirmation
  * Create Follow-up Task
  * Assign Review
  * Add to Investment Memo
  * Reopen Requirement
* Edit N/A Reason reopens the N/A form with existing data pre-filled.

6. Reopen Requirement Action

Allow users to reverse an N/A decision if later information shows the document is required.

Add action:
Reopen Requirement

When clicked:

* Open confirmation dialog:
  “Reopen this document request?”
* Require short reason for reopening.
* Allow setting new status:

  * Requested
  * Pending
  * Available in Data Room
* Allow creating a follow-up task.

After confirming:

* Remove active N/A status.
* Preserve the previous N/A reason in Activity Log.
* Show the new current status on the checklist row.

7. N/A with Further Confirmation Required

If an analyst believes an item may be N/A but still needs founder confirmation:

Use status:

* Pending Confirmation

Do not mark it immediately as fully Not Applicable.

Display:

* Yellow badge: Pending Confirmation
* Short note block:
  “Potentially N/A — awaiting founder confirmation.”

Provide actions:

* Send Clarification Request
* Create Task
* Confirm N/A Later

8. Activity Log Updates

Every N/A action should create an audit trail entry:

* Marked as Not Applicable
* N/A reason added
* Supporting evidence linked
* N/A reason edited
* Further confirmation requested
* Task created
* N/A item added to Investment Memo
* Requirement reopened

Each log entry should show:

* Date and time
* User
* Action
* Previous status → New status
* Note where relevant

9. Connection to Investment Memo

If the N/A item is material, allow analyst to send it to the Investment Memo.

Example:
For missing patents or IP assignments, analyst can mark:

* Add to Investment Memo
* Finding type: DD Finding / Risk / Condition Before Investment

After saving:

* Show small badge: Added to Memo
* Link the item to DD Findings in the Investment Memo.

10. Prototype States to Create

Create these visible interaction states:

* Three-dot menu with Mark N/A option selected
* Mark Document as Not Applicable modal open
* Validation state when mandatory reason is missing
* Confirmed N/A row with N/A Reason preview block
* N/A Reason block with quick-action icons
* Pending Confirmation state
* Edit N/A Reason state
* Reopen Requirement confirmation modal
* N/A item marked as Added to Memo

Important UX Logic:

* Not Applicable means the requested document is not relevant or does not exist for a documented reason.
* Cleared means a reviewed item has no remaining issue.
* Do not treat Not Applicable and Cleared as the same status.
* Analysts must always record the N/A reason before confirming the item as Not Applicable.

Final goal:
Make Mark N/A a clear, auditable DD action where analysts can document why a required item does not apply, capture evidence, request clarification if needed, add notes or follow-up actions immediately, and reopen the requirement later if new information arises.
