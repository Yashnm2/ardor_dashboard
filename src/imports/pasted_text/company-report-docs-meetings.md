Design the “Documents & Meetings” tab inside the existing 6igma Investment OS Company Report.

Keep the current clean style:

* Light grey page background
* White rounded cards with subtle borders
* Purple accents
* Compact section header with title only: “Documents & Meetings”
* Source / updated metadata where relevant
* Edit and Comment icons
* No charts
* No unnecessary KPI cards
* No page-level horizontal scrolling

Main purpose:
Create one central place for analysts to store and access all company documents and meeting records throughout the investment process.

Important distinction:

* This tab is a central company record for all files and meetings.
* The Due Diligence tab separately tracks required DD documents, open questions and DD status.
* A document used in DD may show a small “Linked to DD” badge and open the related DD item.

Use only two main cards:

1. Documents

2. Meetings

3. DOCUMENTS CARD

Create one full-width card called:
Documents

Card header:

* Title: Documents
* Small text: “Store and access company files, data room links and supporting materials.”
* Small count labels: 12 Files | 3 Pending Review | 4 Linked to DD

Top actions:

* * Add Document
* Link Existing File
* Import Folder Link
* Search Documents
* Filter: Category
* Filter: Stage
* Filter: Status

MVP rule:
“Link Existing File” should support pasting a OneDrive, SharePoint or Google Drive file link. The dashboard stores the file name, link, category, review status, notes and related stage without requiring API integration.

Create one flexible document table.

Default columns:

* Document Name
* Category
* File Source
* Related Stage
* Uploaded / Added Date
* Review Status
* Owner / Reviewer
* Related Item
* Notes
* Actions

Populate with generic demo data:

| Document Name | Category | File Source | Related Stage | Added Date | Review Status | Owner / Reviewer | Related Item | Notes |
| Company Pitch Deck_2026.pdf | Pitch Deck | SharePoint | Initial Assessment | 20 May 2026 | Reviewed | Amara Diallo | — | Latest company deck |
| Financial Model_v3.xlsx | Financials | OneDrive | Due Diligence | 25 May 2026 | In Review | James Okonkwo | Linked to DD | Revenue assumptions pending review |
| Cap Table_Current.xlsx | Cap Table | SharePoint | Due Diligence | 27 May 2026 | Issue Found | Amara Diallo | Linked to DD | Clarification required |
| Product Demo Recording.mp4 | Product | Google Drive | Group Call | 22 May 2026 | Reviewed | Fatima Sy | Meeting Attachment | Demo recording |
| Signed SAFE Agreement.pdf | Legal / Investment | SharePoint | Closing | Missing Data | Pending Review | Missing Data | — | Missing Data |

Category dropdown options:

* Pitch Deck
* Financials
* Cap Table
* Legal / Corporate
* Commercial Contract
* Product / Technology
* Team / HR
* Fundraising
* Investment Document
* Meeting Attachment
* Other

File Source badge options:

* OneDrive
* SharePoint
* Google Drive
* Uploaded File
* External Link

Related Stage options:

* Sourced
* Intro Call
* Pre-Memo
* Group Call
* Due Diligence
* IC Review
* Term Negotiation
* Closing
* Portfolio

Review Status options:

* Not Reviewed
* In Review
* Reviewed
* Issue Found
* Missing Data

Related Item display:

* Linked to DD
* Linked to Meeting
* Linked to IC Memo
* No Link

Row actions menu:

* Open File
* View Details
* Edit Document
* Add Note
* Link to DD
* Link to Meeting
* Replace Link
* Delete

Design requirements:

* Keep the table compact and readable.
* Freeze Document Name column if the table scrolls internally.
* Sticky header while scrolling within the card.
* Long notes show maximum 2 lines and expand on click.
* Use small coloured status badges:

  * Reviewed = green
  * In Review = purple
  * Issue Found = red
  * Not Reviewed = grey
  * Linked to DD = light purple
* Empty values show “Missing Data”.

DOCUMENT DETAIL DRAWER

When clicking View Details, open a right-side drawer.

Show:

* Document Name
* Category
* File Source
* File Link
* Related Stage
* Date Added
* Reviewer
* Review Status
* Related DD Item or Meeting
* Notes
* Comment history

