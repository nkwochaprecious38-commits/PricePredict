import type { Page } from "./types";
const cta = { t: "cta" } as const;
const none = (title: string, body: string, description: string): Page => ({ title, description, sections: [
  { t: "heading", title, body },
  { t: "links", title: "In the meantime", items: [["Blog", "Practical guides on sourcing.", "/blog"], ["Glossary", "Procurement terms explained.", "/glossary"], ["Platform", "See how the product works.", "/platform-overview"]] },
  { t: "form", kind: "newsletter", title: "Subscribe to updates", body: "Get news when we publish something.", points: ["Occasional email", "Ask us to remove you at any time"] }, cta] });

export const COMPANY: Record<string, Page> = {
  suppliers: { title: "Suppliers", description: "How suppliers quote through PricePredict.", sections: [
    { t: "heroPlain", title: "Quote quickly. Compete fairly.", body: "Buyers send you a private link. You reply with a price and lead time, with no account.", cta: "Get in touch", href: "#form" },
    { t: "tabs", title: "Why quoting here is easy", items: [["No registration", "Open the link and respond.", "flow"], ["See your standing", "Your rank appears after you quote.", "bars"], ["Revise any time", "Until the buyer closes the event.", "trend"]] },
    { t: "split", title: "How it works", art: "flow", items: [["Invitation", "The buyer sends your private link."], ["Quote", "Enter unit price and lead time."], ["Outcome", "The buyer chooses and contacts you."]] },
    { t: "form", kind: "supplier", title: "Questions about a quote request?", body: "Tell us what you are seeing.", points: ["For commercial questions, contact your buyer directly", "We can help with the quote page"] }, cta] },
  partners: { title: "Partners", description: "Partner with PricePredict.", sections: [
    { t: "heroPlain", dark: true, title: "Bring predictive procurement to your clients", body: "For consultants and service firms who help organisations buy better.", cta: "Become a partner", href: "#form" },
    { t: "cards", title: "Deliver measurable change", items: [{ title: "Client impact", art: "grid", body: "Give clients a target price and a savings record." }, { title: "Growth", art: "flow", body: "Add a practical tool to sourcing engagements." }, { title: "Expertise", art: "radial", body: "A small product your team can learn quickly." }] },
    { t: "banner", title: "Become a partner", body: "We are building the programme with early partners, so terms are agreed individually.", cta: ["#form", "Enquire"], points: ["Shape the roadmap", "Direct contact with us", "Terms agreed in writing"] },
    { t: "split", title: "How it works", art: "orbit", items: [["Introduce yourself", "Tell us who you serve."], ["Try the product", "Use the free plan."], ["Agree terms", "Then work with clients."]] },
    { t: "form", kind: "partner", title: "Join the ecosystem", body: "Tell us about your practice.", points: ["Which industries you serve", "What your clients struggle with"] },
    { t: "links", title: "Learn more", items: [["About", "Why we exist.", "/about"], ["Careers", "Working with us.", "/careers"], ["Success stories", "Ways teams use it.", "/success-stories"]] }, cta] },
  about: { title: "About us", description: "Why PricePredict exists.", sections: [
    { t: "heroSplit", title: "Buying has been reactive. We help you predict.", body: "PricePredict gives buyers a stronger starting point: a price they can explain, before the first quote.", art: "orbit" },
    { t: "quad", title: "Our values are behaviours", items: [["Integrity", "We say what the product does and what it does not."], ["Curiosity", "We ask why a price moved."], ["Grit", "Clean data takes work, and it pays."], ["Collaboration", "Good outcomes include suppliers."]] },
    { t: "split", title: "From reacting to predicting", art: "trend", items: [["The problem", "Teams often learn the price only when a supplier names it."], ["Our answer", "Use the history you already own to form a view first."]] },
    { t: "links", title: "Learn more about PricePredict", items: [["Leadership", "How we are organised.", "/leadership"], ["Blog", "Our thinking.", "/blog"], ["Success stories", "Ways teams use it.", "/success-stories"]] }, cta] },
  leadership: { title: "Leadership", description: "How PricePredict is led.", sections: [
    { t: "heading", title: "The principles our leaders work by", body: "Team profiles will be published here." },
    { t: "cards", title: "What we hold ourselves to", items: [{ title: "Product", art: "grid", body: "Ship what works and describe it accurately." }, { title: "Customers", art: "radial", body: "Listen to buyers and suppliers alike." }, { title: "Trust", art: "orbit", body: "Treat purchase data as confidential." }] },
    { t: "banner", title: "Work with us", body: "Interested in what we are building?", cta: ["/careers", "Careers"], points: ["Small team", "Real problems", "Direct responsibility"] }, cta] },
  careers: { title: "Careers", description: "Careers at PricePredict.", sections: [
    { t: "heroSplit", title: "Build a career at PricePredict", body: "Help make procurement decisions clearer and fairer.", art: "flow", cta: "Introduce yourself", href: "#form" },
    { t: "quad", title: "Our values", items: [["Integrity", "Honest with customers and each other."], ["Curiosity", "Question assumptions."], ["Grit", "Finish hard things."], ["Collaboration", "Best idea wins."]] },
    { t: "heading", title: "Open roles", body: "There are no advertised roles right now. You are welcome to introduce yourself." },
    { t: "form", kind: "contact", title: "Introduce yourself", body: "Tell us what you would like to work on.", points: ["Include a link to your work"] }, cta] },
  contact: { title: "Contact", description: "Contact PricePredict.", sections: [
    { t: "form", kind: "contact", title: "Discover the PricePredict advantage", body: "Ask about the product, plans or your data.", points: ["Predicted prices from your history", "Private supplier quote links", "Plans from $47 a month"] }] },
  press: none("Press & news", "No announcements have been published yet.", "PricePredict news."),
  events: none("Events", "No events are scheduled yet.", "PricePredict events."),
  webinars: none("Webinars", "No webinars have been published yet.", "PricePredict webinars."),
  "analyst-reports": none("Analyst reports", "PricePredict has not yet been covered in analyst reports.", "Analyst coverage."),
  datasheets: { title: "Datasheets", description: "Product summary.", sections: [{ t: "heading", title: "Datasheets" }, { t: "prose", items: [["Product summary", "Price prediction from purchase history, sourcing events, private supplier quote links, counter-offer suggestions, award tracking and savings reporting."], ["Data format", "CSV with item, unit_price, quantity and date (YYYY-MM-DD)."], ["Requirements", "A current web browser. Nothing to install."]] }, cta] },
  "success-stories": { title: "Success stories", description: "Example ways teams use PricePredict.", sections: [
    { t: "heading", title: "How teams can put prediction to work", body: "These are illustrative scenarios, not customer case studies. We will publish real results only with permission." },
    { t: "cards", title: "Across industries", items: [{ eyebrow: "Scenario", title: "Packaging rebuy", art: "bars", body: "A buyer imports a year of carton prices, sets a target and invites three suppliers." }, { eyebrow: "Scenario", title: "MRO tail spend", art: "grid", body: "Drift alerts surface parts that crept above trend." }, { eyebrow: "Scenario", title: "Freight lane review", art: "trend", body: "Each lane is an item; quotes are compared with its predicted rate." }] },
    { t: "stats", items: [["Example", "$500", "saved on 1,000 units awarded $0.50 under prediction"], ["Example", "3", "suppliers compared in one table"], ["Example", "0", "accounts a supplier has to create"]] }, cta] },
  "case-studies": { title: "Case studies", description: "Customer case studies.", sections: [{ t: "heading", title: "Case studies", body: "We have no published customer case studies yet." }, { t: "links", title: "See instead", items: [["Example scenarios", "How teams can use it.", "/success-stories"], ["Blog", "Guides.", "/blog"], ["Pricing science", "The method.", "/pricing-science"]] }, cta] },
  "privacy-policy": { title: "Privacy Policy", description: "How PricePredict handles data.", sections: [{ t: "heading", title: "Privacy Policy" }, { t: "prose", items: [
    ["What we collect", "Your account email, the profile details you enter, the procurement data you add, usage counts, and anything you send through our forms. Suppliers who use a quote link give us a price and lead time."],
    ["How we use it", "To run the service, apply plan limits, respond to you and keep the service secure. We do not sell personal data."],
    ["Who processes it", "Supabase stores data and handles sign-in. Stripe processes payments; we do not receive card numbers. If you request an AI brief, the relevant event figures and supplier name are sent to Google's Gemini service. Our hosting provider serves the application."],
    ["Cookies", "We use cookies needed to keep you signed in. We set no advertising cookies."],
    ["Your choices", "You may ask to access, correct or delete your data through the contact page."]] }] },
  "terms-of-use": { title: "Terms of use", description: "Terms for using PricePredict.", sections: [{ t: "heading", title: "Terms of use" }, { t: "prose", items: [
    ["The service", "PricePredict provides price estimates and sourcing tools. Estimates are based on the data you supply and are not a guarantee, quotation or financial advice."],
    ["Your account", "Keep your credentials secure. You are responsible for activity under your account and for having the right to upload your data."],
    ["Acceptable use", "Do not misuse the service, attempt to access other accounts, or send quote links to people who were not meant to receive them."],
    ["Plans and billing", "Paid plans are billed through Stripe and include a monthly allowance of predictions and AI briefs. Contact us to cancel."],
    ["Liability", "The service is provided as is. To the extent the law allows, we are not liable for indirect loss or for decisions made using estimates."],
    ["Changes", "We may update these terms and will publish the current version here."]] }] },
};
