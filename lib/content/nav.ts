export type Link = [href: string, label: string];
export const NAV: { label: string; href?: string; items?: Link[] }[] = [
  { label: "Platform", items: [["/platform-overview","Platform overview"],["/predictive-sourcing","Predictive sourcing"],["/continuous-procurement","Continuous procurement"],["/pricing-science","Pricing science"],["/integrations","Integrations"],["/security-compliance","Security & compliance"]] },
  { label: "Solutions", items: [["/executives","Executives"],["/procurement-supply-chain-leaders","Procurement & supply chain leaders"],["/spend-optimization","Spend optimization"],["/competitive-sourcing","Competitive sourcing"],["/supplier-collaboration","Supplier collaboration"],["/spend-categories","Spend categories"]] },
  { label: "Industries", items: [["/manufacturing","Manufacturing"],["/automotive","Automotive"],["/life-sciences-pharma","Life sciences & pharma"],["/transportation-logistics","Transportation & logistics"],["/cpg","CPG"],["/oil-gas-energy","Oil, gas & energy"]] },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Partners", href: "/partners" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Resources", items: [["/resources","Resource center"],["/blog","Blog"],["/glossary","Glossary"],["/case-studies","Case studies"],["/datasheets","Datasheets"],["/webinars","Webinars"],["/events","Events"],["/analyst-reports","Analyst reports"]] },
  { label: "Pricing", href: "/pricing" },
];
export const FOOTER: { title: string; links: Link[] }[] = [
  { title: "Platform", links: NAV[0].items! },
  { title: "Solutions", links: NAV[1].items! },
  { title: "Resources", links: [["/resources","Resource center"],["/success-stories","Success stories"],["/blog","Blog"],["/analyst-reports","Analyst reports"],["/events","Events"],["/glossary","Glossary"]] },
  { title: "Company", links: [["/partners","Partners"],["/about","About us"],["/leadership","Leadership"],["/careers","Careers"],["/press","Press & news"],["/security-compliance","Trust center"],["/contact","Contact"]] },
];
