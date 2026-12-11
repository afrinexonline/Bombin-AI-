"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BellRing } from "lucide-react";
import { CardHeader } from "../CardHeader";
import WhatsAppSimulator from "../site/WhatsAppSimulator";
import WaitlistDialog from "../site/WaitlistDialog";
import { PRODUCTS } from "../site/navData";
import type { WaitlistChoice } from "../../lib/waitlist";
import FlowDemo from "./FlowDemo";
import { CtaPanel, Glow, LiveTag, MarketingPage, PageHero, Section, SectionTitle, SignupButton, SoonTag, TOUCH, WaitlistButton, WhatsAppButton } from "./Blocks";
import { solutionBySlug, type ProductKey } from "./solutions";

/*
 * One Solutions page (Step 5D-1): hero, the problem, how Bombin solves it (steps + flow
 * picture), the Bombin products that help, and a call to action.
 * Rhythm: dark hero → white problem → dark steps + flow → white products → dark CTA.
 */

const PRODUCT_BY_KEY: Record<ProductKey, string> = {
  whatsapp: "WhatsApp AI Assistant",
  instagram: "Instagram DMs & Comments",
  tiktok: "TikTok",
  messenger: "Messenger",
  website: "Website Development",
  marketing: "AI Marketing",
  automation: "AI Automation",
};

function ProductCard({ k, why, onWaitlist }: { k: ProductKey; why: string; onWaitlist: (c: WaitlistChoice) => void }) {
  const p = PRODUCTS.find((x) => x.label === PRODUCT_BY_KEY[k])!;
  const action = p.waitlist ? (
    <button type="button" onClick={() => onWaitlist(p.waitlist!)} aria-haspopup="dialog" style={{ touchAction: "manipulation" }} className={`${TOUCH} mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-semibold text-[#0A6E96] hover:underline`}>
      <BellRing className="h-4 w-4" aria-hidden="true" /> Join the waitlist
    </button>
  ) : (
    <Link href={p.href!} style={{ touchAction: "manipulation" }} className={`${TOUCH} mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-semibold text-[#0A6E96] hover:underline`}>
      {k === "whatsapp" ? "See how it works" : "Get your price"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
  return (
    <div className="lp-card-light">
      <CardHeader as="h3" size="large" icon={p.icon} title={p.label} action={p.soon ? <SoonTag light /> : undefined} />
      <p className="text-sm leading-relaxed text-[#4A5378]">{why}</p>
      {action}
    </div>
  );
}

export default function SolutionView({ slug }: { slug: string }) {
  const s = solutionBySlug(slug)!;
  const [waitlist, setWaitlist] = useState<WaitlistChoice | null>(null);
  const soon = s.status === "soon";

  const mainButtons = soon ? (
    <>
      <WaitlistButton initial="instagram">Join the waitlist</WaitlistButton>
      <WhatsAppButton />
    </>
  ) : (
    <>
      <SignupButton />
      <WhatsAppButton />
    </>
  );

  return (
    <MarketingPage>
      <PageHero
        eyebrow={s.eyebrow}
        icon={s.icon}
        tag={s.status === "soon" ? <SoonTag /> : s.status === "live" ? <LiveTag /> : undefined}
        title={<>{s.title[0]}<Glow>{s.title[1]}</Glow>{s.title[2]}</>}
        sub={s.sub}
      >
        {mainButtons}
      </PageHero>

      {/* The problem */}
      <Section tone="white">
        <SectionTitle kicker={s.problemKicker} title={s.problemTitle} />
        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {s.problems.map((p) => (
            <div key={p.title} className="lp-card-light">
              <CardHeader as="h3" size="large" icon={p.icon} title={p.title} />
              <p className="text-sm leading-relaxed text-[#4A5378]">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How Bombin solves it */}
      <Section tone="dark">
        <SectionTitle
          kicker={soon ? <>How it will work · <span className="text-[#9BE9FF]">Coming soon</span></> : "How Bombin solves it"}
          title={s.stepsTitle}
          sub={s.stepsSub}
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {s.steps.map((st, i) => (
            <li key={st.title} className="lp-card">
              <CardHeader as="h3" size="large" icon={st.icon} title={st.title} subtitle={`Step ${i + 1}`} />
              <p className="text-sm leading-relaxed text-slate-400">{st.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <FlowDemo steps={s.flow} label={s.flowLabel} soon={s.flowSoon} />
        </div>
        {s.simulator && (
          <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <LiveTag />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Watch it close a sale</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">A buyer asks the price, pushes back on cost and delivery, and the AI answers in a mix of English and Pidgin until the buyer is ready to pay.</p>
            </div>
            <div className="flex justify-center">
              <WhatsAppSimulator />
            </div>
          </div>
        )}
      </Section>

      {/* Products that help */}
      <Section tone="white">
        <SectionTitle kicker="Built with Bombin" title={<>The Bombin products that <span className="lp-grad-light">help</span></>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {s.products.map((p) => (
            <ProductCard key={p.key} k={p.key} why={p.why} onWaitlist={setWaitlist} />
          ))}
        </div>
      </Section>

      <CtaPanel title={s.ctaTitle} text={s.ctaText}>
        {mainButtons}
      </CtaPanel>

      {waitlist && <WaitlistDialog initial={waitlist} tone="dark" onClose={() => setWaitlist(null)} />}
    </MarketingPage>
  );
}
