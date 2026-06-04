Design the “Q&A” tab inside the existing Due Diligence workspace for 6igma Investment OS.

Do not redesign the overall DD page. Keep the current structure:

* Active DD companies at the top
* Selected company DD workspace
* Internal tabs: Requests & Documents | Q&A | Timeline
* Current clean white-card UI, purple active states, compact VC dashboard style

Design only the Q&A tab in detail now.

Main goal:
Create a practical DD question tracker where the investment team can send structured questions to founders, track responses, add follow-up questions, flag issues, create tasks and add additional questions under each DD section when needed.

1. Q&A Tab Header

At the top of the Q&A tab, show:

Title:
Q&A

Helper text:
“Track due diligence questions, founder responses, follow-up items and material findings.”

Compact summary cards:

* Total Questions: 28
* Answered
* Awaiting Response
* Follow-up Required
* Issues Found
* Resolved

Actions:

* * Add Question
* Send Questions
* Send Follow-up
* Export Q&A

2. Q&A Layout

Use expandable accordion sections grouped by DD category.

Main categories:

* A. Legal
* B. Financials
* C. Commercials
* D. Founder and Team Assessment
* E. Fundraising

Within C. Commercials, include these sub-sections:

* Business Strategy & Business Model
* Product Development
* Customer Acquisition & Pipeline
* Traction & Unit Economics
* Competitive Advantages / Moats

Each category or sub-section header should show:

* Section name
* Number of questions
* Answered count
* Awaiting response count
* Follow-up required count
* Issue count
* Expand / collapse icon
* Small button on the right: “+ Additional Question”

Example:
B. Financials — 5 Questions | 2 Answered | 2 Awaiting Response | 1 Follow-up Required        + Additional Question

The “+ Additional Question” button should be small, subtle and easy to access. It should allow analysts to add a new question directly under the relevant category or sub-section.

3. Q&A Question Row Design

Each question row should show:

* Question number
* Question text
* Status badge
* Founder response preview or “No response received”
* Owner
* Latest response / update date
* Red flag indicator if relevant
* Eye icon to view detail
* Three-dot action menu

Question statuses:

* Draft
* Sent
* Awaiting Response
* Answer Received
* Under Review
* Follow-up Required
* Issue Found
* Resolved

Use badge colors:

* Draft = grey
* Sent = purple
* Awaiting Response = yellow
* Answer Received = blue or green
* Under Review = light purple
* Follow-up Required = orange
* Issue Found = red
* Resolved = green

Keep rows compact. Do not show the full founder response directly in every row. Show only a short preview, then allow detailed viewing in a drawer.

4. Question Detail Drawer

When clicking the eye icon or View Details action, open a right-side drawer for the selected question.

Drawer header:

* Question number
* Category / sub-section
* Current status badge
* Red flag badge if applicable
* Close icon

Drawer tabs:

* Details
* Notes & Follow-ups
* Activity Log

Details tab should show:

* Full question
* Category
* Requested date
* Sent date
* Owner
* Founder response
* Response date
* Linked supporting document or external file link
* Review status
* Red flag level
* Included in Investment Memo: Yes / No

Actions:

* Edit Question
* Add Follow-up Question
* Add Note
* Add Comment
* Create Task
* Flag Issue
* Mark Resolved
* Add to Investment Memo

5. Add Additional Question Interaction

Each category and sub-section should have a small “+ Additional Question” button.

When clicked:

* Open a compact modal or inline question form.
* Automatically pre-fill the category or sub-section where the button was clicked.

Form fields:

* Category, pre-filled
* Sub-section, pre-filled where relevant
* Question text
* Reason for adding question, optional
* Owner
* Priority: Low / Medium / High
* Send immediately toggle
* Link to existing document, optional
* Create task toggle

Buttons:

* Cancel
* Save Question

After saving:

* Add the new question at the bottom of that category or sub-section.
* Give it the next sequential number after question 28.
* Show a badge: Additional Question
* If Send immediately is enabled, set status to Sent.
* Otherwise set status to Draft.
* Record the action in Activity Log.

6. Add Follow-up Question Interaction

For every existing question, allow analyst to add a follow-up question.

When clicking Add Follow-up Question:

* Open a small form linked to the original question.

Fields:

* Original question, read-only
* Founder response excerpt, if available
* Follow-up question
* Reason for follow-up
* Owner
* Due date
* Create task toggle

After saving:

* Display the follow-up as a nested item under the original question.
* Show status: Follow-up Required or Sent.
* Add a linked follow-up count to the original question row.
* Create a task if selected.

7. Quick Actions for Response / Finding Blocks

When a founder response, note or issue preview is displayed below a question row, add small contextual icons at the bottom-right:

* Add Note
* Add Comment
* Add Next Action

Add Next Action options:

* Add Follow-up Question
* Request Supporting Document
* Create Task
* Flag Issue
* Add to Investment Memo
* Assign Review
* Set Reminder

Keep these micro actions visually consistent with the Requests & Documents tab.

8. Full Question List to Display

A. Legal — 1 Question

1. Outline your upcoming compliance requirements, including licences and legal entity establishment: timeline for obtaining them and estimated costs.

Add small button in the section header:

* Additional Question

B. Financials — 5 Questions

2. Provide a breakdown of last 12-month monthly revenue by customers.

