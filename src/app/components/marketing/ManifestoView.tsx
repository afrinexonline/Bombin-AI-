"use client";

import { Glow, MarketingPage, PageHero, Section, SignupButton, WhatsAppButton, CtaPanel } from "./Blocks";

/*
 * /manifesto (Step 5D-1). What Bombin AI believes. Bold and inspiring, no invented facts.
 */

export const BELIEFS = [
  { title: "Every small business deserves a sales team that never sleeps.", text: "Customers shop at midnight, on lunch breaks and on the bus home. No business should lose a sale just because its owner needed to rest." },
  { title: "Speed is respect.", text: "When a customer asks, they deserve an answer now, not tomorrow. A fast, clear reply says: we value you." },
  { title: "Speak the customer's language.", text: "English, Pidgin, and the way people really talk. Great selling feels like a conversation with someone who understands you." },
  { title: "AI should give people time back, not take their place.", text: "Our AI handles the repetitive work so owners can focus on products, people and growth. When a chat needs a human, it hands over." },
  { title: "Honest selling wins.", text: "No tricks, no pressure, no fake urgency. Clear prices, clear answers and follow-ups that feel helpful, never pushy." },
  { title: "Big-company tools belong to everyone.", text: "The vendor with one phone deserves the same power as a company with a call centre." },
  { title: "Built here, for the world.", text: "We start in Nigeria, grow across Africa, and build for every online business, everywhere." },
  { title: "Small steps, big growth.", text: "Start with one assistant. Add more as you grow. Every reply, every follow-up and every sale adds up." },
];

export default function ManifestoView() {
  return (
    <MarketingPage>
      <PageHero
        eyebrow="Our Manifesto"
        title={<>Every small business deserves a sales team that <Glow>never sleeps</Glow>.</>}
        sub="This is what we believe, and why we build Bombin AI."
      />

      <Section tone="white">
        <ol className="mx-auto max-w-3xl">
          {BELIEFS.map((b, i) => (
            <li key={b.title} className="group relative flex gap-5 border-b border-[#233067]/10 py-8 first:pt-0 last:border-b-0 sm:gap-8">
              <span className="w-12 shrink-0 bg-gradient-to-b from-[#01C4FA] to-[#233067] bg-clip-text text-4xl font-black leading-none text-transparent sm:w-16 sm:text-5xl" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-xl font-extrabold leading-snug tracking-tight text-[#141A3A] sm:text-2xl">{b.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-[#4A5378]">{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <CtaPanel title="We're just getting started" text="If you believe this too, build with us. Join early access and help shape the future of selling.">
        <SignupButton />
        <WhatsAppButton />
      </CtaPanel>
    </MarketingPage>
  );
}
