Update the “Requests & Documents” tab in the existing Due Diligence workspace for 6igma Investment OS.

Use a simple MVP workflow based on manually linking existing OneDrive or SharePoint files. Do not design API connection, folder sync, automatic file import, or duplicate document storage at this stage.

Main workflow:

* The investment team sees the full Required Documents checklist.
* For each checklist item, users can paste a OneDrive / SharePoint / external data room link.
* The dashboard stores the document link, status, reviewer notes and red flag information only.
* Users can open the linked original file from the dashboard.
* If a document is missing, mark it as Pending.
* If a document is not applicable, mark it as N/A and require a reason.

Keep the existing three DD tabs:

* Requests & Documents
* Q&A
* Timeline

Design only the Requests & Documents tab in detail now.

1. Header Area

Show:

* Title: Requests & Documents
* Helper text: “Track required DD documents and link files from the founder’s data room.”
* Progress summary:

  * Total Required
  * Available in Data Room
  * Pending
  * N/A
  * Reviewed
  * Issues Found

Actions:

* * Add Request
* Link Existing File
* Send Follow-up
* Export Checklist

Do not make “Upload File” the primary action. The primary action should be “Link Existing File”.

2. Document Checklist Table

Use expandable category sections.

Categories:

* A. Legal Due Diligence
* B. Financial DD
* C. Commercial DD
* D. Team Assessment

Each category header should show:

* Number of required items
* Available count
* Pending count
* N/A count
* Issue count
* Expand / collapse icon

Table columns:

* No.
* Required Document
* Status
* Linked File / Data Room Link
* Reviewer
* Review Status
* Red Flag
* Action

Document statuses:

* Not Requested
* Requested
* Available in Data Room
* Pending
* Not Applicable

Review statuses:

* Not Reviewed
* Under Review
* Reviewed
* Issue Found
* Cleared

Red Flag levels:

* None
* Low
* Medium
* High
* IC Blocker

3. Required Documents List

A. Legal Due Diligence

1. Company Structure, including percentage ownership of subsidiaries
2. Certificate of Incorporation and business licences
3. Patents and IP Assignment, if any
4. Cap table, including ESOP Pool and diluted ownership
5. Previous round and current SAFEs, Convertible Notes, Equity or Loan Agreements, signed
6. Updated pitch deck, if any

B. Financial DD
7. Past 6 months monthly bank statements
8. Latest audited financial statements, if available
9. Last 12-month monthly financial statements

C. Commercial DD
10. Top 5–10 client contracts, MOUs or POCs, signed
11. Top 5 provider contracts, signed

D. Team Assessment
12. Latest organizational chart, including key functions, departments, reporting lines and roles
13. Employment agreements for founders and key management personnel
14. Latest month payroll record breakdown by employee and proof of payment

4. Link Existing File Interaction

When a user clicks “Link Existing File” on a checklist row, open a small modal.

Modal title:
Link Existing File

Fields:

* Required Document name, pre-filled and read-only
* File name
* Paste OneDrive / SharePoint / Data Room Link
* Source type dropdown:

  * OneDrive
  * SharePoint
  * Google Drive
  * Dropbox
  * Other Data Room
* Optional note
* Received date
* Reviewer

Buttons:

* Cancel
* Save Link

After saving:

* Status automatically changes to “Available in Data Room”
* Show a source badge, e.g. SharePoint Link
* Show the linked file name
* Add action: Open File
* Allow replacing or removing the link later

5. Pending Document Interaction

When a document is not yet available, allow user to mark it as Pending.

Pending state should include:

* Status badge: Pending
* Request sent date
* Follow-up due date
* Note
* * Create Follow-up Task button

Pending tasks should later appear in Team Tasks.

6. N/A Interaction

When a document does not apply, allow user to mark it as Not Applicable.

Require:

* N/A reason text field

Example:
“No registered patents; company confirms all relevant software IP is assigned through employment agreements.”

Show the N/A reason directly in the row detail or side drawer.

7. Review and Red Flag Interaction

Allow the reviewer to:

* Mark document as Under Review
* Mark Reviewed
* Mark Issue Found
* Mark Cleared
* Add review note
* Assign red flag level
* Mark as IC Blocker if material

A red-flagged item should be visually highlighted and later flow into Investment Memo DD Findings.

8. Row Detail Drawer

Clicking a checklist row should open a right-side detail drawer showing:

* Required document
* Category
* Current status
* Linked external file
* Source type
* Request date
* Received date
* Reviewer
* Review notes
* Follow-up history
* Related task
* Red flag
* IC Blocker toggle

Actions:

* Link Existing File
* Open Linked File
* Replace Link
* Add Note
* Create Follow-up Task
* Flag Issue
* Mark Cleared

9. Important MVP Rule

Do not design automatic OneDrive or SharePoint folder connection yet.
Do not design automatic sync.
Do not design bulk file upload.
Do not store duplicate files in the dashboard by default.

The MVP only needs:

* Full checklist
* Manually pasted external file links
* Open original file
* Status tracking
* Reviewer notes
* Red flag tracking
* Follow-up task creation

10. Responsive Requirement

Do not use horizontal scrolling.

On wide screens:

* Use compact grouped table sections.

On smaller screens:

* Show checklist items as expandable rows.
* Keep only Required Document, Status, Linked File, Review Status and Red Flag visible.
* Move secondary information into the detail drawer.

Final goal:
Build a lightweight DD document tracker where the investment team can manage the complete required-document checklist, manually link OneDrive or SharePoint files, track pending and N/A items, review documents, flag risks, and create follow-up tasks without storing duplicate files or requiring API integration.
