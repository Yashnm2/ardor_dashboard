Design the “Investment Memo” tab inside the existing 6igma Investment OS Company Report.

Keep the existing visual style:

* Light grey background
* White rounded content cards
* Purple accents
* Compact professional typography
* Existing company header and left navigation
* No page-level horizontal scrolling

MAIN PURPOSE

Create a document workspace where analysts prepare an investment memo using information already collected in Company Report, Due Diligence, Documents and Meetings.

This tab is not another dashboard and should not duplicate all raw information.
It should summarise the most important points required for an investment decision.

Do not include voting here because voting belongs in the separate IC Review page.

EMPTY STATE FIRST

The current Investment Memo tab is blank. Create an empty state when no memo has been prepared yet.

Empty state content:

* Title: Investment Memo
* Icon: document / memo icon
* Message: “No investment memo has been created for this company.”
* Supporting text: “Generate a draft from existing company data or start writing manually.”
* Primary button: Generate Memo Draft
* Secondary button: Start Blank Memo

Small note:
“Generated content must be reviewed and approved by the investment team before use.”

MEMO WORKSPACE STATE

After a memo is created, show a clean document workspace.

Top memo header card:

* Memo Title: FinVault — Pre-Investment Memo
* Memo Type dropdown:

  * Pre-Investment Memo
  * IC Memo
  * Final Investment Memo
* Status badge:

  * Draft
  * In Review
  * Ready for IC
  * Final
* Prepared By: Amara Diallo
* Reviewer: Missing Data
* Version: v0.1
* Last Updated: 05 Jun 2026

Header actions:

* Update from Company Report
* Export PDF
* Request Review
* Version History
* More menu

Important:
“Update from Company Report” should refresh selected information from existing report sections while preserving analyst edits.

MAIN LAYOUT

Use a two-column workspace:

Left side:
Sticky memo outline navigation, approximately 220px wide.

Right side:
Large white document canvas displaying the selected memo section.

Memo outline sections:

1. Executive Summary
2. Investment Recommendation
3. Company Overview
4. Problem & Solution
5. Market Opportunity
6. Business Model & Go To Market
7. Traction & Financial Performance
8. Management Team
9. Competitive Landscape
10. Investment Needs & Funding
11. Deal Terms & Cap Table
12. Due Diligence Findings
13. Key Risks & Mitigations
14. Exit Opportunities
15. 6igma Strategic Value-Add
16. Conditions / Outstanding Items
17. Final Recommendation

Outline behaviour:

* Show active section with purple highlight.
* Show completion status beside each section:

  * Completed = green dot
  * Draft = purple dot
  * Missing Data = grey dot
  * Review Required = amber dot
* Clicking a section opens that content on the right.
* Keep the outline sticky while scrolling.

DOCUMENT CANVAS

Each selected section should display as a clean memo page section.

Section header includes:

* Section title
* Completion status
* Source indicator
* Last edited by / date

Content body:

* Rich text narrative
* Bullet points where needed
* Small linked-source references where relevant
* Missing Data callouts where required

Bottom-right section actions:

* Edit
* Comment

Top-right section utility:

* Mark Complete
* Pull Latest Data, if applicable

Do not display all sections in separate dashboard cards. The right side should feel like one professional editable memo document.

DEFAULT SELECTED SECTION: EXECUTIVE SUMMARY

Show Executive Summary as the selected section in the prototype.

Content example:

Executive Summary

“FinVault is an early-stage fintech company providing digital lending infrastructure for financial institutions serving underserved small businesses. The company is currently in Due Diligence and is seeking capital to support commercial expansion and product development.”

Investment Snapshot:

* Sector: Fintech Infrastructure
* Geography: West Africa
* Stage: Seed
* Current Pipeline Stage: Due Diligence
* Proposed Investment Amount: Missing Data
* Proposed Instrument: Missing Data
* Overall Recommendation: Proceed with Further Review

Key Reasons to Consider:

* Large unmet need for digital SME lending infrastructure
* Early commercial validation mentioned
* Potential fit with 6igma’s fintech investment thesis

Key Open Issues:

* Cap table clarification required
* Financial model assumptions pending review
* Final deal terms not yet confirmed

Source:
Company Report + Due Diligence Findings

Label this content:
AI Draft — Review Required

Actions:

* Review
* Edit
* Approve Section

INVESTMENT RECOMMENDATION SECTION

Create a simple memo section with:

Recommendation Status:

* Proceed
* Watch
* Pass
* More DD Required

Selected demo status:
Proceed with Further Review

Content:

* Recommended Investment Amount: Missing Data
* Proposed Instrument: Missing Data
* Key Conditions Before Investment: Missing Data
* Decision Rationale: rich text paragraph area

Do not include committee votes here.

DEAL TERMS & CAP TABLE SECTION

