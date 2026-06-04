Update the editing experience for the existing “Market” section inside the Company Report page for 6igma Investment OS.

Do not redesign the default read-only Market page. Keep the current beautiful presentation style:

* White cards with soft borders and rounded corners
* Clean report layout
* Purple accents
* Source metadata at the bottom-left
* Edit and Comment icons at the bottom-right of each card
* Missing Data badges wherever information has not been entered

Main issue:
The current design displays structured information beautifully, but editing field by field is not practical when analysts start from blank information or paste information from a pitch deck, transcript or meeting note.

Main UX requirement:
Separate the presentation view from the input experience.

* Read-only mode should remain clean and formatted like an investment report.
* Edit mode should use a large content editor box where analysts can enter paragraphs, bullet points or simple tables.
* After saving, the entered content should render into a clean, readable card presentation.
* Do not force analysts to complete many small individual fields for narrative market information.

1. USE CONTENT EDITOR FOR NARRATIVE MARKET CARDS

For these cards, replace rigid field-by-field editing with a large rich text / markdown-style content editor:

* Market Segment
* Industry
* Industry Value Chain
* Industry Trends

When the user clicks the Edit icon at the bottom-right of one of these cards:

* Keep the selected card in the same position.
* Switch that card into edit mode.
* Show two small tabs at the top of the editing area:

  * Write
  * Preview
* Default active tab: Write
* Show helper text:
  “Add text, bullet points or simple tables. Preview before saving.”

The Write tab should contain:

* One large multi-line text box
* Simple formatting toolbar or formatting hint:

  * Heading
  * Bullet list
  * Numbered list
  * Bold
  * Link
  * Simple table
* Source selector
* Optional source reference / link field
* Cancel button
* Save Changes button

The Preview tab should:

* Render the entered content exactly as it will appear in the final read-only card.
* Preserve clean spacing, headings, bullet alignment and card style.
* Allow the user to return to Write and continue editing.

2. MARKET SEGMENT CARD — CONTENT EDITOR STATE

Keep the read-only card title:
Market Segment

Keep subtitle:
Customer Focus

Default read-only mode:
Continue showing the current polished Market Segment card.

When Edit is clicked, replace the content inside the card with a large editor box.

Pre-fill the editor with this formatted mock content:

Market Segment

Sleepify serves the premium mattress and sleep products segment in the United States.

Target Customers

* U.S. consumers seeking premium mattresses
* Customers purchasing through online D2C channels with access to physical retail presence
* Initial urban presence mentioned: Los Angeles and New York

Customer Need
Consumers may face uncertainty when purchasing high-ticket mattresses online, particularly around comfort, quality and product fit.

Sales Channel

* Online direct-to-consumer sales
* Physical retail presence

Missing Information

* Customer income and demographic profile
* Detailed customer segmentation
* Purchase frequency or replacement cycle

Source:
Company Data

Editor layout:

* Card header remains visible: Market Segment
* Write / Preview tabs under the header
* Large content text area, minimum height 260px
* Bottom editor footer:

  * Source Type dropdown: Company Data / 6igma Note / External Source
  * Source Reference field, optional
  * Cancel
  * Save Changes

After Save:

* Return to the clean read-only card.
* Render headings and bullet points clearly.
* Missing information should display as small grey “Missing Data” badges or a compact Missing Information list.
* Keep Edit and Comment icons at the bottom-right.

3. INDUSTRY CARD — CONTENT EDITOR STATE

Keep the read-only card title:
Industry

Keep subtitle:
Classification

When Edit is clicked, open the same Write / Preview content editor inside the card.

Pre-fill the editor with this formatted mock content:

Industry Classification

Primary Industry
Home Furnishings / Sleep Products

Business Category
Consumer Goods

Business Model Context
Sleepify operates through a direct-to-consumer e-commerce model with selective physical retail presence.

Product Category
Premium Mattresses

Revenue Model
Direct Product Sales

Geographic Focus
United States

Industry Tags

* Consumer Goods
* Home Furnishings
* D2C E-commerce
* Premium Sleep Products
* United States

Missing Information

* Formal industry classification code
* Regulatory or product compliance requirements

Source:
Company Data

After Save:

* Render the content as a clean card with short sections and tags.
* Do not require analysts to separately complete every classification field.
* If some sections remain missing, show Missing Data clearly.
* Keep Edit and Comment icons at the bottom-right.

4. INDUSTRY VALUE CHAIN CARD — CONTENT EDITOR STATE

Keep the read-only card title:
Industry Value Chain

When Edit is clicked:

* Show the same Write / Preview editor.
* Allow analysts to type a narrative explanation or use a numbered flow.

Pre-fill editor content:

Industry Value Chain

1. Materials and Component Suppliers
   Foam, cooling gel, spring systems and fabrics are used in product construction.

* Named suppliers: Missing Data

2. Manufacturing Partners
   Manufacturing partnerships in North Carolina and China are mentioned.

* Production capacity: Missing Data
* Contractual terms: Missing Data

3. Sleepify Brand and Product Management
   Sleepify manages product positioning, product catalogue, online storefront, trial policy and warranty programme.

4. Sales and Distribution
   Products are distributed through online D2C channels and physical retail presence.

* Delivery partner detail: Missing Data
* Return operations detail: Missing Data

5. End Customers
   U.S. consumers purchasing premium mattresses and sleep products.

* Customer retention data: Missing Data

