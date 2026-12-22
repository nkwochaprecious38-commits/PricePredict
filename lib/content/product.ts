import type { Page, Section } from "./types";

const faq = (body: string, items: [string, string][]): Section => ({ t: "faq", body, items });
const badges: Section = { t: "badges" }, cta: Section = { t: "cta" };

const platformTabs: [string, string, "bars" | "flow" | "orbit"][] = [
  ["Optimize spend", "Your purchase history becomes a target price and a likely range for each item, ready before the first quote lands.", "bars"],
  ["Procure competitively", "Invite suppliers to price privately, see every quote against the target and get a suggested counter-offer.", "flow"],
  ["Collaborate with suppliers", "Suppliers respond from a link with no account, see where they rank and can sharpen their price while the event is open.", "orbit"],
];

export const PLATFORM: Record<string, Page> = {
  "platform-overview": { title: "Platform overview", description: "How PricePredict predicts, sources and tracks savings.", sections: [
    { t: "heroCenter", eyebrow: "Platform overview", title: "The PricePredict predictive procurement platform", body: "One workspace that predicts what you should pay, collects supplier quotes and records what you saved.", seed: 1 },
    { t: "cards", title: "One platform, three ways it works for you", items: [
      { eyebrow: "Predictive sourcing", title: "Make the first move", art: "trend", body: "Walk into every event already knowing a fair price, so you set the anchor instead of reacting to one.", href: "/predictive-sourcing" },
      { eyebrow: "Continuous procurement", title: "Keep the value", art: "bars", body: "Every award joins the price history, and drifting prices are flagged on your dashboard before they become the norm.", href: "/continuous-procurement" },
      { eyebrow: "The method", title: "See under the hood", art: "orbit", body: "The model is a recency-weighted trend with published rules. No black box decides your number.", href: "/pricing-science" }] },
    { t: "tabs", title: "Core capabilities", items: [
      ["Predicted price and range", "Each event opens with a target, a low and high bound and a confidence grade drawn from your own records.", "trend"],
      ["Live supplier responses", "Private quote links let suppliers submit and revise. Quotes appear in the event, sorted by price.", "flow"],
      ["Award with evidence", "Compare unit price, total cost, lead time and distance from target, then award in one step.", "bars"]] },
    { t: "steps", title: "How it works", items: [["Load your history", "Import a CSV of past purchases or enter prices by hand. No system integration is required."], ["Predict the price", "Choose an item and quantity. The model sets a target and a range."], ["Collect quotes", "Send each supplier a private link and negotiate with suggested counter-offers."], ["Award and learn", "Award the best quote. The price feeds the next prediction."]] },
    { t: "timeline", title: "Start in an afternoon", body: "There is nothing to install. Your first event can run the day you sign up.", items: [
      ["Bring your data", "Export past purchase orders from whatever you use today.", ["Four columns: item, unit price, quantity, date", "Up to 2,000 rows per import", "Rows with errors are reported, not silently dropped"]],
      ["Add your suppliers", "Record the companies you invite to quote.", ["Name is enough to begin", "Category and email are optional"]],
      ["Run a first event", "Pick an item with at least two recorded prices.", ["Get the target and range", "Create a quote link per supplier"]],
      ["Negotiate", "Respond to what comes back.", ["Suggested counter for quotes above target", "Optional AI-written talking points"]],
      ["Review savings", "See the outcome on your overview.", ["Saved against prediction", "Savings by month"]]] },
    badges,
    { t: "banner", title: "Integrations", body: "Start from a spreadsheet export. Every ERP and accounting package can produce one.", cta: ["/integrations", "Learn more"], points: ["CSV import for purchase history", "No supplier software to install", "Your data stays in your own workspace"] },
    cta] },
  "predictive-sourcing": { title: "Predictive sourcing", description: "Set a target price before suppliers quote.", sections: [
    { t: "heroSplit", title: "Predictive sourcing", body: "Run sourcing events in one structured flow, with a predicted price, private quote links and suggested counter-offers.", art: "trend" },
    { t: "tabs", title: "Core capabilities", items: [["A target on every event", "The prediction and its range are saved with the event, so the goalposts do not move.", "trend"], ["Feedback that moves prices", "Suppliers see their rank among submitted quotes, never anyone else's price.", "bars"], ["Counter-offers", "For a quote above target, a counter is calculated that never goes below the low end of the range.", "flow"], ["Supplier suggestions", "Suppliers who have sold you the item before are ranked by the price they achieved.", "orbit"], ["Award comparison", "Total cost and distance from target sit beside each quote.", "grid"]] },
    { t: "steps", title: "How predictive sourcing works", items: [["Build the event", "Name it, choose the item, quantity and needed-by date."], ["Invite suppliers", "Create a private link for each and send it from your own email."], ["Negotiate", "Watch quotes arrive and use the suggested counter."], ["Award and record", "Close the event. The result joins your history."]] },
    { t: "split", eyebrow: "Beyond commodities", title: "Works wherever you can count a unit", art: "flow", items: [["Direct materials", "Parts, resins, packaging and anything bought by piece or weight."], ["Services and labour", "Day rates and hourly work, as long as the unit stays consistent."], ["Consumables and MRO", "Repeat buys where small unit differences add up across volume."]] },
    badges,
    faq("Common questions about running sourcing events.", [["What is predictive sourcing?", "Setting a data-based target price before asking for quotes, then using it to judge and negotiate the replies."], ["How much history do I need?", "Two recorded prices produce a prediction. Confidence improves with four, and again with eight consistent ones."], ["Do suppliers need an account?", "No. They open the private link you send and submit a price and lead time."], ["Can an event have several line items?", "Each event covers one item. Create one event per item you want to price."], ["Are the links emailed for me?", "Not yet. You copy each link and send it yourself."]]),
    cta] },
  "continuous-procurement": { title: "Continuous procurement", description: "Keep prices current between sourcing events.", sections: [
    { t: "heroSplit", title: "Continuous procurement", body: "Turn purchase history into a standing advantage so value does not leak between one event and the next.", art: "bars" },
    { t: "tabs", title: "Core capabilities", items: [["Price drift alerts", "When the latest price paid runs more than 5% above what earlier purchases predicted, the item is flagged.", "bars"], ["Due-date reminders", "Open events needed within seven days appear at the top of your overview.", "grid"], ["History that stays clean", "Each price is stored with its date, quantity and supplier.", "flow"], ["Trend charts", "Every item has a chart of what you actually paid.", "trend"]] },
    { t: "steps", title: "How continuous procurement works", items: [["Record purchases", "Import or enter prices as you buy."], ["Watch the signals", "Check the overview for drift and due dates."], ["Re-open competition", "Start an event for any item that moved."], ["Repeat", "Each award sharpens the next prediction."]] },
    { t: "split", title: "Hold on to value after the award", art: "flow", flip: true, items: [["One source for price", "Stop searching old emails for what you paid last quarter."], ["Faster repeat events", "Items and suppliers are already set up."], ["A visible record", "Savings are calculated from the awarded price and the saved prediction."]] },
    badges,
    faq("Common questions about keeping prices current.", [["What is continuous procurement?", "Managing prices as an ongoing activity instead of only when a contract comes up."], ["How often should I update prices?", "Whenever you buy. A monthly CSV import is enough for most teams."], ["Are old prices ignored?", "No, they count for less. A price's weight halves every 180 days."]]),
    cta] },
  "pricing-science": { title: "Pricing science", description: "Exactly how predictions and counter-offers are calculated.", sections: [
    { t: "heroSplit", dark: true, title: "Pricing science", body: "Every figure PricePredict shows comes from rules you can read and check. Language models write text; they never do the arithmetic.", art: "orbit" },
    { t: "cards", grey: true, title: "Advantage rooted in method, not mystery", items: [{ title: "Negotiation", body: "A target anchors the discussion, and counters move a quarter of the gap beyond it, never below the range." }, { title: "Supplier", body: "Past prices show who has been competitive for each item." }, { title: "Process", body: "A fixed flow from event to award keeps records complete." }] },
    { t: "split", eyebrow: "The prediction", title: "A weighted trend of what you paid", art: "trend", items: [["Recent prices count more", "Weights halve every 180 days."], ["Trend only when justified", "With less than 30 days between observations, a weighted average is used."], ["No wild extrapolation", "Results stay within 15% of the lowest and highest price on record."]] },
    { t: "split", eyebrow: "The range", title: "Honest about uncertainty", art: "bars", flip: true, items: [["Spread from your data", "The range reflects how far past prices sat from the trend, with a floor of 2%."], ["High confidence", "At least eight prices with little scatter."], ["Low confidence", "Few or volatile prices. Treat the target as a starting point."]] },
    { t: "stats", items: [["Minimum", "2 prices", "needed for a first prediction"], ["Half-life", "180 days", "for the weight of an old price"], ["Guard rail", "±15%", "beyond the historical low and high"]] },
    faq("Questions about the method.", [["Is this machine learning?", "It is a weighted statistical regression. It is deliberately simple enough to explain to a finance team."], ["Does it use market indices?", "No. Predictions use only the history in your workspace."], ["Can it be wrong?", "Yes. Sudden market moves are not visible in past prices, so use judgement, particularly at low confidence."]]),
    cta] },
  integrations: { title: "Integrations", description: "Get data in from the systems you already use.", sections: [
    { t: "heroPlain", title: "Integrations", body: "PricePredict works from a CSV export, so it sits alongside whatever system you already run." },
    { t: "features", title: "Start without an IT project", items: [["One link for suppliers.", "Nothing for them to install or register for."], ["No upfront integration.", "Export, upload and predict."], ["People decide.", "Suggestions never award anything on their own."], ["A clear record.", "Quotes, awards and prices are kept together."]] },
    { t: "split", title: "What connects today", art: "flow", items: [["CSV import", "item, unit_price, quantity, date. Available now."], ["Supplier quote links", "Private web forms that write straight into the event. Available now."], ["Direct ERP connectors and public API", "Not available yet. Tell us which system you need."]] },
    { t: "timeline", title: "Connecting is straightforward", body: "Four steps from your system to a prediction.", items: [["Export", "Pull a purchase order report.", ["Any period you like"]], ["Arrange columns", "Item, unit price, quantity, date.", ["Dates as YYYY-MM-DD"]], ["Upload", "Use Items & prices.", ["Missing items are created for you"]], ["Predict", "Open an event.", ["Refresh by importing new rows only, to avoid duplicates"]]] },
    faq("Questions about your stack.", [["Do we need to integrate before starting?", "No."], ["Is there an API?", "Not yet."], ["Do suppliers integrate anything?", "No. They only need a browser."]]),
    cta] },
  "security-compliance": { title: "Security & compliance", description: "How PricePredict protects your data.", sections: [
    { t: "heroPlain", title: "Security & compliance", body: "Plain statements about what protects your data today, and what we do not claim." },
    { t: "features", title: "Our approach to security", items: [["Isolation.", "Database row-level security limits every account to its own records."], ["Encrypted transport.", "Traffic to the app and database uses TLS."], ["Secrets stay server-side.", "AI and payment keys are never sent to the browser."], ["Verified payments.", "A plan changes only after a signed confirmation."]] },
    { t: "split", title: "AI with limits", art: "orbit", items: [["Only when you ask", "An AI brief is generated on request, for one quote at a time."], ["What is sent", "The item, quantity, dates, predicted price and that single supplier's quote go to Google's Gemini service."], ["You review", "Nothing is sent to a supplier automatically."]] },
    faq("Questions about trust.", [["Are you SOC 2 or ISO 27001 certified?", "No. PricePredict does not currently hold these certifications."], ["Who can see a supplier link?", "Anyone who has it, so send it only to the intended supplier. It never shows your target price or other suppliers' prices."], ["How do I delete data?", "Contact us and we will remove your account and records."]]),
    cta] },
};

