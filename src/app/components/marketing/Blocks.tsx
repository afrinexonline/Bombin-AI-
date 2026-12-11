"use client";

import { useState, type ComponentType, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BellRing } from "lucide-react";
import SiteHeader from "../site/SiteHeader";
import SiteFooter from "../site/SiteFooter";
import WaitlistDialog from "../site/WaitlistDialog";
import { SocialIcon } from "../site/SocialIcons";
import { WHATSAPP_CHAT_URL } from "../site/navData";
import type { WaitlistChoice } from "../../lib/waitlist";

/*
 * Building blocks for the marketing pages (Step 5D-1): Pricing, Solutions, About,
 * Manifesto and the Coming-soon pages. Always dark, with white sections like the
 * landing page (lp-dark / lp-white classes in globals.css), dashboard-style glass cards.
 */
export const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

/** Page frame: shared top bar, dark background, shared footer. */
export function MarketingPage({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0a0c] font-sans text-white selection:bg-[#01C4FA]/30">
      <SiteHeader tone="dark" />
      <main className="relative">{children}</main>
      <SiteFooter tone="dark" />
    </div>
  );
}

/** Small cyan "Coming soon" tag. `light` for white sections. */
export function SoonTag({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
        light ? "border-[#01C4FA]/35 bg-[#01C4FA]/10 text-[#0A6E96]" : "border-[#01C4FA]/35 bg-[#01C4FA]/10 text-[#01C4FA]"
      } ${className}`}
    >
      Coming soon
    </span>
  );
}

/** Green "Live" tag for features people can use in early access. */
export function LiveTag({ children = "Live in early access" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6BF0A0]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Hero at the top of a page. */
export function PageHero({
  eyebrow,
  title,
  sub,
  tag,
  icon: Icon,
  children,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  sub: ReactNode;
  tag?: ReactNode;
  icon?: ComponentType<{ className?: string }>;
  children?: ReactNode;
}) {
  return (
    <section className="lp-dark relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pt-20">
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-[420px] w-[900px] max-w-[140%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(1,196,250,0.18),transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 z-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
          {Icon && (
            <span className="dash-icon-box h-10 w-10" aria-hidden="true">
              <Icon className="h-5 w-5 text-cyan" />
            </span>
          )}
          <span className="rounded-full border border-[#01C4FA]/25 bg-[#01C4FA]/[0.08] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9BE9FF]">{eyebrow}</span>
          {tag}
        </div>
        <h1 className="animate-fade-up text-[34px] font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="animate-fade-up delay-1 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{sub}</p>
        {children && <div className="animate-fade-up delay-2 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}

/** Cyan gradient words inside a dark heading. */
export function Glow({ children }: { children: ReactNode }) {
  return <span className="bg-gradient-to-r from-[#01C4FA] via-[#9BE9FF] to-[#01C4FA] bg-clip-text text-transparent">{children}</span>;
}

/** A section: "dark" or "white" (soft gradient edges into the dark ones). */
export function Section({ tone, children, className = "", id }: { tone: "dark" | "white"; children: ReactNode; className?: string; id?: string }) {
  if (tone === "white")
    return (
      <div className="lp-white lp-light" id={id}>
        <section className={`relative z-10 mx-auto max-w-6xl px-5 pb-28 pt-32 sm:px-8 ${className}`}>{children}</section>
      </div>
    );
  return (
    <div className="lp-dark relative" id={id}>
      <section className={`relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8 ${className}`}>{children}</section>
    </div>
  );
}

/** Centred section heading. Works in dark and white sections (colours come from lp-dark / lp-light). */
export function SectionTitle({ kicker, title, sub }: { kicker?: ReactNode; title: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {kicker && <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan">{kicker}</p>}
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl" style={{ color: "var(--text-primary)" }}>{title}</h2>
      {sub && <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>{sub}</p>}
    </div>
  );
}

const btnBase = `${TOUCH} inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold transition-all`;

/** "Join early access" → sign-up pop-up on the landing page. */
export function SignupButton({ children = "Join early access", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <Link href="/?signup=1" style={{ touchAction: "manipulation" }} className={`${btnBase} btn-gradient text-white hover:-translate-y-px ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/** Opens the waitlist pop-up with one channel ticked. */
export function WaitlistButton({ initial, children = "Join the waitlist", className = "" }: { initial: WaitlistChoice; children?: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" style={{ touchAction: "manipulation" }} className={`${btnBase} btn-gradient text-white hover:-translate-y-px ${className}`}>
        <BellRing className="h-4 w-4" aria-hidden="true" />
        {children}
      </button>
      {open && <WaitlistDialog initial={initial} tone="dark" onClose={() => setOpen(false)} />}
    </>
  );
}

/** "WhatsApp us" → chat with Bombin on WhatsApp (new tab). */
export function WhatsAppButton({ children = "WhatsApp us", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" style={{ touchAction: "manipulation" }} className={`${btnBase} btn-whatsapp ${className}`}>
      <SocialIcon id="whatsapp" className="h-4 w-4" />
      {children}
    </a>
  );
}

/** Secondary outline link (dark sections). */
export function GhostLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} style={{ touchAction: "manipulation" }} className={`${btnBase} border border-white/15 bg-white/[0.04] text-white backdrop-blur-md hover:border-[#01C4FA]/40 hover:bg-white/[0.08]`}>
      {children}
    </Link>
  );
}

/** Big glowing call-to-action panel near the bottom of a page. */
export function CtaPanel({ title, text, children }: { title: ReactNode; text: ReactNode; children: ReactNode }) {
  return (
    <div className="lp-dark relative px-5 py-24 sm:px-8">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#01C4FA]/25 bg-gradient-to-br from-[#0d1838] via-[#0a1028] to-[#06101f] px-6 py-14 text-center shadow-[0_0_60px_rgba(1,196,250,0.14)] sm:px-12">
        <div className="pointer-events-none absolute -top-24 left-1/2 z-0 h-56 w-[28rem] -translate-x-1/2 rounded-full bg-[#01C4FA]/20 blur-3xl" aria-hidden="true" />
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-300">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>
        </div>
      </div>
    </div>
  );
}