Revenue Flow
Customer Payment → Sleepify Direct Product Revenue → Manufacturing and Fulfilment Costs

Missing Information

* Gross margin by product
* Supplier concentration
* Delivery economics

Source:
Company Data

After Save:

* Render the numbered flow as a clean value-chain presentation.
* Use subtle arrow connectors only in read-only mode where appropriate.
* Do not require the analyst to manually edit each visual node.

5. INDUSTRY TRENDS CARD — CONTENT EDITOR STATE

Keep the read-only card title:
Industry Trends

When Edit is clicked:

* Show the same Write / Preview content editor.
* Allow paragraph and bullet input.

Pre-fill editor content:

Industry Trends Relevant to Sleepify

Online and D2C Purchasing
Sleepify sells through an online direct-to-consumer model, which aligns with online purchasing behaviour for home and lifestyle products.

Omnichannel Retail Presence
The company combines online sales with physical retail presence to provide product access and support customer confidence.

Trial and Warranty Policies
Sleepify offers a 100-night trial and 10-year warranty intended to reduce purchase hesitation for higher-value mattress purchases.

Sustainable and Certified Materials
The company references sustainable fabrics and CertiPUR-US certified foam components.

Missing Information

* Independent external market growth data
* Consumer demand validation
* Supporting industry reports
* Trend impact on company revenue

Source:
Company Data + 6igma Note

After Save:

* Render each trend as a short clean content block.
* Missing Information appears as grey Missing Data badges or a compact list.
* Keep Edit and Comment icons at the bottom-right.

6. TAM, SAM & SOM — USE HYBRID EDIT MODE

For the TAM, SAM & SOM card, do not use only a free-text box because the market size figures must remain structured and easy to compare.

When the user clicks Edit on TAM, SAM & SOM:

* Open an inline hybrid editor inside the card.

Structured fields:

* Market Served
* TAM Size
* TAM Status: Company Reported / Externally Verified / Missing Data
* SAM Size
* SAM Status: Company Reported / Externally Verified / Missing Data
* SOM Size
* SOM Status: Company Reported / Externally Verified / Missing Data

Below the structured fields, include one large text editor box called:
Assumptions & Methodology

This box should support paragraph and bullet entry.

Pre-fill example:

Market Served
U.S. premium mattresses and sleep products market served through online D2C and selective physical retail channels.

Assumptions

* TAM figure is based on the premium sleep segment identified by the company.
* SOM estimate is based on an approximately 0.5% target market share.
* Detailed SAM methodology has not been provided.
* Independent source validation has not yet been completed.

Missing Information

* TAM methodology and source
* SAM size and calculation
* Detailed SOM calculation
* External market validation

After Save:

* Keep TAM / SAM / SOM sizes displayed as three clean comparable panels.
* Render assumptions below as clean narrative text or bullets.
* Any blank size field must show Missing Data.
* Do not infer or auto-fill any market size.

7. EMPTY STATE WHEN NO INFORMATION EXISTS

For any card with no information entered yet, do not show an empty white card.

Display a clean empty state:

Card Title
Missing Data

Helper text:
“No information has been added for this section.”

Actions:

* Add Information
* Comment

When the user clicks Add Information:

* Open the Write / Preview editor with a blank large text area.
* Show suggested prompts inside the placeholder, not pre-filled information.

Example placeholder for Market Segment:
“Describe the target market segment, customer profile, geography served, customer need and sales channel. Use paragraphs or bullet points.”

Example placeholder for Industry Trends:
“Describe relevant industry trends, their relevance to the company and any missing supporting evidence.”

After information is entered and saved:

* Convert the empty-state card into the clean read-only presentation card.
* Use the saved paragraph and bullet formatting.
* Keep Edit and Comment icons available.

8. CARD FOOTER AND ACTION RULE

For every card in read-only mode, preserve:

* Source metadata at bottom-left
* Edit icon at bottom-right
* Comment icon at bottom-right

For every card in edit mode:

* Replace Edit and Comment icons temporarily with:

  * Cancel
  * Save Changes

Do not show large Create Task or Add Finding buttons inside the main Market information cards.

9. COMMENT INTERACTION

Comment remains separate from editing.

When clicking Comment:

* Open a lightweight internal comment box below the card footer.
* The underlying card remains in read-only mode.
* Allow:

  * Comment text
  * @Mention teammate, optional
  * Cancel
  * Post Comment

After posting:

* Show a small comment count beside the Comment icon.
* Do not alter the displayed company information.

10. REQUIRED PROTOTYPE STATES

Create these visible states:

1. Default Market page with the polished read-only cards.
2. Market Segment card in Write mode with the large paragraph/bullet editor.
3. Market Segment card in Preview mode showing how the entered content renders beautifully.
4. Industry card in Write mode.
5. Industry Value Chain card in Write mode.
6. Industry Trends card in Write mode.
7. TAM, SAM & SOM card in hybrid edit mode with structured size fields plus an Assumptions & Methodology text box.
8. Empty Market Segment card showing Missing Data and Add Information.
9. Empty Market Segment card after clicking Add Information, showing blank editor with guidance placeholder.
10. Comment composer open from the bottom-right Comment icon.

Final goal:
Keep the Market page visually beautiful in read-only mode, while making editing practical for analysts who often start from blank information or paste paragraph-based notes from decks, transcripts or meetings. Analysts should be able to type naturally into a large content box, preview the formatted result, save it, and see a clean investment-report presentation without manually filling many small fields.
