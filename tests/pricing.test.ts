/*
 * Price tests for src/app/lib/pricing.ts (Step 4A, updated in Step 5D-3:
 * adjustments apply only to the "build" part and add together).
 * Run with:  npm test
 * Every expected number below is worked out by hand from the price rules.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { quote, cleanChoices, roundPrice, naira, headlinePrice, addAdjustments, DEFAULT_CHOICES } from "../src/app/lib/pricing.ts";

const web = (over: Record<string, unknown> = {}) => quote("website", { ...DEFAULT_CHOICES.website, ...over });
const mkt = (over: Record<string, unknown> = {}) => quote("marketing", { ...DEFAULT_CHOICES.marketing, ...over });
const auto = (over: Record<string, unknown> = {}) => quote("automation", { ...DEFAULT_CHOICES.automation, ...over });

/* ── Helpers ── */

test("naira() adds ₦ and commas", () => {
  assert.equal(naira(1_250_000), "₦1,250,000");
  assert.equal(naira(25_000), "₦25,000");
  assert.equal(naira(0), "₦0");
});

test("roundPrice() rounds to the nearest ₦5,000", () => {
  assert.equal(roundPrice(2_499), 0);
  assert.equal(roundPrice(2_501), 5_000);
  assert.equal(roundPrice(850_500), 850_000);
  assert.equal(roundPrice(297_000), 295_000);
  assert.equal(roundPrice(14_343_750), 14_345_000);
});

test("addAdjustments() adds adjustments instead of multiplying them", () => {
  assert.equal(addAdjustments(1.35, 1.12, 1.25), 1.72); // not 1.89
  assert.equal(addAdjustments(1, 1, 1), 1);
  assert.equal(addAdjustments(1.8, 1.35, 1.3), 2.45);
});

/* ── A. Website ── */

test("website: default shows a price straight away", () => {
  const q = web();
  assert.equal(q.oneTime, 450_000);
  assert.equal(q.monthly, null);
  assert.deepEqual(q.weeks, [2, 4]);
  assert.equal(headlinePrice(q), "₦450,000");
});

test("website: adjustments add together on the website build, then round", () => {
  // 450,000 × (1 + 0.35 + 0.12 + 0.25 = 1.72) = 774,000 → ₦775,000
  const q = web({ design: "premium", testing: "advanced", speed: "fast" });
  assert.equal(q.oneTime, 775_000);
  // Fast = about 30% sooner: 2–4 weeks × 0.7 → 1–3 weeks
  assert.deepEqual(q.weeks, [1, 3]);
});

test("website: extra pages and copywriting per page", () => {
  // 450,000 + 5 extra pages × 35,000 + copywriting 10 × 20,000 = 825,000
  assert.equal(web({ pages: 10 }).oneTime, 625_000);
  assert.equal(web({ pages: 10, content: { copywriting: 1 } }).oneTime, 825_000);
});

test("website: web app screens cost ₦75,000 each", () => {
  assert.equal(web({ type: "webapp", pages: 12 }).oneTime, 2_150_000);
});

test("website: products only count for stores and marketplaces", () => {
  assert.equal(web({ type: "ecommerce", pages: 8, products: "upto500" }).oneTime, 1_150_000);
  assert.equal(web({ products: "over500" }).oneTime, 450_000); // business site: no products card
});

test("website: features with a quantity stepper", () => {
  // 450,000 + payments 150,000 + 3 connections × 200,000 = 1,200,000
  assert.equal(web({ features: { payments: 1, connections: 3 } }).oneTime, 1_200_000);
});

test("website: care plan is a separate monthly line", () => {
  const q = web({ care: "pro" });
  assert.equal(q.oneTime, 450_000);
  assert.equal(q.monthly, 75_000);
});

test("website: features are added at their card price, never adjusted", () => {
  // Premium design: 450,000 × 1.35 = 607,500, + logo 150,000 at card price = 757,500 → ₦760,000
  assert.equal(web({ design: "premium", content: { logo: 1 } }).oneTime, 760_000);
});