This section should pull structured information from Investment Needs & Funding.

Show compact linked summary blocks:

* Round Size
* Instrument
* Valuation Cap / Valuation
* Discount
* Lead / Key Co-investors
* Committed Investors
* Remaining Room for 6igma
* Founder Ownership
* ESOP Pool
* Post-Round Dilution

Any missing information displays:
Missing Data

Add link:
View Full Funding & Cap Table Details

DUE DILIGENCE FINDINGS SECTION

Show a concise memo-ready summary pulled from the DD workspace.

Structure:

* Key Documents Reviewed
* Material Findings
* Red Flags
* Open Questions
* Outstanding Documents
* Required Before Closing

Each finding may show:

* Severity badge: High / Medium / Low
* Related document or Q&A link
* Status: Open / Resolved / To Confirm

Add link:
Open Full Due Diligence Workspace

KEY RISKS & MITIGATIONS SECTION

Use a compact editable table:

Columns:

* Risk
* Severity
* Evidence / Rationale
* Mitigation
* Status

Demo rows:

* Cap table discrepancy | High | Ownership clarification required | Request updated signed cap table | Open
* Financial assumption validation | Medium | Model assumptions pending review | Validate revenue and cost drivers | Open
* Customer concentration | Missing Data | Missing Data | Request customer revenue breakdown | To Confirm

Allow:

* Inline editing
* * Add Risk
* Missing Data for blank values

RICH TEXT EDITING

For narrative memo sections, clicking Edit opens a Rich Text Editor inside the document canvas.

Support:

* Font size
* Heading / Sub-heading / Paragraph
* Bold
* Italic
* Underline
* Text colour presets
* Highlight colour presets
* Bullet lists
* Numbered lists
* Indented bullets
* Links
* Undo / Redo

Show:

* Write tab
* Preview tab
* Cancel
* Save Changes

Use limited professional colours only:

* Default text
* Purple emphasis
* Green positive
* Amber watch item
* Red concern

AI-ASSISTED DRAFT WORKFLOW

Support future OpenAI API integration through these actions:

Generate Memo Draft:

* Creates draft content using existing approved Company Report, DD, Documents and Meeting information.
* Generated sections display badge: AI Draft — Review Required.

Update from Company Report:

* Suggests updates when underlying information changes.
* Do not overwrite analyst-approved content automatically.

Section approval:

* Each AI-generated section supports:

  * Review
  * Edit
  * Approve Section
* After approval, badge becomes: Analyst Approved.

Important:

* AI must not invent figures, terms, ownership, risks or conclusions.
* Missing information must remain labelled Missing Data.
* Analyst review is required before the memo can be marked Ready for IC.

COMMENTS AND REVIEW

Clicking Comment on any section opens a lightweight comment panel:

* Comment field
* @Mention teammate
* Post Comment
* Resolve Comment

Show comment count beside the section in the outline where comments exist.

REQUEST REVIEW INTERACTION

When clicking Request Review:

* Open a small modal:

  * Select reviewer
  * Optional note
  * Due date
  * Send for Review

After sending:

* Memo status changes from Draft to In Review.

EXPORT PDF

Export PDF button should be visible in the memo header.
Exported memo should include:

* Company name
* Memo type
* Version
* Last updated date
* All completed memo sections
* Source references where available
* Missing Data labels where unresolved

Do not include internal comments in the exported version unless specifically selected.

BACKEND-READY REQUIREMENTS

Design the memo as a dynamic document component.

The backend should later support:

* Memo type
* Memo status
* Version history
* Section content
* Section approval status
* Section source links
* Comments
* Reviewer assignment
* Export state
* Linked data from Company Report and Due Diligence

Do not show technical backend field names in the visible UI.

RESPONSIVE REQUIREMENTS

Desktop:

* Sticky outline on the left and document canvas on the right.

Compact desktop:

* Keep outline narrow and readable.

Tablet / mobile:

* Collapse outline into a section dropdown.
* Document canvas becomes full width.
* Editing opens full-screen mode if needed.
* No horizontal scrolling.

REQUIRED PROTOTYPE STATES

Create these states:

1. Empty Investment Memo state with Generate Memo Draft and Start Blank Memo.
2. Memo workspace showing Executive Summary selected.
3. Sticky memo outline with section completion statuses.
4. Executive Summary showing AI Draft — Review Required.
5. Rich Text Edit mode for a narrative section.
6. Key Risks & Mitigations editable table state.
7. Request Review modal open.
8. Version History drawer open.
9. Export PDF action visible.
10. Responsive state without page-level horizontal scrolling.

Final goal:
Create a clean Investment Memo workspace that turns existing company research and diligence findings into a reviewable investment decision document. Keep detailed raw information in the existing Company Report and DD sections, while allowing analysts to draft, edit, comment, approve, version and export a concise memo for investment review.
