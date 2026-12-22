// Deterministic price model: recency-weighted linear trend over purchase history.
export type Observation = { unit_price: number; quantity: number; purchased_on: string };
export type Prediction = { price: number; low: number; high: number; confidence: "low" | "medium" | "high"; n: number };

const DAY = 86_400_000;
const round = (v: number) => Math.round(v * 10_000) / 10_000;

export function predict(history: Observation[], asOf = new Date()): Prediction | null {
  const rows = history.filter((r) => Number(r.unit_price) > 0);
  if (rows.length < 2) return null;
  const pts = rows.map((r) => {
    const x = (Date.parse(r.purchased_on) - asOf.getTime()) / DAY;
    return { x, y: Number(r.unit_price), w: Math.pow(0.5, Math.max(0, -x) / 180) }; // 180-day half-life
  });
  const W = pts.reduce((s, p) => s + p.w, 0);
  const mx = pts.reduce((s, p) => s + p.w * p.x, 0) / W;
  const my = pts.reduce((s, p) => s + p.w * p.y, 0) / W;
  const sxx = pts.reduce((s, p) => s + p.w * (p.x - mx) ** 2, 0);
  const sxy = pts.reduce((s, p) => s + p.w * (p.x - mx) * (p.y - my), 0);
  const span = Math.max(...pts.map((p) => p.x)) - Math.min(...pts.map((p) => p.x));
  // A trend needs at least a month of history, otherwise use the weighted mean.
  const slope = span >= 30 && sxx > 0 ? sxy / sxx : 0;
  const raw = my + slope * (0 - mx);
  // Never extrapolate far outside what has actually been paid.
  const ys = pts.map((p) => p.y);
  const price = Math.min(Math.max(raw, Math.min(...ys) * 0.85), Math.max(...ys) * 1.15);
  const sd = Math.sqrt(pts.reduce((s, p) => s + p.w * (p.y - (my + slope * (p.x - mx))) ** 2, 0) / W);
  const spread = Math.max(sd, price * 0.02);
  const cv = sd / price;
  const confidence = rows.length >= 8 && cv < 0.08 ? "high" : rows.length >= 4 && cv < 0.15 ? "medium" : "low";
  return { price: round(price), low: round(Math.max(0, price - spread)), high: round(price + spread), confidence, n: rows.length };
}

/** Suggested counter-offer for a quote, given the predicted price range. */
export function counterOffer(quote: number, p: { price: number; low: number }): number | null {
  if (quote <= p.price) return null; // already at or under target: accept
  return round(Math.max(p.low, p.price - (quote - p.price) * 0.25));
}

export const savings = (baseline: number, awarded: number, qty: number) => Math.round((baseline - awarded) * qty * 100) / 100;

/** CSV lines: item,unit_price,quantity,date(YYYY-MM-DD). Header optional. */
export function parsePriceCsv(text: string) {
  const out: { item: string; unit_price: number; quantity: number; purchased_on: string }[] = [];
  const errors: string[] = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim() || (i === 0 && /price/i.test(line))) return;
    const cells = (line.match(/("([^"]|"")*"|[^,]*)(,|$)/g) ?? []).map((c) =>
      c.replace(/,$/, "").trim().replace(/^"(.*)"$/, "$1").replace(/""/g, '"'));
    const [item, price, qty, date] = cells;
    const unit_price = Number(price), quantity = Number(qty || 1);
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") && !Number.isNaN(Date.parse(date)) &&
      new Date(date).toISOString().startsWith(date);
    if (!item || item.length > 200 || !(unit_price > 0) || !(quantity > 0) || !validDate) errors.push(`Line ${i + 1}`);
    else out.push({ item, unit_price, quantity, purchased_on: date });
  });
  return { rows: out, errors };
}

/** True when the latest purchase is over 5% above what the earlier purchases predicted for that day. */
export function drifted(history: Observation[]): boolean {
  const [latest, ...earlier] = [...history].sort((a, b) => b.purchased_on.localeCompare(a.purchased_on));
  const p = latest && predict(earlier, new Date(latest.purchased_on));
  return Boolean(p && Number(latest.unit_price) > p.price * 1.05);
}