test("website: above ₦15,000,000 becomes a custom project", () => {
  const big = { type: "marketplace", pages: 40, design: "luxury", testing: "critical", speed: "express" };
  // (4,500,000 + 25 × 75,000) × (1 + 0.5 + 0.25 + 0.5 = 2.25) = 14,343,750 → ₦14,345,000 (under the maximum)
  assert.equal(web(big).custom, false);
  assert.equal(web(big).oneTime, 14_345_000);
  // + AI chat 350,000 + 3 connections 600,000 → 15,293,750 → custom
  const q = web({ ...big, features: { aichat: 1, connections: 3 } });
  assert.equal(q.custom, true);
  assert.equal(headlinePrice(q), "Custom project: let's talk on WhatsApp");
});

/* ── B. Marketing ── */

test("marketing: default package shows a monthly price", () => {
  const q = mkt();
  assert.equal(q.main, "monthly");
  assert.equal(q.monthly, 180_000);
  assert.equal(q.oneTime, null);
  assert.equal(headlinePrice(q), "₦180,000 / month");
});

test("marketing: video quality only touches videos, monthly gives 10% off extras", () => {
  // 180,000 + (4 × 25,000 × 1.3) × 0.9 = 297,000 → ₦295,000
  assert.equal(mkt({ content: { aiShort: 4 }, quality: "premium" }).monthly, 295_000);
  // graphics are not videos: 180,000 + 10 × 15,000 × 0.9 = 315,000
  assert.equal(mkt({ content: { graphics: 10 }, quality: "cinematic" }).monthly, 315_000);
});

test("marketing: ads setup is a one-time line, platforms are monthly", () => {
  const q = mkt({ services: { ads: 1 } });
  assert.equal(q.monthly, 315_000); // 180,000 + 150,000 × 0.9
  assert.equal(q.oneTime, 100_000);
  assert.ok(q.notes.some((n) => n.includes("Ad budget")));
});

test("marketing: the package price is never changed by complexity or rush", () => {
  assert.equal(mkt({ complexity: "growing", turnaround: "rush" }).monthly, 180_000);
  // Extras are: 10 graphics 150,000 × (1 + 0.2 + 0.3) × 0.9 = 202,500; + 180,000 = 382,500 → ₦385,000
  assert.equal(mkt({ content: { graphics: 10 }, complexity: "growing", turnaround: "rush" }).monthly, 385_000);
});

test("marketing: one-time fees are never adjusted", () => {
  const q = mkt({ services: { ads: 1, strategy: 1 }, complexity: "advanced", turnaround: "rush" });
  assert.equal(q.oneTime, 175_000); // ads setup 100,000 + strategy 75,000, at card price
});

test("marketing: one-time project, and the ₦25,000 minimum", () => {
  const q = mkt({ package: "none", billing: "oneTime", services: { strategy: 1, seo: 2 } });
  assert.equal(q.main, "oneTime");
  assert.equal(q.oneTime, 425_000); // SEO Growth 350,000 + session 75,000
  const empty = mkt({ package: "none", billing: "oneTime" });
  assert.equal(empty.oneTime, 25_000);
  assert.equal(empty.atMinimum, true);
});

test("marketing: a package is always monthly, even if the browser says otherwise", () => {
  assert.equal(cleanChoices("marketing", { package: "premium", billing: "oneTime" }).billing, "monthly");
  assert.equal(headlinePrice(mkt({ package: "premium" })), "from ₦1,000,000 / month");
});

test("marketing: above ₦4,000,000 a month becomes a custom project", () => {
  const q = mkt({ package: "premium", complexity: "advanced", turnaround: "rush", services: { seo: 3, social: 6, broadcast: 10 } });
  assert.equal(q.custom, true);
});

/* ── C. Automation ── */

test("automation: default", () => {
  const q = auto();
  assert.equal(q.oneTime, 4_900_000); // 3,500,000 × 1.4
  assert.deepEqual(q.weeks, [3, 5]);
});

test("automation: extra workflows add price and a week each", () => {
  const q = auto({ workflows: 3 });
  assert.equal(q.oneTime, 6_580_000); // (3,500,000 + 2 × 600,000) × 1.4
  assert.deepEqual(q.weeks, [5, 7]);
});

