Redesign the existing “Investment Memo” tab based on the simple single-page rich text memo format shown in the reference.

MAIN CHANGE

Create only one Investment Memo document per company.

Remove:

* Memo type dropdown
* Pre-Investment Memo / IC Memo / Final Investment Memo options
* Internal memo outline sidebar
* Separate section canvas
* Section-by-section approval workflow
* Multiple memo cards

The page should function as one clean editable memo document with headings inside the content body.

PAGE HEADER

Show a simple header:

Title:
Investment Memo

Metadata:

* Last updated: [Date and Time]
* Prepared by: [Name]
* Status: Draft / In Review / Approved

Top-right actions:

* Generate Draft
* Update from Company Report
* Download
* Save Changes
* More menu: Version History

Keep buttons compact. `Save Changes` is disabled until the memo is edited.

DOCUMENT EDITOR

Create one large full-width white editor card below the header.

The editor should look like a clean investment memo document, not a dashboard.

At the top of the editor, show a compact rich text toolbar:

* Bold
* Italic
* Underline
* Strikethrough
* Heading 1
* Heading 2
* Heading 3
* Normal Text
* Font Size
* Text Colour
* Highlight Colour
* Bullet List
* Numbered List
* Indent
* Outdent
* Link
* Undo
* Redo

Formatting requirements:

* Support paragraph text
* Support headings and sub-headings
* Support bold, italic, underline and strikethrough
* Support bullet points and numbered lists
* Support hyperlinks
* Support limited professional text colours and highlights only
* Do not allow unlimited colours that make the memo inconsistent

Suggested colour presets:

* Default Dark Text
* Purple Emphasis
* Green Positive
* Amber Watch Item
* Red Concern

Suggested highlight presets:

* None
* Light Yellow
* Light Purple
* Light Green
* Light Red

DEFAULT MEMO CONTENT STRUCTURE

Populate the editor with generic memo headings only. Do not use company-specific content.

1. Executive Summary

[Enter a concise summary of the company, investment opportunity and current recommendation.]

2. Key Investment Highlights

* Market Opportunity: [To Fill]
* Product / Solution: [To Fill]
* Business Model: [To Fill]
* Traction: [To Fill]
* Team: [To Fill]
* Strategic Fit with 6igma: [To Fill]

3. Key Concerns / Risks

* Market or competition risk: [To Fill]
* Product or technology risk: [To Fill]
* Financial or unit economics risk: [To Fill]
* Regulatory or legal risk: [To Fill]
* Team or execution risk: [To Fill]

4. Traction & Financial Performance

* Latest Users / Customers: [To Fill]
* Monthly Revenue / MRR: [To Fill]
* ARR / Annualized Revenue Run Rate: [To Fill]
* Gross Margin: [To Fill]
* Burn / Net Profit or Loss: [To Fill]
* Runway: [To Fill]

5. Investment Needs & Funding

* Round Size / Amount Being Raised: [To Fill]
* Target Close: [To Fill]
* Instrument: [To Fill]
* Valuation Cap / Valuation: [To Fill]
* Discount: [To Fill]
* Lead / Key Co-investors: [To Fill]
* Committed Investors: [To Fill]
* Remaining Room for 6igma: [To Fill]

6. Due Diligence Findings

Documents Reviewed:

* [To Fill]

Material Findings:

* [To Fill]

Outstanding Items:

* [To Fill]

Required Before Closing:

* [To Fill]

7. Exit Opportunities

* Potential Exit Routes: [To Fill]
* Founders’ Aspiration: [To Fill]
* 6igma View: [To Fill]

8. Recommendation & Next Steps

Recommendation:
[Proceed / Watch / Pass / More DD Required]

Rationale:
[Enter concise investment rationale.]

Next Steps:

1. [To Fill]
2. [To Fill]
3. [To Fill]

Conditions Before Investment:

* [To Fill]

EDITOR BEHAVIOUR

* The entire memo is editable in one continuous document.
* Analysts can scroll through the memo and update any section directly.
* Do not force users to open separate section pages.
* Use rich text formatting naturally within the memo.
* Allow analysts to paste text from reports, DD notes or meeting transcripts.

GENERATE DRAFT INTERACTION

When clicking `Generate Draft`:

* Generate a draft Investment Memo using existing Company Report, Due Diligence, Documents and Meetings data.
* Insert generated content into the same single-page editor.
* At the top of the editor, show a small badge:
  `AI Draft — Review Required`
* Do not create separate AI-generated sections or separate memo versions automatically.
* Any unavailable data must remain labelled `[To Fill]` or `Missing Data`.
* AI must not invent figures, terms, risks or conclusions.

UPDATE FROM COMPANY REPORT INTERACTION

When clicking `Update from Company Report`:

* Show a confirmation modal:

  * “Pull updated information from Company Report and Due Diligence?”
* Provide two options:

  * Insert Suggested Updates
  * Cancel
* Do not overwrite analyst-edited content automatically.
* Insert updates as highlighted suggestions or comments for analyst review.

SAVE AND DOWNLOAD

Save Changes:

* Saves the full memo document.
* Updates the `Last updated` timestamp.
* Shows a small confirmation toast: `Investment Memo saved.`

Download:

* Downloads or exports the memo as PDF or DOCX.
* Export only the clean memo content.
* Do not include internal editing toolbar or unresolved internal comments.

COMMENTS

Add a small Comment icon beside the memo title or in the editor footer.

When clicked:

* Open a lightweight comment panel.
* Allow:

  * Comment text
  * @Mention teammate
  * Resolve comment

Do not create comments for every section by default.

MISSING DATA RULE

If information is not available:

* Display `[To Fill]` in draft template mode.
* Display `Missing Data` if a previously reviewed field remains unavailable.
* Never create assumed numbers or unsupported statements.

VISUAL STYLE

Match the reference layout:

* One large clean white editor card
* Toolbar at the top
* Document content directly below
* Spacious but not excessive paragraph spacing
* Clear headings
* Download and Save Changes in the top-right area
* Minimal distractions
* No separate memo dashboard
* No page-level horizontal scrolling

BACKEND-READY REQUIREMENTS

Design the memo as one stored rich text document per company.

The backend should later support:

* Memo content
* Memo status
* Last updated date
* Prepared by
* Reviewer
* Version history
* Source updates from Company Report and DD
* Comments
* AI draft status
* Export history

Do not show technical backend field names in the visible UI.

FINAL RESULT

Investment Memo

Last updated: [Date and Time]     Status: Draft
[Generate Draft] [Update from Company Report] [Download] [Save Changes] [...]

[Rich Text Toolbar]

[One continuous editable memo document containing all headings and content]

Final goal:
Create a simple single-page Investment Memo editor similar to the reference. Analysts should be able to generate a draft, write and format content directly, update it from existing report data, save revisions and download the final memo without navigating through separate memo types or multiple section pages.