const solution = (o: { eyebrow: string; title: string; seed: number; featTitle: string; features: [string, string][]; middle: Section[]; faqs: [string, string][]; point: string }): Page => ({
  title: o.eyebrow, description: o.title, sections: [
    { t: "heroCenter", eyebrow: o.eyebrow, title: o.title, seed: o.seed },
    { t: "features", title: o.featTitle, items: o.features },
    ...o.middle,
    { t: "links", title: "Keep exploring", items: [["Pricing science", "Read exactly how a target is calculated.", "/pricing-science"], ["Platform overview", "See the whole workflow.", "/platform-overview"], ["Resource center", "Guides on sourcing and negotiation.", "/resources"]] },
    { t: "form", kind: "contact", title: "Talk to us about your spend", body: o.point, points: ["Predictions from your own history", "Suppliers quote without accounts", "Start free, upgrade when you need more"] },
    faq("What buyers ask us.", o.faqs), cta] });

const card = (title: string, body: string, art: "trend" | "radial" | "grid" | "bars" | "flow" | "orbit") => ({ title, body, art });

export const SOLUTIONS: Record<string, Page> = {
  executives: solution({ eyebrow: "Executives", title: "Make procurement's effect on margin visible", seed: 2, featTitle: "Built for what leadership asks", point: "Show the board a savings figure with a method behind it.",
    features: [["Margin focus.", "Savings are measured against a price set before quoting."], ["Quick to begin.", "No implementation project."], ["All categories.", "Anything with a unit price."], ["Traceable.", "Each award keeps its quotes."]],
    middle: [{ t: "cards", title: "The executive case for predictive procurement", items: [card("Competitive pricing", "Put more than one supplier in front of every buy.", "bars"), card("Lower risk", "See confidence grades before relying on a number.", "radial"), card("Faster cycles", "Reuse items and suppliers across events.", "trend"), card("Unmanaged spend", "Import tail purchases and find where prices vary.", "grid")] },
      { t: "tabs", title: "One predictive workflow", items: platformTabs, cta: ["/platform-overview", "Explore the platform"] },
      { t: "intelligence", eyebrow: "Judgement stays with you", title: "Numbers you can defend", body: "The target comes from published rules, and a person makes every award." }],
    faqs: [["How is a saving calculated?", "(Predicted unit price − awarded unit price) × quantity. It can be negative, and is shown as such."], ["How long to get started?", "The time it takes to export and upload your purchase history."], ["What is unmanaged spend?", "Purchases made without competition or review."]] }),
  "procurement-supply-chain-leaders": solution({ eyebrow: "Procurement & supply chain leaders", title: "Give your team more reach with the same hours", seed: 3, featTitle: "More impact, same resources", point: "Remove the spreadsheet work between a requisition and an award.",
    features: [["Shorter cycles.", "Quotes arrive already structured."], ["Better anchors.", "Buyers negotiate from a target."], ["Repeatable.", "The same steps for every item."], ["Engaged suppliers.", "Replying takes a minute."]],
    middle: [{ t: "cards", grey: true, title: "Your work, amplified", items: [card("Lead with a prediction", "Start each event with a price in hand.", "trend"), card("Get time back", "No more copying quotes out of emails.", "flow"), card("Negotiate with structure", "Counter-offers are calculated for you.", "bars"), card("Repeat good decisions", "History makes the next event easier.", "orbit")] },
      { t: "tabs", title: "The predictive procurement workflow", items: platformTabs, cta: ["/platform-overview", "Explore the platform"] },
      { t: "intelligence", eyebrow: "Our approach to AI", title: "AI for the words, maths for the money", body: "Optional AI drafts talking points and emails. Prices are always computed in code." }],
    faqs: [["How does it speed up RFQs?", "Suppliers fill in a short form and you compare them in one table."], ["Does it replace buyers?", "No. It prepares the decision."], ["How does it know what price to expect?", "From the prices you have recorded for that item."]] }),
  "spend-optimization": solution({ eyebrow: "Spend optimization", title: "A predicted price for the money you spend", seed: 4, featTitle: "Find the savings", point: "Find items where you are paying more than your own history suggests.",
    features: [["Targets.", "A fair price per item."], ["Drift alerts.", "Creeping increases are flagged."], ["Tracking.", "Savings by month."]],
    middle: [{ t: "tabs", title: "How to optimize spend with PricePredict", items: [["Bring in data", "Upload purchase history as CSV.", "grid"], ["Spot drift", "Review flagged items.", "bars"], ["Set targets", "Open events with predictions.", "trend"], ["Compete", "Invite suppliers by link.", "flow"], ["Award", "Choose and record.", "orbit"]] },
      { t: "quad", title: "Key capabilities", items: [["Baselines", "Predicted from real purchases."], ["Spend under review", "Any item with two prices can be sourced."], ["Opportunity signals", "Latest price compared with prediction."], ["Compounding record", "Awards feed back into history."]] },
      { t: "intelligence", eyebrow: "Why PricePredict", title: "The predictive advantage", body: "Know the number before the conversation starts." }],
    faqs: [["How does it find missed savings?", "By comparing your latest price for an item with what the trend predicts."], ["Do savings hold?", "Only if you keep recording prices; drift alerts help."], ["How are savings tracked?", "Each awarded event stores its prediction and awarded price."]] }),
  "competitive-sourcing": solution({ eyebrow: "Competitive sourcing", title: "Find the right supplier for every event", seed: 5, featTitle: "Make competition routine", point: "Put every buy in front of more than one supplier.",
    features: [["More replies.", "A link is easier than a portal."], ["Faster.", "No manual quote matrix."], ["Comparable.", "Same quantity and unit for everyone."]],
    middle: [{ t: "tabs", title: "How to source competitively", items: [["Bring in data", "Import history for a baseline.", "grid"], ["Choose suppliers", "See who sold the item best before.", "orbit"], ["Set the target", "Predicted price and range.", "trend"], ["Give feedback", "Suppliers see their rank and can revise.", "bars"], ["Award", "Compare total cost and lead time.", "flow"]] },
      { t: "quad", title: "Key capabilities", items: [["Multiple rounds", "Suppliers can revise while the event is open."], ["Side-by-side quotes", "Sorted by unit price."], ["Supplier memory", "History ranks past performance."], ["No supplier accounts", "Participation is one page."]] },
      { t: "intelligence", eyebrow: "Why PricePredict", title: "The predictive advantage", body: "Competition works best when you know what good looks like." }],
    faqs: [["How does it raise participation?", "By asking suppliers for only a price and lead time."], ["Can suppliers see each other?", "No. They see only their own rank and the number of quotes."], ["Can I add new suppliers?", "Yes, at any time while the event is open."]] }),
  "supplier-collaboration": solution({ eyebrow: "Supplier collaboration", title: "Negotiation that respects both sides", seed: 6, featTitle: "A better supplier experience", point: "Make it easy for suppliers to give you their best price.",
    features: [["No portal.", "Nothing to register."], ["Clear standing.", "Rank is shown after quoting."], ["Fair.", "Every supplier sees the same request."]],
    middle: [{ t: "tabs", title: "How suppliers take part", items: [["Receive a link", "You send it by email or message.", "flow"], ["Read the request", "Item, quantity and date needed.", "grid"], ["Quote", "Price and lead time.", "bars"], ["See rank", "Know where they stand.", "radial"], ["Revise", "Improve while the event is open.", "trend"]] },
      { t: "quad", title: "Built for suppliers", items: [["Simple", "One short form."], ["Private", "Competitors' prices are never shown."], ["Current", "The page reflects the latest quote."], ["Human", "You decide the award, not an algorithm."]] },
      { t: "intelligence", eyebrow: "Why PricePredict", title: "The predictive advantage", body: "Transparent process, private prices." }],
    faqs: [["Do suppliers pay?", "No."], ["What do they see?", "Your company name, the request, their own quote and their rank."], ["Can they change a quote?", "Yes, until you award or cancel."]] }),
  "spend-categories": solution({ eyebrow: "Spend categories", title: "One method across every category", seed: 7, featTitle: "See spend in one place", point: "Direct, indirect or services: if it has a unit price, you can predict it.",
    features: [["One workspace.", "All categories together."], ["Tail spend.", "Small buys are easy to include."], ["Consistent.", "Same rules everywhere."]],
    middle: [{ t: "tabs", title: "How predictive procurement works", items: platformTabs },
      { t: "quad", title: "Key capabilities", items: [["Direct materials", "Components and raw inputs."], ["Indirect goods", "Office, IT and facilities items."], ["Services", "Rates with a consistent unit."], ["Spot buys", "Quick events from past history."]] },
      { t: "intelligence", eyebrow: "Why PricePredict", title: "The predictive advantage", body: "Start with the categories you already have data for." }],
    faqs: [["Which categories work best?", "Items bought repeatedly with a stable unit."], ["What if I have no history?", "You need two prices, for example from two earlier quotes."], ["Do categories need separate setups?", "No. Category is an optional label."]] }),
};