test("automation: first 2 tools included, tools added at card price", () => {
  // 3,500,000 × 1.4 = 4,900,000, + 2 extra tools 500,000 + 1 custom system 750,000 = 6,150,000
  assert.equal(auto({ tools: { standard: 4, custom: 1 } }).oneTime, 6_150_000);
});

test("automation: priority delivery is sooner", () => {
  // 3–5 weeks × 0.7 → 2–4 weeks; 3,500,000 × (1 + 0.4 + 0.3) = 5,950,000
  const q = auto({ speed: "priority" });
  assert.deepEqual(q.weeks, [2, 4]);
  assert.equal(q.oneTime, 5_950_000);
});

test("automation: never below ₦2,000,000, custom above ₦50,000,000", () => {
  const small = auto({ type: "workflow", smart: "rules" });
  assert.equal(small.oneTime, 2_000_000);
  const huge = auto({ type: "custom", workflows: 20, smart: "critical", volume: "v4", speed: "priority" });
  assert.equal(huge.custom, true); // (15,000,000 + 19 × 600,000) × (1 + 0.8 + 0.4 + 0.3) = 66,000,000
});

test("automation: care plan is monthly", () => {
  assert.equal(auto({ care: "growth" }).monthly, 400_000);
});

/* ── Step 5D-3: the founder's four examples ── */

test("example: e-commerce website, Premium, Advanced testing, Fast → ₦2,750,000", () => {
  // build (850,000 + 2 × 35,000) × 1.72 = 1,582,400
  // + payments 150,000 + logins 250,000 + admin 300,000 + logo 150,000 + SEO 120,000 + copywriting 10 × 20,000
  // = 2,752,400 → ₦2,750,000
  const q = web({ type: "ecommerce", pages: 10, design: "premium", features: { payments: 1, accounts: 1, admin: 1 }, content: { logo: 1, seo: 1, copywriting: 1 }, testing: "advanced", speed: "fast" });
  assert.equal(q.oneTime, 2_750_000);
  assert.equal(q.custom, false);
});

test("example: Growth marketing + 2 AI videos, Growing brand, Rush → ₦520,000 / month", () => {
  // 450,000 + 2 × 25,000 × (1 + 0 + 0.2 + 0.3) × 0.9 = 517,500 → ₦520,000
  const q = mkt({ package: "growth", content: { aiShort: 2 }, quality: "standard", complexity: "growing", turnaround: "rush" });
  assert.equal(q.monthly, 520_000);
  assert.equal(headlinePrice(q), "₦520,000 / month");
});

test("example: support AI agent, 3 workflows, 4 tools, training → ₦8,085,000", () => {
  // (3,500,000 + 2 × 600,000) × (1 + 0.4 + 0.15) = 7,285,000, + 2 tools 500,000 + training 300,000
  const q = auto({ type: "support", workflows: 3, tools: { standard: 4, custom: 0 }, smart: "ai", volume: "v2", security: {}, training: { session: 1 }, speed: "standard" });
  assert.equal(q.oneTime, 8_085_000);
});

test("example: custom AI platform, Mission-critical, Priority → ₦46,430,000 (no longer custom)", () => {
  // (15,000,000 + 4 × 600,000) × (1 + 0.8 + 0.35 + 0.3) = 42,630,000
  // + 4 tools 1,000,000 + sensitive data 1,000,000 + security review 1,500,000 + training 300,000
  const q = auto({ type: "custom", workflows: 5, tools: { standard: 6, custom: 0 }, security: { sensitive: 1, review: 1 }, training: { session: 1 }, smart: "critical", volume: "v3", speed: "priority" });
  assert.equal(q.oneTime, 46_430_000);
  assert.equal(q.custom, false);
});

/* ── Safety: the server cleans whatever the browser sends ── */

test("cleanChoices() keeps numbers in range and ignores unknown values", () => {
  const c = cleanChoices("website", { type: "spaceship", pages: 999, features: { payments: 5, hack: 3, blog: -2 } });
  assert.equal(c.type, "business");
  assert.equal(c.pages, 60);
  assert.deepEqual(c.features, { payments: 1 });
  assert.equal(quote("website", "nonsense").oneTime, 450_000);
});
