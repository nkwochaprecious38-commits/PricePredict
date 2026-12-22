// Allowances are duplicated in ppx_consume() (supabase/migrations/001_init.sql).
export const FREE_LIMIT = 5;
export const PLANS = [
  { id: "starter", name: "Starter", price: 47, limit: 50, link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
    blurb: "For a buyer putting price predictions to work on everyday purchases." },
  { id: "growth", name: "Growth", price: 57, limit: 200, link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
    blurb: "For procurement teams running sourcing events every week." },
  { id: "scale", name: "Scale", price: 97, limit: 1000, link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
    blurb: "For high-volume sourcing across many categories and suppliers." },
] as const;
export const planFor = (id?: string | null) => PLANS.find((p) => p.id === id);
