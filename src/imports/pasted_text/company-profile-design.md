Design a Company Profile / Investment Report page for an internal VC platform called “6igma Investment OS”.

This page should look like a premium private-market intelligence report, similar to Kruncher’s company report structure. It should not look like a generic CRM record.

The page is used by a VC investment team to review a startup from first screening through due diligence, IC review, and post-decision follow-up.

Main design goal:
A VC investor should be able to open this page and quickly understand what the company does, why it matters, how strong the opportunity is, what the key risks are, what evidence supports the analysis, and what the next actions are.

Brand colors:

* Deep green: #005128
* Purple: #7030A0
* Background: #F8F9FB or clean light grey
* White cards with subtle borders and soft shadows
* Use purple for active navigation, actions, insights, and interactive states
* Use green for positive / on-track signals
* Use yellow for watch / pending
* Use red for risk / blocked
* Use grey for neutral / archived information

Overall style:

* Premium VC / private market intelligence dashboard
* Clean, structured, compact, and easy to scan
* Desktop-first layout, 1440px width
* Strong visual hierarchy
* Card-based report design
* Source-backed insights
* Editable insight blocks
* Commenting workflow
* Dense but readable information layout
* Professional typography
* Rounded cards and subtle shadows

PAGE STRUCTURE

Create a company profile page with:

1. Top Company Header
2. Fixed left-side vertical report navigation
3. Main report content area on the right
4. Modular white content cards
5. Bottom-right Edit and Comment buttons on every content card

Do not use horizontal tabs.

Remove all horizontal tab bars from the company profile page. Replace them with a fixed left-side vertical navigation menu, similar to a report table of contents.

LEFT-SIDE NAVIGATION

Use this fixed left-side vertical navigation menu:

1. Company Summary
2. Management Team
3. Product / Tech Solution
4. Market
5. Business Model
6. Traction & Milestones
7. Go To Market
8. Competitive Landscape
9. Investment Needs and Funding
10. Co-Investments / Exit Opportunities
11. News
12. Documents & Meetings
13. Investment Memo
14. Recommendation & Next Steps

Navigation design:

* Fixed / sticky while scrolling
* Compact and clean
* Active section highlighted with a soft purple pill background
* Use #7030A0 for active accent
* Use dark text for inactive items
* Add subtle hover states
* Make the navigation feel like a report table of contents, not a CRM sidebar
* Keep the sidebar narrow but readable

TOP COMPANY HEADER

At the top of the page, create a company header card.

Include:

* Company logo placeholder
* Company name
* Website link
* One-line company description
* Sector tags
* Geography tags
* Business model tag
* Current stage badge
* Overall recommendation badge
* Deal owner
* Last updated date
* Overall score
* Priority level

Example header fields:

* Company name
* Website
* Sector
* HQ
* Market served
* Stage
* Funding status
* Recommendation: Proceed / Watch / Pass / Invested
* Owner
* Last updated

Add quick actions in the header:

* Add Note
* Upload Document
* Create Task
* Move Stage
* Generate Memo
* Export Report

MAIN CONTENT DESIGN

Each report section should be made of modular white cards.

Each card should include:

* Card title
* Optional small label/tag, such as:

  * Data Summary
  * Company’s Data
  * 6igma Assessment
  * Investment Team View
  * Source-backed Insight
* Main content area with paragraph, bullets, structured rows, mini-columns, or visual preview
* Bottom-left source / metadata row
* Bottom-right Edit and Comment buttons

Bottom-left metadata row should show:

* Source label
* Date
* Source reference / citation chip
* Optional external link icon

Bottom-right buttons:

* Edit button with pencil icon
* Comment button with chat icon

Edit interaction:
When Edit is clicked, open inline edit mode inside the same card:

* Write / Preview tabs
* Markdown-supported text area
* Cancel button
* Save button

Comment interaction:
When Comment is clicked, expand inline comment area inside the same card:

