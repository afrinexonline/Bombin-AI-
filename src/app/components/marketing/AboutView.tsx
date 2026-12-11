"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Earth, Globe, Languages, MapPin, Megaphone, MessageCircle, Sprout, Store } from "lucide-react";
import { CardHeader } from "../CardHeader";
import { Dove } from "../icons/DoveIcons";
import { CtaPanel, Glow, MarketingPage, PageHero, Section, SectionTitle, SignupButton, SoonTag, TOUCH, WhatsAppButton } from "./Blocks";

/*
 * /about (Step 5D-1). Facts only: BOMBIN AI LTD, CAC-registered Nigerian company; AI sales
 * assistants and AI services; Nigeria → Africa → the world; English and Pidgin.
 * No invented numbers, customers or awards.
 */

const BUILD = [
  { icon: MessageCircle, title: "AI sales assistant", text: "Replies, persuades and follows up with buyers until they pay. Live on WhatsApp in early access.", soon: "Instagram, TikTok and Messenger" },
  { icon: Globe, title: "Website Development", text: "Fast, beautiful websites and online stores that turn visitors into buyers.", href: "/services/website-development" },
  { icon: Megaphone, title: "AI Marketing", text: "Content, SEO and ads created with AI to bring ready-to-buy customers.", href: "/services/ai-marketing" },
  { icon: Dove, title: "AI Automation", text: "AI agents that handle the busywork behind every sale.", href: "/services/ai-automation" },
];

const DIFFERENT = [
  { icon: Languages, title: "Speaks like your customers", text: "Our AI speaks English and Pidgin, and understands how local buyers ask, bargain and decide." },
  { icon: Store, title: "Built for local business", text: "Prices in Naira, delivery questions, “last price” and all: designed around how people really buy here." },
  { icon: Sprout, title: "Grows with you", text: "Start with one WhatsApp assistant. Add more apps and services as your business grows." },
];

const ROAD = [
  { icon: MapPin, title: "Nigeria first", text: "We're starting at home, with the vendors, creators and online stores we know best." },
  { icon: Earth, title: "Then Africa", text: "Bringing AI selling to businesses across the continent, in the way their customers speak." },
  { icon: Globe, title: "Then the world", text: "A sales team that never sleeps, for every online business, everywhere." },
];

export default function AboutView() {
  return (
    <MarketingPage>
      <PageHero
        eyebrow="About Bombin AI"
        title={<>We&apos;re building the AI sales team every online business <Glow>deserves</Glow>.</>}
        sub="BOMBIN AI LTD is a CAC-registered Nigerian company. We build AI sales assistants and AI services that help online businesses reply faster, sell more and grow: starting in Nigeria, then Africa, then the world."
      >
        <SignupButton />
        <Link href="/manifesto" style={{ touchAction: "manipulation" }} className={`${TOUCH} inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-base font-bold text-white backdrop-blur-md transition-colors hover:border-[#01C4FA]/40`}>
          Read our Manifesto <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-cyan">Why we exist</p>
          <h2 className="text-center text-3xl font-extrabold leading-tight tracking-tight text-[#141A3A] sm:text-4xl">Good businesses lose sales they should have won</h2>
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-[#3A4366]">
            <p>
              Every day, online businesses miss sales. Not because their products are wrong, but because a buyer messaged at midnight, asked
              “last price?” one time too many, or went quiet and never heard back.
            </p>
            <p>
              We started Bombin AI to change that. We believe every business, from the vendor with one phone to the growing online store, should be
              able to answer every customer instantly, in the way that customer actually speaks, without hiring a call centre.
            </p>
            <p className="font-semibold text-[#141A3A]">So we&apos;re building AI that sells like your best salesperson: fast, friendly, patient and always awake.</p>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <SectionTitle kicker="What we build" title={<>Four ways we help you <Glow>sell more</Glow></>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {BUILD.map((b) => (
            <div key={b.title} className="lp-card">
              <CardHeader as="h3" size="large" icon={b.icon} title={b.title} />
              <p className="text-sm leading-relaxed text-slate-400">{b.text}</p>
              {b.soon && (
                <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                  {b.soon} <SoonTag />
                </p>
              )}
              {b.href && (
                <Link href={b.href} style={{ touchAction: "manipulation" }} className={`${TOUCH} mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-semibold text-[#01C4FA] hover:underline`}>
                  Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionTitle kicker="What makes us different" title={<>AI that understands <span className="lp-grad-light">local buyers</span></>} />
        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {DIFFERENT.map((d) => (
            <div key={d.title} className="lp-card-light">
              <CardHeader as="h3" size="large" icon={d.icon} title={d.title} />
              <p className="text-sm leading-relaxed text-[#4A5378]">{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <SectionTitle kicker="Where we're going" title={<>Nigeria. Africa. <Glow>The world.</Glow></>} />
        <ol className="relative grid gap-4 md:grid-cols-3 lg:gap-5">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[38px] z-0 hidden h-[2px] bg-gradient-to-r from-[#01C4FA] via-[#01C4FA]/50 to-[#01C4FA]/10 md:block" aria-hidden="true" />
          {ROAD.map((r, i) => (
            <li key={r.title} className="lp-card relative z-10 items-center text-center">
              <span className="dash-icon-box mb-4 h-12 w-12" aria-hidden="true">
                <r.icon className="h-6 w-6 text-cyan" />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9BE9FF]">Stage {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.text}</p>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-14 flex max-w-xl items-center gap-4 rounded-2xl border border-[#01C4FA]/20 bg-[#01C4FA]/[0.05] p-5">
          <span className="dash-icon-box h-11 w-11" aria-hidden="true">
            <BadgeCheck className="h-5 w-5 text-cyan" />
          </span>
          <div>
            <p className="font-bold text-white">BOMBIN AI LTD</p>
            <p className="text-sm text-slate-400">Registered with the Corporate Affairs Commission (CAC), Nigeria.</p>
          </div>
        </div>
      </Section>

      <CtaPanel title="Build with us" text="Join early access and be one of the first businesses to sell with Bombin AI.">
        <SignupButton />
        <WhatsAppButton />
      </CtaPanel>
    </MarketingPage>
  );
}
