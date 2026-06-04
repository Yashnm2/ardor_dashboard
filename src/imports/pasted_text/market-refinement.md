Refine only the “TAM, SAM & SOM” and “Industry Value Chain” cards inside the existing Market section of the Company Report for 6igma Investment OS.

Do not redesign the full Market page. Keep the existing visual style:

* White cards with subtle borders and rounded corners
* Light grey page background
* Purple section accent
* Compact report-style typography
* Source metadata at the bottom-left
* Edit and Comment icon buttons at the bottom-right of each card

Main goal:
Make these two sections much simpler and more presentation-focused, similar to a clean report narrative. Use short paragraphs and bullet points only. Do not use complex tables, market-size panels, diagrams or action-heavy UI.

Important data rule:

* Show only information entered by the analyst or provided in company materials.
* Do not invent market sizes, assumptions, suppliers, customers or value-chain details.
* When information is not available, show “Missing Data” directly in the paragraph or bullet list.
* Preserve the ability to edit the card through a large Write / Preview content editor.

1. TAM, SAM & SOM — SIMPLIFIED READ-ONLY CARD

Replace the current structured TAM / SAM / SOM panels and assumptions table with one simple full-width narrative card.

Card title:
TAM, SAM & SOM

Read-only content format:

Market Served

Show one short paragraph describing the market served.

Example content:
“Sleepify serves urban, health-conscious consumers in the United States seeking premium sleep products. The relevant market includes adults with mid-to-high income who prioritise wellness, comfort and convenience, and who value customer-friendly policies such as trial periods and warranties.”

Total Addressable Market (TAM): US$1.2B

Show the market size in the heading, followed by one concise explanatory paragraph.

Example content:
“Sleepify operates in the United States premium mattress and sleep-products segment. Based on the company’s stated premium customer segment and assumed annual purchasing behaviour, the estimated total addressable market is US$1.2B.”

Serviceable Addressable Market (SAM): US$120M

Show the size in the heading, followed by one concise explanatory paragraph.

Example content:
“Applying a narrower filter for consumers reachable through premium online and selective physical retail channels, the serviceable market is estimated at US$120M.”

Serviceable Obtainable Market (SOM): US$6M

Show the size in the heading, followed by one concise explanatory paragraph.

Example content:
“For an early-stage D2C brand with limited physical presence, Sleepify’s near-term obtainable market is estimated at US$6M, based on a realistic initial market share assumption.”

Bottom-Up Market Sizing: US$155M

Only display this subsection when bottom-up sizing information is available.

Example content:
“The bottom-up estimate is based on the relevant premium home-furnishing segment and Sleepify’s product positioning. This figure should be interpreted as an indicative market reference rather than independently validated revenue potential.”

Assumptions

Show a short bullet list:

* Premium mattress demand is supported by increasing focus on sleep quality and wellness.
* Sleepify targets premium urban consumers purchasing through online and physical retail channels.
* Competition from larger brands may limit initial market share.
* Trial and warranty policies are relevant to customer conversion and trust.

If a market size or calculation has not been provided, display it like this:

Total Addressable Market (TAM): Missing Data

“No TAM information has been added for this section.”

Serviceable Addressable Market (SAM): Missing Data

“No SAM information has been added for this section.”

Serviceable Obtainable Market (SOM): Missing Data

“No SOM information has been added for this section.”

Do not show:

* Three separate market-size panels
* Assumptions table
* Status columns
* Decorative charts
* Verification workflow buttons
* Large Create Task or Add Finding buttons

Footer:

* Source metadata at bottom-left
* Edit icon at bottom-right
* Comment icon at bottom-right

2. TAM, SAM & SOM — EDIT STATE

When the analyst clicks Edit:

* Keep the same card in place.
* Replace the read-only narrative with a large content editor.
* Use two tabs:

  * Write
  * Preview
* Default selected tab: Write

Do not force the user to fill separate market-size fields.

The analyst should be able to type or paste content in this natural narrative format:

Market Served

[Enter paragraph here]

Total Addressable Market (TAM): [Enter size or Missing Data]

[Enter explanation and calculation logic here]

Serviceable Addressable Market (SAM): [Enter size or Missing Data]

[Enter explanation and calculation logic here]

Serviceable Obtainable Market (SOM): [Enter size or Missing Data]

[Enter explanation and calculation logic here]

Bottom-Up Market Sizing: [Optional]

[Enter supporting calculation or leave section out]

Assumptions