* Comment input box with placeholder “Type your comment here”
* Cancel button
* Save button

SECTION DETAILS

1. Company Summary

Design this as the first report section.

Include cards for:

* TLDR Company Snapshot
* What the Company Does
* Customer Pain Point
* Product Solution
* Target Customers
* Why Now
* Why 6igma May Be Interested
* Key Concerns
* Current Recommendation Snapshot
* Company Lifecycle Timeline

Company Lifecycle Timeline should show:
Sourced → Intro Call → Pre-Memo → Group Call → DD Started → DD Completed → IC Review → IC Decision → Invested → Portfolio Updates

2. Management Team

Include:

* Founder profiles
* Roles
* LinkedIn link
* Founder background
* Founder-market fit
* Team size
* Key hires
* Hiring gaps
* Relevant operating experience
* Team risk

Founder card should include:

* Photo placeholder
* Name
* Role
* Short background
* LinkedIn icon
* Key strengths
* Concerns if any

3. Product / Tech Solution

Create a structured product intelligence section.

Include cards for:

* Problem
* Promise
* Primary Users
* How It Works
* Evidence
* Why It Wins
* Adoption Risks
* Scalability
* Product Readiness
* Product Roadmap
* Tech Overview
* Science / Tech
* Patents / Trademarks
* Regulatory Events if relevant

Use a mix of paragraph cards, bullet cards, and structured assessment cards.

4. Market

Include:

* Market served
* Target customer segment
* Market size
* Growth drivers
* Country / regional focus
* Market pain points
* Why now
* Regulatory context
* Market attractiveness
* Key market risks

5. Business Model

Include:

* Revenue model
* Pricing model
* ACV / ARPU
* Gross margin
* Sales cycle
* Contract length
* Expansion potential
* Retention logic
* Scalability of business model
* Monetization risks

6. Traction & Milestones

Merge all metrics, growth indicators, and milestones into this one section.

Include:

* Revenue
* MRR / ARR
* GMV if relevant
* User growth
* Customer growth
* Paying customers
* Retention
* Churn
* CAC / LTV
* Gross margin
* Burn rate
* Runway
* Cash balance
* Sales pipeline
* Web traffic growth
* Usage and adoption
* POC conversion if relevant
* Commercial milestones
* Product milestones
* Fundraising milestones
* Past milestones achieved
* Current milestones in progress
* Upcoming milestones
* Key execution targets

Do not create separate sections for Metrics, Growth Indicators, Traction, or Milestones. Keep all of these under Traction & Milestones.

7. Go To Market

Include:

* Customer acquisition channels
* Sales motion
* Founder-led vs team-led sales
* Partnership strategy
* ICP
* Expansion plan
* Sales cycle
* Repeatability
* GTM bottlenecks
* Distribution advantage
* GTM risks

8. Competitive Landscape

Include:

* Key competitors
* Direct competitors
* Indirect competitors
* Differentiation
* Positioning
* Switching costs
* Moat
* Why the company can win
* Competitive risks

Use a compact comparison table where useful.

9. Investment Needs and Funding

This section should include all fundraising and deal terms information.

Include:

* Current round
* Amount raising
* Amount committed
* Remaining allocation
* Valuation
* SAFE cap / discount
* Investment instrument
* Lead investor
* Existing investors
* Target close date
* Use of funds
* 6igma proposed allocation
* Ownership expectation
* Key terms
* Funding risk

Deal Terms should be inside this section, not as a separate main tab.

10. Co-Investments / Exit Opportunities

Include:

* Potential co-investors
* Strategic investors
* Follow-on investors
* Potential acquirers
* Exit pathways
* Comparable exits
* Founder exit ambition
* Strategic value to acquirers
* Exit risk

11. News

Include:

* Recent company news
* Funding news
* Product launches
* Partnership announcements
* Media mentions
* Market news relevant to the company
* Important company updates

Use a clean news card or timeline layout.

