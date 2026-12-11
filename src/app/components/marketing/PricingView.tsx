"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Crown, Globe, Megaphone, Rocket, Sparkles } from "lucide-react";
import { CardHeader } from "../CardHeader";
import { Dove } from "../icons/DoveIcons";
import { PLANS, formatPlanPrice, type Plan } from "../../lib/plans";
import { CtaPanel, Glow, MarketingPage, PageHero, Section, SectionTitle, SignupButton, SoonTag, TOUCH, WhatsAppButton } from "./Blocks";

/*
 * /pricing (Step 5D-1). Plan prices come from src/app/lib/plans.ts.
 * Billing isn't live yet: every plan button opens the "Join early access" sign-up.
 */

const PLAN_ICON = { starter: Rocket, growth: Sparkles, enterprise: Crown } as const;

function PlanCard({ plan }: { plan: Plan }) {
  const Icon = PLAN_ICON[plan.id];
  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl border p-6 sm:p-7 ${
        plan.popular
          ? "border-[#01C4FA]/60 bg-gradient-to-b from-[#0f1f45] via-[#0b1533] to-[#081022] shadow-[0_0_0_1px_rgba(1,196,250,0.25),0_24px_70px_-20px_rgba(1,196,250,0.45)] lg:-my-4 lg:py-11"
          : "lp-card !p-6 sm:!p-7"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#01C4FA] to-[#3b82f6] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#04121f] shadow-[0_0_24px_rgba(1,196,250,0.55)]">
          Most popular
        </span>
      )}
      <CardHeader as="h3" size="large" icon={Icon} title={plan.name} subtitle={plan.tagline} />
      <p className="mt-2 flex items-baseline gap-1.5">
        <span className="text-4xl font-black tracking-tight text-white sm:text-[44px]">{formatPlanPrice(plan.price)}</span>
        <span className="text-sm font-medium text-slate-400">/month</span>
      </p>
      <ul className="mt-6 flex-1 space-y-3 border-t border-white/[0.08] pt-6">
        {plan.features.map((f) => (
          <li key={f.text} className="flex items-start gap-2.5 text-[15px] leading-snug text-slate-200">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#01C4FA]/15 text-[#01C4FA]" aria-hidden="true">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {f.text}
              {f.soon && <SoonTag />}
            </span>
          </li>
        ))}
      </ul>
      <Link
        href="/?signup=1"
        style={{ touchAction: "manipulation" }}
        className={`${TOUCH} mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold transition-all ${
          plan.popular ? "btn-gradient text-white" : "border border-[#01C4FA]/35 bg-[#01C4FA]/[0.06] text-white hover:bg-[#01C4FA]/15"
        }`}
      >
        Join early access <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

const MORE = [
  { icon: Globe, title: "Website Development", text: "Fast, beautiful websites and online stores that turn visitors into buyers.", href: "/services/website-development" },
  { icon: Megaphone, title: "AI Marketing", text: "Content, SEO and ads, created with AI, that bring ready-to-buy customers.", href: "/services/ai-marketing" },
  { icon: Dove, title: "AI Automation", text: "AI agents that handle orders, records and follow-ups, so you don't have to.", href: "/services/ai-automation" },
];

const FAQ = [
  { q: "Can I pay for a plan today?", a: "Not yet. Bombin is in early access and billing isn't live. Join early access and we'll talk with you on WhatsApp before you ever pay anything." },
  { q: "Are the prices in Naira?", a: "Yes. Every price on this page is in Naira (₦), per month." },
  { q: "What does “Coming soon” mean on a plan?", a: "Those apps (Instagram, TikTok and Messenger) are still being built. They'll be part of the plan when they launch. Until then, you get everything that's already working." },
  { q: "Can I change plans later?", a: "Yes. As your business grows, you'll be able to move to a bigger plan, or a smaller one if you need to." },
  { q: "How do websites, marketing and automation work?", a: "They're separate services with their own prices. Use the price calculator on each service page to see your estimate. We confirm the final price on WhatsApp before any payment." },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQ.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`lp-card !p-0 ${isOpen ? "!border-[#01C4FA]/50 shadow-[0_0_30px_rgba(1,196,250,0.12)]" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`pfaq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                style={{ touchAction: "manipulation" }}
                className={`${TOUCH} flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-white`}
              >
                {f.q}
                <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#01C4FA]" : "text-white/40"}`} aria-hidden="true" />
              </button>
            </h3>
            {isOpen && (
              <p id={`pfaq-${i}`} className="mx-5 border-t border-white/[0.08] pb-5 pt-4 text-sm leading-relaxed text-slate-300">{f.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function PricingView() {
  return (
    <MarketingPage>
      <PageHero
        eyebrow="Pricing"
        title={<>Simple plans. A sales team that <Glow>never sleeps</Glow>.</>}
        sub="Pick the plan that fits your business today and grow into the next one. All prices are in Naira, per month."
      />

      <div className="lp-dark relative -mt-6 px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-stretch gap-6 pt-4 md:grid-cols-3 lg:gap-5">
          {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-400">
          Billing isn&apos;t live yet. Join early access and we&apos;ll help you choose the right plan on WhatsApp.
        </p>
      </div>

      <Section tone="white">
        <SectionTitle kicker="Services" title={<>More ways Bombin <span className="lp-grad-light">grows your business</span></>} sub="Need a website, marketing or automation? Get an instant estimate on each service page." />
        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {MORE.map((m) => (
            <div key={m.title} className="lp-card-light">
              <CardHeader as="h3" size="large" icon={m.icon} title={m.title} />
              <p className="text-sm leading-relaxed text-[#4A5378]">{m.text}</p>
              <Link href={m.href} style={{ touchAction: "manipulation" }} className={`${TOUCH} mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-semibold text-[#0A6E96] hover:underline`}>
                Get your price <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <SectionTitle kicker="Pricing questions" title="Straight answers" />
        <Faq />
      </Section>

      <CtaPanel title="Start selling while you sleep" text="Join early access today. We'll help you set up your AI sales assistant on WhatsApp.">
        <SignupButton />
        <WhatsAppButton />
      </CtaPanel>
    </MarketingPage>
  );
}