* [Enter assumption]
* [Enter assumption]
* [Enter assumption]

Editor features:

* Large multi-line text box
* Support headings, paragraphs and bullet points
* Source Type dropdown:

  * Company Data
  * 6igma Note
  * External Source
* Source Date
* Optional Source Reference / Link
* Cancel button
* Save Changes button

Preview behavior:

* Render the narrative exactly as it will appear in the clean read-only card.
* Preserve headings, paragraph spacing and bullets.
* After saving, restore Edit and Comment icons.

3. INDUSTRY VALUE CHAIN — SIMPLIFIED READ-ONLY CARD

Replace any complex value-chain flow diagram or table with one simple report-style content card.

Card title:
Industry Value Chain

Read-only content format:

Show one short opening paragraph:

“Sleepify operates as a direct-to-consumer retailer serving both individual consumers and selected institutional customers. Its value chain includes material sourcing, manufacturing in the United States and China, and direct sales through e-commerce and showroom channels.”

Then show two simple bullet sections:

Upstream:

* Mattress and bedding material suppliers, including latex, foam and fabric manufacturers
* Manufacturing partners in the United States and China

Downstream:

* Residential customers, including individual buyers
* Hospitality clients, including hotels
* Institutional clients, including schools and hospitals

If some information is not available, show it naturally inside the bullets:

Upstream:

* Named material suppliers: Missing Data
* Manufacturing partners: North Carolina and China mentioned
* Production capacity: Missing Data

Downstream:

* U.S. premium mattress consumers
* Institutional customer segments: Missing Data
* Customer concentration: Missing Data

Do not show:

* Horizontal arrow diagram
* Separate node cards
* Large ecosystem visual
* Table columns
* Large action buttons

Footer:

* Source metadata at bottom-left
* Edit icon at bottom-right
* Comment icon at bottom-right

4. INDUSTRY VALUE CHAIN — EDIT STATE

When the analyst clicks Edit:

* Keep the card in the same position.
* Open a large Write / Preview content editor inside the card.
* Do not require editing each value-chain node separately.

Pre-fill editor with this simple content structure:

Industry Value Chain

[Enter one short paragraph explaining how the company fits into the industry value chain.]

Upstream:

* [Enter supplier or manufacturing information]
* [Enter supplier or manufacturing information]

Downstream:

* [Enter customer or distribution information]
* [Enter customer or distribution information]

Missing Information:

* [Enter missing supplier, capacity or customer data if applicable]

The editor should support:

* Paragraph text
* Bullet points
* Bold headings
* Source selector
* Optional source reference
* Cancel
* Save Changes

After saving:

* Render the content as a short paragraph followed by simple bullet sections.
* Restore Edit and Comment icons at the bottom-right.

5. INDUSTRY TRENDS CONSISTENCY

Keep Industry Trends in the same simple narrative style:

* One concise paragraph
* Source metadata footer
* Edit and Comment icons

Do not create tables or multiple trend blocks.

6. MISSING DATA RULE

For both TAM, SAM & SOM and Industry Value Chain:

* Do not leave blank white space when no content exists.
* Show:

  * Missing Data
  * “No information has been added for this section.”
  * Small Add Information action
  * Comment icon

When Add Information is clicked:

* Open the same Write / Preview editor with a blank content box.
* Use placeholder guidance only.
* Do not auto-generate sample market information.

7. CARD ACTION RULE

In read-only mode, keep only:

* Edit icon
* Comment icon

Place them subtly at the bottom-right of each card.

In edit mode, replace those icons with:

* Cancel
* Save Changes

Do not show Create Task or Add Finding to Investment Memo inside the main Market information cards.

8. REQUIRED PROTOTYPE STATES

Create these states:

1. TAM, SAM & SOM displayed as simple headings, paragraphs and assumptions bullets.
2. TAM, SAM & SOM card in Write mode with large narrative editor.
3. TAM, SAM & SOM card in Preview mode.
4. TAM, SAM & SOM Missing Data state.
5. Industry Value Chain displayed as one paragraph plus Upstream and Downstream bullet lists.
6. Industry Value Chain card in Write mode.
7. Industry Value Chain Missing Data state.
8. Comment composer open from the bottom-right Comment icon of either card.

Final goal:
Make TAM, SAM & SOM and Industry Value Chain look like clean report content, using only paragraphs and bullet points. Analysts should be able to paste natural text into a large editor, preview it and save it into an elegant read-only presentation without completing complicated structured forms.