Actions:

* Open Linked File
* Replace Link
* Edit Details
* Add Note
* Link to DD
* Mark Reviewed
* Flag Issue

2. ADD / LINK DOCUMENT INTERACTION

When clicking “+ Add Document” or “Link Existing File”, open a compact modal.

Fields:

* Document Name
* Category
* File Source
* Upload File or Paste Link
* Related Stage
* Reviewer
* Review Status
* Link to DD Item, optional
* Link to Meeting, optional
* Notes

Buttons:

* Cancel
* Save Document

If a document is linked to DD:

* Show “Linked to DD” badge in the document table.
* Clicking the badge opens the related DD request or Q&A item.

3. MEETINGS CARD

Create one full-width card called:
Meetings

Card header:

* Title: Meetings
* Small text: “Track founder calls, internal reviews, IC discussions and follow-up actions.”
* Small count labels: 6 Meetings | 1 Upcoming | 2 Actions Pending

Top actions:

* * Add Meeting
* Upload Transcript
* Search Meetings
* Filter: Meeting Type
* Filter: Stage

Create a clean chronological meeting list or compact table.

Default columns:

* Date
* Meeting Type
* Related Stage
* Attendees
* Meeting Summary
* Files / Transcript
* Next Action
* Owner
* Status
* Actions

Populate with generic demo data:

| Date | Meeting Type | Related Stage | Attendees | Meeting Summary | Files / Transcript | Next Action | Owner | Status |
| 20 May 2026 | Founder Intro Call | Intro Call | Founder, Analyst | Initial business and fundraising discussion | Transcript Attached | Prepare Pre-Memo | Amara Diallo | Completed |
| 23 May 2026 | Product Demo | Group Call | Founder, Investment Team | Product walkthrough and GTM review | Recording + Notes | Request supporting documents | James Okonkwo | Completed |
| 29 May 2026 | DD Follow-Up Call | Due Diligence | Founder, Analyst | Clarified financial model and cap table questions | Notes Attached | Review updated cap table | Amara Diallo | Action Pending |
| 05 Jun 2026 | Internal Review | Due Diligence | Investment Team | Discuss key DD findings and open risks | Meeting Notes | Draft IC Memo | Kwame A. | Scheduled |

Meeting Type options:

* Founder Intro Call
* Product Demo
* Group Call
* DD Follow-Up Call
* Internal Review
* IC Meeting
* Term Sheet Discussion
* Portfolio Update
* Other

Status options:

* Scheduled
* Completed
* Action Pending
* Cancelled

Design rules:

* Display meetings newest first by default.
* Scheduled upcoming meeting may be pinned at the top.
* Use short one-line meeting summary previews.
* Files / Transcript cell may show small badges:

  * Transcript
  * Recording
  * Notes
  * Deck
* Next Action should be visible at a glance.
* Do not create a complicated calendar view.

MEETING ROW ACTIONS

Three-dot menu actions:

* View Meeting Details
* Edit Meeting
* Add Notes
* Upload Transcript
* Attach Document
* Create Task
* Mark Completed
* Delete

Menu opens on click, not hover.

4. MEETING DETAIL DRAWER

When clicking View Meeting Details, open a right-side drawer.

Show:

* Meeting Title / Type
* Date and Time
* Related Stage
* Attendees
* Meeting Summary
* Discussion Notes
* Key Takeaways
* Documents Attached
* Transcript / Recording Link
* Next Actions
* Linked Tasks
* Comments

Actions:

* Edit Meeting
* Add Note
* Upload Transcript
* Attach Document
* Create Task
* Link to DD
* Mark Completed

For Discussion Notes and Key Takeaways:

* Allow rich text editing.
* Support paragraph, bullets, numbered lists, bold, italic, underline, text highlight and links.

5. ADD MEETING INTERACTION

When clicking “+ Add Meeting”, open a compact modal or right-side drawer.

Fields:

* Meeting Type
* Meeting Title
* Date and Time
* Related Stage
* Attendees
* Meeting Summary
* Meeting Link, optional
* Attach Document, optional
* Transcript / Recording Link, optional
* Next Action
* Task Owner
* Status

