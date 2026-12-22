export type Post = { slug: string; title: string; topic: string; excerpt: string; body: [string, string][] };
const p = (slug: string, topic: string, title: string, excerpt: string, body: [string, string][]): Post => ({ slug, topic, title, excerpt, body });
export const POSTS: Post[] = [
  p("how-a-price-prediction-works", "Method", "How a price prediction works", "What goes into the target, the range and the confidence grade.", [
    ["Start with what you paid", "Each recorded purchase has a unit price and date. Those points are the raw material. A price's weight halves every 180 days, so last month says more than last year."],
    ["Fit a trend, carefully", "With a month or more between purchases, a weighted line is fitted and read at today's date. With less, the weighted average is used. The result is kept within 15% of your historical low and high."],
    ["Read the range", "The range widens when past prices scatter around the trend. Low confidence is a reason to gather more quotes, not to abandon the exercise."]]),
  p("first-sourcing-event", "Guide", "Running your first sourcing event", "From a spreadsheet export to an award.", [
    ["Pick a repeat item", "Choose something bought several times a year with a consistent unit."], ["Invite at least three suppliers", "Include the incumbent and two alternatives. Send each their own link."], ["Close with a reason", "Weigh price with lead time and reliability. The cheapest quote is not automatically the best."]]),
  p("clean-purchase-data", "Data", "Cleaning purchase data before you import", "Four habits that make predictions trustworthy.", [
    ["One name per item", "Merge spellings so history is not split."], ["One unit per item", "Do not mix boxes and single pieces."], ["Real dates", "Use the order date in YYYY-MM-DD form."], ["Remove outliers with cause", "Exclude credits, samples and rush charges that are not the unit price."]]),
  p("negotiating-with-a-target", "Negotiation", "Negotiating from a target price", "Anchors work when you can explain them.", [
    ["State your basis", "A target drawn from your own purchases is easy to defend."], ["Counter in steps", "Move from the quote towards your target and stop inside your range."], ["Keep it fair", "Never disclose another supplier's price."]]),
  p("tail-spend", "Strategy", "Where to look in tail spend", "Small purchases, large variation.", [
    ["Sort by frequency", "Items bought often repay attention even when cheap."], ["Look for spread", "A wide gap between lowest and highest price signals opportunity."], ["Batch the work", "Run short events for a group of similar items on one day."]]),
  p("measuring-savings", "Finance", "Measuring savings finance will accept", "Agree the baseline before the event.", [
    ["Fix the baseline first", "PricePredict saves the prediction when the event is created."], ["Count volume honestly", "Use the awarded quantity."], ["Report losses too", "An award above prediction shows as a negative saving."]]),
];

export const GLOSSARY: [string, string][] = `Accounts payable|Money a business owes suppliers for goods or services already received.
Addressable spend|Spend that procurement can realistically influence.
Approved vendor list|Suppliers cleared to receive orders.
Auction, reverse|An event in which suppliers lower prices in competition.
Award|The decision to give business to a supplier.
Baseline|The reference price against which savings are measured.
Bid|A supplier's offered price and terms.
Blanket order|A standing order released in portions over a period.
Buyer|The person responsible for placing and negotiating purchases.
Category management|Managing related purchases as one group with its own plan.
Commodity|A standard good whose price moves with the market.
Contract compliance|Buying in line with agreed terms.
Cost avoidance|A prevented increase, as distinct from a reduction.
Counter-offer|A price proposed in response to a quote.
Demand forecasting|Estimating future quantity needed.
Direct spend|Purchases that become part of the product sold.
Dual sourcing|Using two suppliers for the same item.
E-procurement|Purchasing carried out through electronic systems.
ERP|Enterprise resource planning software that records business transactions.
Framework agreement|Agreed terms under which later orders are placed.
Goods received note|A record that delivery arrived.
Incoterms|Standard trade terms assigning cost and risk in shipping.
Indirect spend|Purchases that support operations but are not part of the product.
Invoice matching|Checking an invoice against the order and receipt.
Kraljic matrix|A grid classifying purchases by supply risk and profit impact.
Landed cost|Total cost including freight, duty and handling.
Lead time|Time from order to delivery.
Line item|A single entry on a request or order.
Maverick spend|Purchases made outside agreed processes.
MRO|Maintenance, repair and operating supplies.
Negotiation anchor|The first figure, which shapes the discussion.
Price variance|The difference between expected and actual price.
Procure-to-pay|The process from requisition through payment.
Purchase order|A buyer's formal commitment to buy.
Requisition|An internal request to purchase.
RFI|Request for information, used to learn what suppliers offer.
RFP|Request for proposal, asking for a solution and price.
RFQ|Request for quotation, asking for a price on a defined need.
Savings|The reduction against a stated baseline.
Should-cost|An estimate of what something ought to cost.
Single source|Buying from one supplier by choice.
Sole source|Buying from the only supplier able to provide.
Sourcing event|A structured round of requesting and comparing quotes.
Spend analysis|Examining purchases to find patterns and opportunities.
Spot buy|A one-off purchase outside a contract.
Supplier relationship management|Ongoing work to get value from key suppliers.
Tail spend|The many small purchases that make up little of total value.
Total cost of ownership|All costs across the life of a purchase.
Unit price|Price for one unit of measure.
Vendor|Another word for supplier.`.split("\n").map((l) => l.split("|") as [string, string]).sort((a, b) => a[0].localeCompare(b[0]));
