/*
 * Monthly plan prices for the Pricing page (Step 5D-1). EDIT PRICES HERE.
 * Amounts are whole Naira per month. (The service calculators use src/app/lib/pricing.ts.)
 * Billing isn't live yet: every plan button opens "Join early access" sign-up.
 */

export interface PlanFeature {
  text: string;
  /** Shows a "Coming soon" tag next to the feature. */
  soon?: boolean;
}

export interface Plan {
  id: "starter" | "growth" | "enterprise";
  name: string;
  /** Naira per month. */
  price: number;
  tagline: string;
  features: PlanFeature[];
  /** Highlighted card with the "Most popular" badge. */
  popular?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 14_700,
    tagline: "Your first AI salesperson on WhatsApp.",
    features: [
      { text: "WhatsApp AI sales assistant" },
      { text: "AI replies in English and Pidgin" },
      { text: "Follow-ups" },
      { text: "Hot-lead alerts" },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: 54_060,
    tagline: "Sell on every app your customers use.",
    popular: true,
    features: [
      { text: "Everything in Starter" },
      { text: "Instagram DMs & comments", soon: true },
      { text: "TikTok", soon: true },
      { text: "Messenger", soon: true },
      { text: "More chats" },
      { text: "Deal pipeline" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 250_000,
    tagline: "A complete AI sales team, built around you.",
    features: [
      { text: "All 4 apps: WhatsApp AI sales assistant" },
      { text: "plus Instagram, TikTok and Messenger", soon: true },
      { text: "Custom automations" },
      { text: "Dedicated support" },
      { text: "Custom setup" },
    ],
  },
];

/** ₦14,700 */
export const formatPlanPrice = (n: number) => `₦${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