12. Documents & Meetings

Add a combined section called “Documents & Meetings”.

This section should act as the source and evidence hub for the company profile. It should not feel like a generic file storage page. It should help the investment team quickly review all supporting documents, meeting notes, call transcripts, founder follow-ups, and source materials used to build the investment view.

Documents & Meetings should include:

A. Documents Library

Show all documents related to the company:

* Pitch deck
* Financial statements
* Bank statements
* Cap table
* Corporate documents
* Customer contracts
* Employment agreements
* IP assignments
* Product documents
* Compliance documents
* Legal documents
* Tax documents
* Investor updates
* Other supporting files

Each document row should show:

* Document name
* Category
* Upload date
* Uploaded by
* Review status
* Related report section
* Related DD item
* Risk flag
* Notes
* Open / Preview button

Document review status:

* Missing
* Uploaded
* Pending Review
* Reviewed
* Issue Found
* Cleared

B. Meetings & Notes

Show all meeting records related to the company:

* Intro call
* Group call
* Founder follow-up
* DD call
* Product demo
* Customer reference call
* Partner review
* IC discussion
* Portfolio update call

Each meeting note should show:

* Meeting title
* Date
* Participants
* Meeting type
* Owner
* Summary
* Key takeaways
* Founder claims
* Open questions
* Follow-up items
* Linked tasks
* Linked documents

C. Source Mapping

Add a small source mapping panel showing which documents or meetings support each company profile section:

* Company Summary
* Product / Tech Solution
* Market
* Business Model
* Traction & Milestones
* Go To Market
* Investment Needs and Funding
* Investment Memo

This helps the team trace every insight back to its source.

D. Upload / Add Actions

Add action buttons:

* Upload Document
* Add Meeting Note
* Add Transcript
* Link Source to Section
* Create Task from Note

Design requirements for Documents & Meetings:

* Keep the section card-based and compact
* Use a clean table for documents
* Use timeline or card layout for meetings
* Use tags and badges for document category, meeting type, review status, and risk flag
* Add filters by document type, meeting type, review status, owner, and date
* Use search across documents and meeting notes

Do not keep Documents and Meetings as separate horizontal tabs. Combine them into one main left-navigation section called “Documents & Meetings”.

13. Investment Memo

This section should be the core investment analysis section.

Include:

* TLDR Investment View
* Investment Thesis
* Why Now
* Why 6igma
* Market Opportunity
* Product Strength
* Founder-Market Fit
* Traction Quality
* Business Model Quality
* Technology / Defensibility
* Due Diligence Findings
* Key Risks & Mitigations
* Open DD Questions
* Missing Documents
* Deal Terms Summary
* Investment Scorecard
* IC Discussion Notes
* IC Decision Record
* Final Investment View

Due Diligence, Risks, Scorecard, and IC Review should be inside Investment Memo, not separate main tabs.

Risk table should include:

* Risk category
* Specific issue
* Evidence
* Impact: High / Medium / Low
* Mitigation
* Owner
* Status

Scorecard should include:

* Product & Disruptiveness
* Market Opportunity
* Founder-Market Fit
* Traction & Validation
* Business Model
* GTM Scalability
* Technology Defensibility
* Financial Quality
* Strategic Fit with 6igma
* Overall Conviction

14. Recommendation & Next Steps

Create this as a separate final section. Do not bury it inside Investment Memo.

This section should act as a decision and execution control panel for each company.

Include:

A. Current Recommendation

Show the current investment recommendation:

* Proceed
* Watch
* Pass
* Continue DD
* Move to IC
* Invested
* Follow-on Review

Use clear color-coded recommendation badges.

B. Investment Team View

Show:

* Current team view
* Key reasons supporting the recommendation
* Key concerns
* Confidence level: High / Medium / Low

C. Decision Rationale

Show:

* Why we should proceed / watch / pass
* What has been validated
* What remains unvalidated
* What would change the recommendation

