Refine the “Requests & Documents” tab inside the Due Diligence workspace for 6igma Investment OS.

Main requirement:
Bring the full Required Documents checklist into the dashboard, but design the workflow so the system does not require every file to be uploaded and stored again.

The dashboard should primarily track document requirements, status, review notes and links to existing files in the founder’s data room or external storage.

Do not design this as a heavy file storage system. Design it as a DD document request and review tracker.

1. Requests & Documents Header

At the top of the selected company’s Requests & Documents tab, show:

* Title: Requests & Documents
* Helper text: “Track required DD documents, link available data room files, identify pending items and record N/A reasons.”
* Document progress summary:

  * Total Required
  * Available in Data Room
  * Pending
  * Not Applicable
  * Reviewed
  * Issues Found

Actions:

* * Add Request
* Link Existing File
* Upload New File
* Send Follow-up
* Export Checklist

2. Storage / File Handling Logic

Clearly design the document workflow around linking existing files instead of uploading duplicates.

Each requested document can have one of these file actions:

* Link Existing File from Data Room
* Upload New File
* Open Linked File
* Replace Link
* Mark as Pending
* Mark as N/A and add reason

Important UX note:
Files already available in a founder data room should be linked to the checklist item, not uploaded again into the dashboard.

Show file source badges:

* Data Room Link
* Google Drive
* Uploaded File
* Email Attachment
* Missing

3. Required Documents Table

Create a structured table grouped by DD category.

Columns:

* No.
* Required Document
* Status
* Available in Data Room
* Documents Pending
* Docs N/A + Reason
* Linked File / Source
* Review Status
* Reviewer
* Red Flag
* Actions

Status options:

* Not Requested
* Requested
* Received
* Linked from Data Room
* Under Review
* Reviewed
* Issue Found
* Cleared
* Pending
* Not Applicable

Actions per row:

* Link File
* Upload
* Open
* Add Note
* Flag Issue
* Create Task
* Mark N/A

4. Required Document Categories and Items

Add the complete checklist below.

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

15. Category Design

Each category should be an expandable accordion section.

Category header should show:

* Category name
* Total requested documents
* Number available
* Number pending
* Number reviewed
* Number with issues
* Expand / collapse icon

Example:
Legal Due Diligence — 6 Items | 4 Available | 1 Pending | 1 Under Review

6. Table Interaction

For each required document row:

Available in Data Room:

* Toggle or status badge
* When selected, allow user to paste or attach an external file link
* Display source badge and file name

Documents Pending:

* Toggle or status badge
* Add follow-up date
* Add founder request note
* Allow conversion into a task

Docs N/A + Reason:

* Checkbox or status selection
* Mandatory reason text field when selected
* Example: “No registered IP; company relies on internally developed software and assignment agreements will be requested.”

Linked File / Source:

* Show file name or link
* Show external source badge
* Open file action
* Do not duplicate file storage unless user chooses Upload New File

Review Status:

* Pending Review
* Reviewed
* Issue Found
* Cleared

Red Flag:

* None
* Low
* Medium
* High
* IC Blocker

7. Row Detail Drawer

When clicking a document row, open a side drawer showing:

* Document requirement
* Category
* Request status
* Data room availability
* Linked file or uploaded file
* Request date
* Received date
* Review owner
* Review notes
* Follow-up history
* Related questions
* Related tasks
* Risk flag
* IC blocker toggle

Drawer actions:

* Link Existing File
* Upload New File
* Add Review Note
* Request Updated Version
* Create Follow-up Task
* Flag Issue
* Mark Cleared

8. Avoid Duplicate Storage

Reflect this principle in the design:

* The dashboard stores checklist items, status, notes and file links.
* External data room files remain stored in the original data room.
* Only upload files directly when there is no external source or when the team specifically wants a controlled internal copy.
* Allow one file to be linked to multiple DD requests where relevant.
* Keep a version history for updated links or uploaded replacement files.

9. Connection to Other Workspaces

* Pending document requests can create tasks in Team Tasks.
* Red-flagged documents should appear in Investment Memo under DD Findings and Key Risks.
* Documents linked here should also appear in the company’s Documents & Meetings section.
* When all critical required documents are reviewed or explained, allow the deal to move toward drafting the IC Memo.

10. Responsive Design

Do not require horizontal scrolling.

Desktop:

* Use expandable grouped categories and a compact table.

Smaller screens:

* Show document items as expandable rows/cards.
* Keep core information visible:
  Required Document, Status, Linked File, Review Status, Red Flag.
* Move secondary data into the row detail drawer.

Final goal:
Create a practical DD required-document tracker that includes the full checklist, supports linking files from an existing data room, tracks pending and N/A items, records review status and risks, and avoids unnecessary duplicate file uploads or storage usage.
