import Link from "next/link";
import { Footer, Header } from "@/components/site";
import { Render } from "@/components/sections";
import { Art } from "@/components/art";
import type { Section } from "@/lib/content/types";

const CATEGORIES = ["Direct materials", "Packaging", "Freight", "MRO", "IT hardware", "Facilities", "Professional services", "Chemicals"];

const SECTIONS: Section[] = [
  { t: "stats", items: [["Speed", "2 prices", "are enough for a first prediction from your own history"], ["Participation", "0 logins", "for suppliers to submit or revise a quote"], ["Clarity", "1 table", "to compare every quote with the target"]] },
  { t: "cards", title: "The predictive advantage", cta: ["/platform-overview", "Discover predictive procurement"], items: [
    { eyebrow: "Time to value", title: "", art: "trend", body: "Upload a CSV and get your first target price the same day. No implementation project." },
    { eyebrow: "Scale across categories", title: "", art: "radial", body: "Use one method for materials, services and tail spend, without rebuilding spreadsheets." },
    { eyebrow: "Margin impact", title: "", art: "grid", body: "Set the price expectation before quotes arrive and record what each award saved." }] },
  { t: "intelligence", eyebrow: "Practical AI for procurement", title: "Powered by PricePredict intelligence", body: "Prices are calculated by transparent maths. AI is used where words help: talking points and draft emails that you review." },
  { t: "tabs", title: "Platform overview", cta: ["/platform-overview", "Explore the platform"], items: [
    ["Optimize spend", "Target prices and ranges are built from your purchase history before suppliers quote.", "bars"],
    ["Procure competitively", "Compare every quote against the target and counter with a calculated figure.", "flow"],
    ["Collaborate with suppliers", "Private quote links and rank feedback keep events moving.", "orbit"]] },
  { t: "rows", title: "Built for every seat at the table", items: [
    ["Executives", "See savings measured against a price fixed before negotiation began.", "/executives"],
    ["Procurement & supply chain leaders", "Cover more spend without adding manual work.", "/procurement-supply-chain-leaders"],
    ["Suppliers", "Quote in a minute, see where you stand and revise while the event is open.", "/suppliers"]] },
  { t: "stories", title: "Success stories", items: [
    ["A packaging rebuy (illustrative)", "A buyer expects $0.82 a carton, invites three suppliers and awards at $0.79. On 40,000 cartons that is $1,200 under prediction."],
    ["Catching a creeping part price (illustrative)", "A maintenance part drifts more than 5% above trend. The dashboard flags it and a fresh event puts it back into competition."],
    ["A freight lane review (illustrative)", "Each lane is tracked as an item, so every new rate is judged against what that lane has cost before."]] },
  { t: "badges" },
  { t: "cta" },
];

export default function Home() {
  return (<>
    <Header />
    <main>
      <section className="wrap rise pt-6">
        <h1 className="text-[40px] leading-[1.1]">Amplify your buying power.<br />Predict the price first.</h1>
        <p className="mt-4 text-lg text-muted">Predictive procurement that tells you what to pay before suppliers tell you what they charge.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/signup" className="btn !py-3">Get started →</Link>
          <Link href="/login" className="btn-alt !py-3">Sign in →</Link>
        </div>
        <div className="relative mt-7 overflow-hidden rounded">
          <Art kind="scene" seed={2} className="h-72 w-full md:h-[580px]" />
          <div className="absolute inset-0 grid place-content-center px-4 text-center text-white">
            <p className="text-xs uppercase tracking-wider">Predictive procurement</p>
            <p className="mt-3 text-3xl md:text-[46px] md:leading-[56px]">Know your number before the quote.</p>
          </div>
        </div>
      </section>
      <section className="overflow-hidden py-6">
        <p className="text-center text-xs font-medium uppercase tracking-wider">Built for the categories you buy</p>
        <div className="marquee mt-6 flex w-max" aria-hidden="true">
          {[...CATEGORIES, ...CATEGORIES].map((c, i) => <span key={i} className="px-10 text-xl font-semibold whitespace-nowrap text-muted/60">{c}</span>)}
        </div>
        <p className="sr-only">{CATEGORIES.join(", ")}</p>
      </section>
      {SECTIONS.map((s, i) => <Render key={i} s={s} i={i} />)}
    </main>
    <Footer />
  </>);
}