D. Open Questions

Create a structured table:

* Question
* Owner
* Priority
* Source
* Status
* Deadline

E. Task Creation Panel

Add a clear “Create Task” module inside this section.

The user should be able to create tasks directly from this section.

Task creation fields:

* Task title
* Related company
* Related section / source, e.g. DD, IC, Founder Follow-up, Financials, Legal, Market, Product, Portfolio
* Task type
* Owner
* Priority
* Due date
* Status
* Notes
* Linked document
* Linked open question
* Linked recommendation
* Reminder toggle

Task types:

* Founder follow-up
* Request document
* Review financials
* Review legal document
* Prepare IC memo
* Schedule meeting
* Partner review
* Update recommendation
* Add market research
* Validate customer reference
* Portfolio support
* Follow-on review

Task statuses:

* Not Started
* In Progress
* Waiting on Founder
* Waiting on Partner
* Blocked
* Completed

F. Next Steps Task Tracker

Below the task creation panel, show a task table/list with:

* Action item
* Related company
* Owner
* Due date
* Priority
* Status
* Notes
* Linked source
* Last updated

Make overdue tasks clearly visible with red badges.
Make high-priority tasks visually prominent.

Allow filtering by:

* My tasks
* Overdue
* Due this week
* Priority
* Owner
* Status
* Task type

G. Required Before Next Stage

Create a checklist showing what must be completed before moving forward:

* Founder follow-up completed
* Missing documents received
* Financials reviewed
* DD issues cleared
* IC memo prepared
* Partner review completed
* Terms confirmed
* Final recommendation updated

Each checklist item can be converted into a task.

H. Final Decision Log

Show historical decision updates:

* Date
* Decision
* Decision maker
* Notes
* Status change

UX requirement:

* Add a clear “+ Create Task” button at the top-right of the section
* Allow users to create tasks from open questions and checklist items
* Each task should be linked back to the company profile
* Tasks created here should also appear in the main Team Tasks page
* Keep the layout compact, clean, and decision-oriented

CONSOLIDATION RULES

Do not create separate main tabs for:

* Deal Terms
* Due Diligence
* Risks
* Scorecard
* Meetings
* Documents
* IC Review
* Next Steps

Instead:

* Deal Terms goes inside Investment Needs and Funding
* Documents and Meetings go inside Documents & Meetings
* Due Diligence, Risks, Scorecard, and IC Review go inside Investment Memo
* Recommendation and Next Steps stay as a separate final navigation section
* Tasks should be created inside Recommendation & Next Steps and synced to Team Tasks

INTERACTION REQUIREMENTS

Every content card should include:

* Edit button at bottom-right
* Comment button at bottom-right

Edit opens inline edit mode:

* Write / Preview tabs
* Markdown-supported text area
* Cancel
* Save

Comment opens inline comment box:

* “Type your comment here”
* Cancel
* Save

Add clickable-style UI elements:

* Website link
* Add note
* Upload document
* Add meeting note
* Create task
* Move stage
* Generate memo
* Export report
* Open document
* Preview document
* Link source to section

REUSABLE COMPONENTS

Create reusable components:

* Company header card
* Fixed left-side navigation
* Report section card
* Insight card
* Source metadata row
* Citation chip
* Status badge
* Risk badge
* Recommendation badge
* Tag badge
* Edit button
* Comment button
* Inline edit state
* Inline comment state
* Founder card
* Metric card
* Timeline
* Checklist row
* Task creation panel
* Task tracker table
* Document table
* Meeting note card
* Source mapping panel
* Decision log card

FINAL DESIGN GOAL

Make the company profile feel like a Kruncher-style private-market intelligence report for VC investors.

It should be:

* Structured
* Research-driven
* Source-backed
* Editable
* Commentable
* Easy to scan
* Useful for VC investment review
* Connected to action and task management

The final UI should help the investment team move from scattered information to structured conviction and faster investment decisions.
