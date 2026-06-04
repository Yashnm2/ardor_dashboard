Refine the existing “Market” section in the Company Report for 6igma Investment OS.

Do not redesign the full Market page. Keep the existing visual style:

* White cards with subtle borders and rounded corners
* Light grey page background
* Purple section accent
* Compact clean typography
* Source metadata at the bottom-left
* Edit and Comment icon buttons at the bottom-right of each card

Main UX requirement:
For narrative market information, use a simple report-style paragraph card similar to the current “Industry Trends” example. The final read-only view should look polished and concise, not like a form or data table.

Use this rule:

* Market Segment = short narrative paragraph card
* Industry = short narrative paragraph card with optional compact tags
* TAM, SAM & SOM = structured panels because market-size figures require comparison
* Industry Value Chain = compact narrative / flow card
* Industry Trends = short narrative paragraph card exactly in the simple style shown

1. INDUSTRY TRENDS — READ-ONLY DISPLAY STYLE

Keep the Industry Trends card very simple.

Card title:
Industry Trends

Display one concise paragraph in the body:

“Key trends include growing consumer demand for premium sleep solutions, increased focus on sleep quality and health, direct-to-consumer business models, use of sustainable and advanced materials, and digital-first marketing strategies. The pitch deck highlights the prevalence of sleep disorders, consumer dissatisfaction with traditional mattresses, and the importance of convenience, risk-free trials and competitive pricing.”

Below the paragraph, show one compact source metadata row:

* Source status badge: Outdated or Current, where relevant
* Source: Company Data
* Date: 03 Dec 2025
* Source reference link

Bottom-right icons:

* Edit
* Comment

Do not show:

* Table format
* Separate evidence status columns
* Large buttons
* Multiple trend panels
* Create Task or Add Finding buttons inside this card

2. INDUSTRY TRENDS — MISSING DATA STATE

If no industry trend information has been entered, display:

Industry Trends

Missing Data

“No information has been added for this section.”

Show:

* Add Information button
* Comment icon

Do not generate example trends automatically when the section is blank.

3. INDUSTRY TRENDS — EDIT STATE

When the user clicks Edit on the Industry Trends card:

* Keep the card in the same position.
* Replace the paragraph display with a large text editor box.
* Use two small tabs above the editor:

  * Write
  * Preview
* Default selected tab: Write

Editor header:
Industry Trends

Helper text:
“Enter a short paragraph summarising relevant industry trends and their relevance to the company.”

Large text box:

* Allow paragraph input
* Allow bullet points if needed
* Minimum height: 160px
* Pre-fill with the current Industry Trends paragraph if data already exists
* If the card is currently Missing Data, keep the text box blank with placeholder guidance only

Source fields below the editor:

* Source Type dropdown:

  * Company Data
  * 6igma Note
  * External Source
* Source Date
* Source Reference / Link, optional
* Source Status:

  * Current
  * Outdated
  * To Validate

Bottom-right actions in edit mode:

* Cancel
* Save Changes

4. INDUSTRY TRENDS — PREVIEW STATE

When the user clicks Preview:

* Render the paragraph exactly as it will appear after saving.
* Show the same clean card format:

  * Card title
  * One readable paragraph
  * Source metadata row
  * No edit fields visible

After Save Changes:

* Return to read-only display mode.
* Render the saved paragraph in the simple polished style.
* Restore Edit and Comment icons at the bottom-right.

5. APPLY THE SAME NARRATIVE STYLE TO MARKET SEGMENT

Simplify the current Market Segment card into a paragraph-led information card.

Read-only display:

Card title:
Market Segment

Paragraph:
“Sleepify targets U.S. consumers seeking premium mattresses and sleep products through online direct-to-consumer channels supported by physical retail access. Its initial urban presence includes Los Angeles and New York, with the product proposition focused on reducing uncertainty around purchasing premium mattresses online.”

Optional compact metadata below the paragraph:

* Geography Served: United States
* Sales Channel: Online D2C + Physical Retail
* Customer Demographics: Missing Data

Do not show a long label-value table unless the user expands details.

Edit behavior:

* Use the same Write / Preview editor box.
* Allow the analyst to enter a paragraph or bullet points.
* Save renders the content back into a clean paragraph card.

6. APPLY THE SAME NARRATIVE STYLE TO INDUSTRY

Simplify the current Industry card into a short paragraph card with compact tags.

Read-only display:

Card title:
Industry

Paragraph:
“Sleepify operates in the U.S. home furnishings and sleep products industry, offering premium mattresses through a direct-to-consumer e-commerce model with selective physical retail presence. Revenue is generated through direct product sales.”

Show compact tags only:

* Consumer Goods
* Home Furnishings
* D2C E-commerce
* Premium Sleep Products
* United States

Missing information line:

* Industry Classification Code: Missing Data
* Regulatory / Compliance Requirements: Missing Data

Edit behavior:

* Use the same Write / Preview editor box.
* Allow analysts to input a paragraph and optional tags.
* Save renders it into the clean paragraph format.

7. KEEP TAM, SAM & SOM STRUCTURED

Do not convert TAM, SAM & SOM into only a paragraph.

Keep three comparable panels:

* TAM
* SAM
* SOM

Each panel should show:

* Market size
* Status: Company Reported / Verified / Missing Data
* Short assumption

Add one large text editor only for:
Assumptions & Methodology

Any missing value should display:
Missing Data

8. INDUSTRY VALUE CHAIN DISPLAY

Keep Industry Value Chain simple and visual.

Read-only display:

* Use a short horizontal flow where information is available:
  Suppliers → Manufacturing Partners → Sleepify → Sales / Distribution → Customers
* Beneath the flow, include one concise explanatory paragraph.
* Show Missing Data for any unavailable supporting information, such as supplier names, manufacturing capacity or delivery economics.

Edit behavior:

* Use a large Write / Preview text box.
* Analysts can enter a paragraph or numbered flow.
* Save renders the content into the clean flow presentation.

9. CARD ACTION RULE

For all Market cards in read-only mode, keep only:

* Edit icon
* Comment icon

Place them at the bottom-right of each card.

Do not add large actions directly inside the information cards.

For cards with Missing Data:

* Add Information is allowed as a small button.
* Comment remains visible.

10. REQUIRED PROTOTYPE STATES

Create these prototype states:

1. Industry Trends read-only card in the clean paragraph style shown.
2. Industry Trends Missing Data empty state.
3. Industry Trends Write mode with large text box.
4. Industry Trends Preview mode rendering the paragraph beautifully.
5. Market Segment read-only paragraph card.
6. Industry read-only paragraph card with compact tags.
7. TAM, SAM & SOM structured display with Missing Data values.
8. Industry Value Chain compact flow card.
9. Comment composer opened from the bottom-right Comment icon.

Final goal:
Keep the Market section beautiful and easy to read in report view. Narrative information should be presented as concise paragraphs similar to the Industry Trends card example. Editing should happen through a simple Write / Preview text box, allowing analysts to paste or type content naturally and save it into a polished read-only card.