Buttons:

* Cancel
* Save Meeting

After saving:

* Add the meeting to the Meetings list.
* If Next Action is entered, allow a small toggle:
  “Create linked Team Task”.

6. UPLOAD TRANSCRIPT / MEETING NOTES

When clicking Upload Transcript:

* Allow file upload or paste external file link.
* Select which meeting the transcript belongs to.
* Show a transcript badge on the meeting row.

For meeting notes:

* Clicking Add Notes opens a Rich Text Editor with Write / Preview.
* Support:

  * Headings
  * Paragraphs
  * Bold
  * Italic
  * Underline
  * Bullet points
  * Numbered lists
  * Text highlight
  * Hyperlinks
* Save renders notes cleanly in the meeting details drawer.

7. DOCUMENTS AND MEETINGS LINKAGE

Allow documents and meetings to be linked together.

Examples:

* Pitch deck linked to Founder Intro Call
* Product demo recording linked to Group Call
* Updated cap table linked to DD Follow-Up Call
* IC memo linked to Internal Review

In the UI:

* Document rows can show “Linked to Meeting”.
* Meeting rows can show file badges.
* Clicking the badge opens the linked file or related record.

8. EDITING RULE

Narrative content:

* Meeting Summary
* Meeting Notes
* Key Takeaways
* Document Notes

Use Rich Text Editor with Write / Preview.

Structured information:

* Document table fields
* Meeting table fields
* Status, categories, dates and owners

Use inline editing or compact edit drawer.

Every card must retain:

* Edit icon
* Comment icon

9. EMPTY AND MISSING DATA STATES

If no documents exist:

* Show: “No documents have been added.”
* Actions: + Add Document | Link Existing File

If no meetings exist:

* Show: “No meetings have been recorded.”
* Actions: + Add Meeting

For missing cell values:

* Show grey badge: Missing Data
* Do not leave blank cells.

10. BACKEND-READY REQUIREMENTS

Design both cards as dynamic data components for future backend integration.

Documents should support:

* File records
* External file links
* Category
* Review status
* Related stage
* Reviewer
* Linked DD item
* Linked meeting
* Notes
* Source
* Last updated

Meetings should support:

* Meeting records
* Date and time
* Meeting type
* Related stage
* Attendees
* Notes
* Transcript / recording links
* Attached documents
* Next actions
* Linked tasks
* Status
* Comments

Do not show technical backend field names in the visible UI.

11. FINAL PAGE LAYOUT

Use only this structure:

Documents & Meetings

[ Documents ]
Flexible document table with upload / link actions

[ Meetings ]
Chronological meeting list or compact table with notes, transcript and next action

Do not add:

* KPI dashboard cards
* Charts
* Duplicate DD request tracker
* Separate document categories pages
* Complex calendar view

12. RESPONSIVE REQUIREMENTS

Desktop:

* Documents and Meetings display as two stacked full-width cards.
* Tables remain compact and readable.

Compact desktop:

* Hide secondary columns using a Columns control if needed.
* Allow internal table scroll only, never page-level horizontal scrolling.

Tablet / mobile:

* Convert document and meeting rows into expandable cards.
* Detail drawer becomes full-screen overlay.
* Keep add, edit and comment actions accessible.

13. REQUIRED PROTOTYPE STATES

Create these prototype states:

1. Default Documents & Meetings page with both cards populated using demo data.
2. Documents table with a row showing Linked to DD.
3. Link Existing File modal open with OneDrive / SharePoint / Google Drive link input.
4. Document Details drawer open.
5. Meetings list with one upcoming meeting pinned at the top.
6. Add Meeting drawer open.
7. Meeting Details drawer with attached files, transcript and next action.
8. Rich Text Meeting Notes editor open.
9. Three-dot row action menu open and clickable.
10. Empty Documents state.
11. Empty Meetings state.
12. Responsive mobile layout without page-level horizontal scrolling.

Final goal:
Create a clean and practical Documents & Meetings section where analysts can centralise all company files and meeting history, link external data-room files manually, connect documents to DD or meetings, capture meeting notes and next actions, and later connect the interface to backend data without overcomplicating the MVP.