const industry = (name: string, title: string, seed: number, goods: string, pressure: string): Page => solution({
  eyebrow: name, title, seed, featTitle: `Practical results for ${name.toLowerCase()} teams`, point: `Bring your ${goods} purchase history and see predicted prices.`,
  features: [["Known targets.", `For repeat buys of ${goods}.`], ["Wider supply base.", "Invite alternatives with a link."], ["Less re-keying.", "Quotes arrive as data."], ["Fits current processes.", "No system replacement."]],
  middle: [{ t: "cards", title: `Take control of ${name.toLowerCase()} sourcing`, items: [card("Launch events quickly", `Set up ${goods} once and reuse them.`, "flow"), card("Cover more spend", "Bring smaller buys into competition.", "grid"), card("Start from the right price", pressure, "trend"), card("Work consistently", "The same steps for every buyer and site.", "orbit")] },
    { t: "tabs", title: "The predictive procurement workflow", items: platformTabs, cta: ["/platform-overview", "Explore the platform"] },
    { t: "intelligence", eyebrow: `Predictive procurement for ${name.toLowerCase()}`, title: "Powered by your own data", body: "No generic benchmark: the target reflects what your organisation has actually paid." },
    { t: "split", title: "Where it helps", art: "bars", items: [["Volatile inputs", "Recent prices carry the most weight."], ["Many suppliers", "Compare replies in one table."], ["Repeat purchasing", "Small unit gains add up over volume."]] }],
  faqs: [[`Which ${name.toLowerCase()} purchases suit it?`, `Repeat buys such as ${goods}.`], ["Does it follow market indices?", "No. Predictions use your recorded prices only."], ["Does it connect to our ERP?", "Import a CSV export; direct connectors are not available yet."]] });

export const INDUSTRIES: Record<string, Page> = {
  manufacturing: industry("Manufacturing", "Protect margin and keep production moving", 8, "resins, fasteners and MRO parts", "Anchor commodity-driven items on recent purchases."),
  automotive: industry("Automotive", "Get more from automotive spend", 9, "stampings, electronics and tooling", "Set targets per part before suppliers respond."),
  "life-sciences-pharma": industry("Life sciences & pharma", "Buy with rigour in regulated environments", 10, "lab consumables, packaging and services", "Keep the reasoning behind each target."),
  "transportation-logistics": industry("Transportation & logistics", "Price lanes and fleet spend with foresight", 11, "freight lanes, fuel cards and fleet parts", "Treat each lane or part as an item with its own trend."),
  cpg: industry("CPG", "Predict costs across a long list of SKUs", 12, "ingredients, film, cartons and co-packing", "Spot inputs drifting above trend."),
  "oil-gas-energy": industry("Oil, gas & energy", "Source field and plant spend with confidence", 13, "valves, pipe, chemicals and field services", "Enter negotiations with a range, not a guess."),
};
