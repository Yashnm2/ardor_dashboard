Simplify the existing IC Review page for 6igma Investment OS.

The current IC Review page is too similar to the Company Report and Investment Memo because it repeats detailed sections such as Company Overview, Problem, Solution, Market, Business Model, GTM, Team, Financials, Deal Terms, DD Findings, Risks and Scorecard.

Redesign IC Review as a concise decision and voting workspace for assigned investment committee reviewers.

Core principle:

* Company Report / Investment Memo is the source of truth for full analysis.
* IC Review is only for assigned reviewers to review key decision information, vote, comment, request clarification, and record the final IC decision.
* Do not duplicate the full company report inside IC Review.

PAGE STRUCTURE

1. IC Review Dashboard Header

Keep the page title:
IC Review
Subtitle:
Review assigned deals, submit votes and record investment decisions.

Use only four compact KPI cards:

* Awaiting My Vote
* Voting In Progress
* Approved
* More Information Required

Remove unnecessary KPI cards such as Memos in Progress, Pending Partner Review, and IC Meetings Scheduled unless they directly support voting workflow.

2. IC Deal Queue

Create a compact deal table showing deals requiring IC action.

Columns:

* Company
* Current Stage
* Recommendation
* Proposed Investment
* Valuation / SAFE Cap
* Assigned Reviewers
* Votes Submitted, e.g. 2 / 3
* Decision Deadline
* IC Status
* Open Review button

IC Status options:

* Awaiting Vote
* Voting In Progress
* Approved
* Rejected
* More Information Required
* Deferred

3. Selected Deal Review Panel

When a company is selected, open a concise IC Decision Room below or beside the deal queue.

Do not show a long IC memo navigation sidebar.
Remove the detailed menu listing Executive Summary, Company Overview, Problem, Solution, Market Opportunity, GTM, Team, Financials, Deal Terms, DD Findings, Risks and similar sections.

Instead, show one compact Decision Snapshot card containing:

* Company name
* Current recommendation
* Proposed investment amount
* Investment instrument
* Valuation / SAFE cap
* Current stage
* Overall score
* Investment thesis: maximum 2–3 lines
* Key strengths: maximum 3 bullets
* Key risks: maximum 3 bullets
* Outstanding conditions or open DD items: maximum 3 bullets

Add buttons:

* View Full Company Report
* View Investment Memo
* View Supporting Documents

These buttons should open the detailed information elsewhere rather than duplicating it in IC Review.

4. Formal Voting Panel

Make the voting panel the main focus of the IC Review page.

Show:

* Assigned reviewers
* Voting deadline
* Voting progress, e.g. 2 of 3 submitted
* Quorum requirement if applicable

For each assigned reviewer, show:

* Reviewer name
* Role
* Vote status: Pending / Submitted
* Vote choice
* Comment
* Submitted timestamp

Vote options:

* Approve
* Reject
* More Information Required
* Abstain

Use color-coded buttons:

* Approve = green
* Reject = red
* More Information Required = yellow
* Abstain = grey

Add a clear action for the logged-in assigned reviewer:

* Select vote
* Add mandatory comment / rationale
* Submit Vote button

Only assigned reviewers should see enabled voting controls.
Non-assigned users can view the voting status but cannot vote.

5. IC Comments and Discussion

Add a compact discussion panel for assigned reviewers.

Include:

* Comment thread
* Reviewer name and timestamp
* @mention functionality
* Add Comment input
* Attach or link supporting document
* Mark comment as “Question”, “Concern”, “Condition” or “Support”

Allow reviewers to create a task from a comment when more information is required.

6. Decision Summary Panel

Add a final decision summary card.

Show:

* Vote breakdown
* Final IC decision
* Decision date
* Decision owner / chair
* Approved investment amount, if approved
* Conditions before investment, if any
* Follow-up actions
* Decision log / audit trail

Final Decision options:

* Approved
* Rejected
* Deferred
* More DD Required

Only an authorized Partner / IC Chair can confirm the final decision after votes are submitted.

7. Relationship with Company Report

Do not duplicate detailed analysis from the Company Report.

The following items should remain in Company Report / Investment Memo only:

* Full company overview
* Full market analysis
* Full product and technology review
* Full GTM analysis
* Full financial details
* Full DD tracker
* Detailed scorecard
* Documents and meeting notes

IC Review should only display a concise decision snapshot and links to those sections.

8. Relationship with Preliminary Votes in Company Summary

The Votes card in Company Summary represents preliminary team sentiment during screening and analysis.

The Voting Panel in IC Review represents formal IC votes by assigned decision-makers.

Clearly distinguish these two:

* Company Summary Votes = informal / preliminary sentiment
* IC Review Votes = formal decision record

9. Responsive Layout

Use a compact layout that does not require horizontal scrolling.

Desktop layout:

* Top: four KPI cards
* Below: IC Deal Queue table
* Below or right-side split:

  * Left: Decision Snapshot
  * Right: Formal Voting Panel
* Bottom:

  * IC Comments and Discussion
  * Decision Summary

At smaller widths:

* Stack Decision Snapshot, Voting Panel, Comments and Decision Summary vertically.
* Do not show horizontal overflow.

10. Visual Style

Keep the existing 6igma visual style:

* Light grey background
* White cards
* Purple active accents #7030A0
* Deep green #005128
* Green approval badges
* Red rejection badges
* Yellow more-information badges
* Compact, clean and professional investment committee workflow

Final design goal:
Transform IC Review from a duplicated memo-writing page into a concise formal voting and decision workspace for assigned IC reviewers.
