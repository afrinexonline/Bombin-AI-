"use client";

import Link from "next/link";
import { ArrowRight, CircleDollarSign, Flame, Info } from "lucide-react";
import { COMING_SOON, type ComingSoonSlug } from "./comingSoonData";
import { CardHeader } from "../CardHeader";
import { Dove } from "../icons/DoveIcons";
import { Glow, MarketingPage, SoonTag, TOUCH, WhatsAppButton } from "./Blocks";

/*
 * Premium "Coming soon" pages for Resources (Step 5D-1): one-line promise + "WhatsApp us".
 */


const WHILE = [
  { icon: Dove, title: "Sale closer", text: "See how Bombin closes sales on WhatsApp today.", href: "/solutions/sale-closer" },
  { icon: CircleDollarSign, title: "Pricing", text: "Simple monthly plans in Naira.", href: "/pricing" },
  { icon: Info, title: "About", text: "Who we are and where we're going.", href: "/about" },
  { icon: Flame, title: "Manifesto", text: "What we believe about selling.", href: "/manifesto" },
];

export default function ComingSoonView({ slug }: { slug: ComingSoonSlug }) {
  const p = COMING_SOON[slug];
  const Icon = p.icon;
  return (
    <MarketingPage>
      <section className="lp-dark relative overflow-hidden px-5 pb-20 pt-20 sm:px-8 sm:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-10 z-0 h-[460px] w-[460px] max-w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(1,196,250,0.22),transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-24 z-0 h-64 w-64 -translate-x-1/2 rounded-full border border-[#01C4FA]/15 motion-safe:animate-[soon-ring_6s_ease-in-out_infinite]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <span className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#01C4FA]/35 bg-gradient-to-br from-[#01C4FA]/20 to-[#233067]/40 text-[#01C4FA] shadow-[0_0_50px_rgba(1,196,250,0.35)]" aria-hidden="true">
            <Icon className="h-9 w-9" />
          </span>
          <SoonTag />
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
            <Glow>{p.title}</Glow>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{p.promise}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton />
            <Link href="/" style={{ touchAction: "manipulation" }} className={`${TOUCH} inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-base font-bold text-white backdrop-blur-md transition-colors hover:border-[#01C4FA]/40`}>
              Back to home
            </Link>
          </div>
        </div>
      </section>

      <div className="lp-dark relative px-5 pb-24 sm:px-8">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#9BE9FF]">While you wait</p>
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHILE.filter((w) => w.title.toLowerCase() !== slug).map((w) => (
            <Link key={w.title} href={w.href} style={{ touchAction: "manipulation" }} className={`${TOUCH} lp-card group`}>
              <CardHeader as="h2" icon={w.icon} title={w.title} />
              <p className="text-sm leading-relaxed text-slate-400">{w.text}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-[#01C4FA]">
                Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </MarketingPage>
  );
}
