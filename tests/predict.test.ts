import { test } from "node:test";
import assert from "node:assert/strict";
import { predict, counterOffer, savings, parsePriceCsv, drifted } from "../lib/predict.ts";

const asOf = new Date("2026-12-01");
const h = (p: number, d: string) => ({ unit_price: p, quantity: 1, purchased_on: d });

test("needs two observations", () => assert.equal(predict([h(10, "2026-01-01")], asOf), null));
test("flat history predicts the same price", () =>
  assert.equal(predict([h(10, "2026-06-01"), h(10, "2026-09-01")], asOf)!.price, 10));
test("rising history predicts above the last price, capped at +15%", () => {
  const p = predict([h(10, "2026-03-01"), h(11, "2026-06-01"), h(12, "2026-09-01")], asOf)!;
  assert.ok(p.price > 12 && p.price <= 13.8);
  assert.ok(p.low < p.price && p.high > p.price);
});
test("counter offer only above target", () => {
  assert.equal(counterOffer(9, { price: 10, low: 9.5 }), null);
  assert.equal(counterOffer(12, { price: 10, low: 9 }), 9.5);
});
test("savings", () => assert.equal(savings(10, 9.5, 100), 50));
test("csv parsing rejects bad rows", () => {
  const r = parsePriceCsv('item,unit_price,quantity,date\n"Bolt, M8",0.12,500,2026-02-01\nNut,x,1,2026-02-01\nNut,1,1,2026-02-31');
  assert.equal(r.rows.length, 1);
  assert.equal(r.rows[0].item, "Bolt, M8");
  assert.equal(r.errors.length, 2);
});

test("drift compares the latest price with earlier purchases", () => {
  const flat = [h(10, "2026-01-01"), h(10, "2026-03-01"), h(10, "2026-05-01")];
  assert.equal(drifted([...flat, h(14, "2026-11-30")]), true);
  assert.equal(drifted([...flat, h(10.2, "2026-11-30")]), false);
});