3. Provide a breakdown of last 12-month monthly revenue by product lines.

4. Provide a breakdown of last 12-month monthly revenue by type of contracts, including POCs, annual contracts and long-term contracts.

5. Provide a breakdown of last 12-month monthly revenue by current customer acquisition channels, including direct sales, partnerships and referrals.

6. Provide the next 3 years’ financial statement projections, including:
   (i) breakdown of expected revenue by customers; and
   (ii) breakdown of expected revenue by product lines.

Add small button in the section header:

* Additional Question

C. Commercials

Sub-section: Business Strategy & Business Model — 4 Questions

7. Define the company’s value propositions and market positioning over the next 3 and 5 years. What macro and micro conditions could support or challenge these assumptions?

8. Outline key strategic enablers and actions to mitigate disadvantages and downside risks, including relevant timelines and milestones.

9. Provide a detailed diagram of your product and service ecosystem, including key stakeholders such as partners, providers and customers, and clearly illustrate:
   (i) relationships and roles;
   (ii) flow of interactions between them; and
   (iii) flow of revenue.

10. Provide the pricing model for each product category.

Add small button in this sub-section header:

* Additional Question

Sub-section: Product Development — 3 Questions

11. Please share your product roadmap from inception through the next 1, 3 and 5 years, outlining key features and use cases. Distinguish between core products driving competitive advantage and value-added offerings.

12. Provide expected revenue generated by each product or service, and the rationale for those expectations.

13. Provide the technical architecture, including system, infrastructure, security and data architecture.

Add small button in this sub-section header:

* Additional Question

Sub-section: Customer Acquisition & Pipeline — 5 Questions

14. Provide the 3-year expansion plan by region, country and industry.

15. Provide your go-to-market plan, including customer acquisition by channels such as direct sales, partnerships and referrals, and expected revenue generated by each channel.

16. Provide a list of existing customers generating 80% of revenues, including brief profile, country, scope of services, type of contracts and contract length.

17. Describe the retention rate among key customers and the company’s plan to improve retention.

18. Provide a list of pipeline or potential customers and current status, such as in talk, in discussion, demo or POC.

Add small button in this sub-section header:

* Additional Question

Sub-section: Traction & Unit Economics — 2 Questions

19. Provide customer or user traction and key metrics.

20. Provide unit economics.

Add small button in this sub-section header:

* Additional Question

Sub-section: Competitive Advantages / Moats — 2 Questions

21. Provide a list of direct competitors, including their pros and cons compared to your company.

22. Provide your key defensibility moats and rationale, including technology, data, IP and other relevant advantages.

Add small button in this sub-section header:

* Additional Question

D. Founder and Team Assessment — 2 Questions

23. Explain decision-making dynamics among the founders.

24. Provide the employment plan for the next 12 months, including FTEs and positions.

Add small button in the section header:

* Additional Question

E. Fundraising — 4 Questions

25. Provide details of previous rounds, including amount raised, investors and runway.

26. Provide the current status of this round, including soft commitments, hard commitments and investors.

27. Provide the detailed use of funds plan and expected runway for this round.

28. Provide the valuation methodology and rationale.

Add small button in the section header:

* Additional Question

9. Action Menu for Each Question

Three-dot menu should open on click and remain visible until the user selects an action or clicks outside.

Menu options:

* View Details
* Edit Question
* Add Follow-up Question
* Add Note
* Add Comment
* Request Supporting Document
* Create Task
* Flag Issue
* Add to Investment Memo
* Mark Resolved

Do not use hover-only behavior.

10. Flag Issue Interaction

When a question or founder response raises a material concern, allow the analyst to flag an issue.

Issue form fields:

* Issue title
* Issue summary
* Risk category
* Severity: Low / Medium / High / IC Blocker
* Impact
* Founder clarification required
* Recommended next action
* Owner
* Include in Investment Memo toggle
* Create linked task toggle

After saving:

* Show Issue Found badge on the question row.
* Show severity badge.
* Display a highlighted issue note below the row.
* Add the issue to Investment Memo if selected.

11. Mark Resolved Interaction

When clicking Mark Resolved:

* Open a confirmation form.
* Require a resolution note if the item previously had a follow-up or issue.

After saving:

* Change status to Resolved.
* Preserve prior notes, responses and issue history.
* Update any linked Investment Memo finding if relevant.

12. Connection to Other Workspace Areas

* Questions and founder responses should remain inside the Q&A tab.
* Material findings should flow into Investment Memo.
* Follow-up tasks should appear in Team Tasks.
* Requests for supporting documents should link back to Requests & Documents.
* Major Q&A milestones should appear in Timeline, such as:

  * Initial DD questions sent
  * Founder responses received
  * Follow-up questions sent
  * Responses resolved
  * Material issue identified

13. Responsive Design

Do not use horizontal scrolling.

Desktop:

* Use accordion sections with compact Q&A rows.
* Use right-side drawer for full answer/review detail.

Smaller screens:

* Show each question as an expandable card.
* Keep visible:

  * Question number
  * Question summary
  * Status
  * Owner
  * Red flag
* Move founder response details and actions into the drawer.

Final goal:
Create a structured and actionable Q&A tracker for the DD workflow, containing the full 28-question checklist while allowing analysts to add additional questions under any section or sub-section, follow up on founder responses, create tasks, flag issues and send material findings into the Investment Memo.
