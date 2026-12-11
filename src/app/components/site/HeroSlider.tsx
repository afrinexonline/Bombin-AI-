"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Pause, Play } from "lucide-react";
import { Dove } from "../icons/DoveIcons";
import { useOnScreen } from "../../lib/useOnScreen";
import dynamic from "next/dynamic";
import { Unbounded } from "next/font/google";

/* Step 5D-3: bold, wide, futuristic font used only for "Sleeps / Tires / Forgets" on slide 4.
   Only the ExtraBold (800) weight loads. Not preloaded (slide 4 is never the first thing
   on screen); text shows at once and swaps in. */
const wide = Unbounded({ weight: "800", subsets: ["latin"], display: "swap", preload: false });

/* Cyan highlight, exactly like slide 1's "Cash" / "Sleep" (alt = the second colour order). */
function Hi({ children, alt }: { children: ReactNode; alt?: boolean }) {
  return (
    <span className={`bg-gradient-to-r ${alt ? "from-[#9BE9FF] via-[#01C4FA] to-[#9BE9FF]" : "from-[#01C4FA] via-[#9BE9FF] to-[#01C4FA]"} bg-[size:200%] bg-clip-text text-transparent [box-decoration-break:clone] motion-safe:animate-gradient-shift`}>
      {children}
    </span>
  );
}

/* Highlight + Unbounded ExtraBold (slide 4). Unbounded is very wide, so it is set a little
   smaller to sit at the same height as the other words and still fit on phones. */
function HiWide({ children }: { children: ReactNode }) {
  return (
    <span className={`${wide.className} inline-block bg-gradient-to-r from-[#9BE9FF] via-[#01C4FA] to-[#9BE9FF] bg-[size:200%] bg-clip-text text-[0.8em] font-extrabold leading-[1.1] tracking-[-0.01em] text-transparent motion-safe:animate-gradient-shift`}>
      {children}
    </span>
  );
}

/* Step 5E: the website and marketing mock-ups (slides 3 and 5) are downloaded only when
   their slide is about to show, so they don't slow down the first load. */
const WebsiteVisual = dynamic(() => import("./HeroShowcaseVisuals").then((m) => m.WebsiteVisual), { ssr: false });
const MarketingVisual = dynamic(() => import("./HeroShowcaseVisuals").then((m) => m.MarketingVisual), { ssr: false });

/*
 * Landing page hero: six slides (Step 4C). Wording is the founder's exact copy.
 * - Auto-advances every 5 s (fade + slight zoom); pauses on hover/touch; pause/play button.
 * - Swipe on phones, arrow keys on computers, cyan pill dots.
 * - "Reduce motion": no auto-advance and no animations.
 * - Same height on every slide; photos (slides 2 and 6) load only when needed.
 * - Slide 1 (Step 5C): photo of a relaxed vendor with floating chat bubbles. Words on the
 *   right on computers (she stays fully visible on the left), on top on phones.
 * - Screen readers aren't told about automatic changes, only ones the person makes.
 */

const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";
const AUTO_MS = 5000;

type Btn = { label: string; kind: "primary" | "ghost" | "whatsapp"; onClick?: () => void; href?: string; icon?: boolean };

function HeroButton({ b }: { b: Btn }) {
  const cls =
    b.kind === "whatsapp"
      ? `${TOUCH} btn-whatsapp inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-bold`
      : b.kind === "primary"
      ? `${TOUCH} btn-gradient btn-ready inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-white`
      : `${TOUCH} inline-flex items-center justify-center gap-2 rounded-xl border border-[#01C4FA]/40 bg-[#01C4FA]/[0.07] px-7 py-3.5 text-base font-semibold text-white backdrop-blur-xl transition-colors hover:border-[#01C4FA]/70 hover:bg-[#01C4FA]/[0.14]`;
  const inner = <>{b.kind === "whatsapp" && <MessageCircle size={18} aria-hidden="true" />}{b.label}{b.icon && <ArrowRight size={18} aria-hidden="true" />}</>;
  if (b.href) return <Link href={b.href} className={cls} style={{ touchAction: "manipulation" }}>{inner}</Link>;
  return <button type="button" onClick={b.onClick} className={cls} style={{ touchAction: "manipulation" }}>{inner}</button>;
}

/* ── Visuals ── */

/** Fits a visual of the given width/height ratio inside its box, by width AND height. */
function Fit({ ratio, children }: { ratio: number; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center [container-type:size]">
      <div className="relative" style={{ width: `min(100cqw, calc(100cqh * ${ratio}))`, aspectRatio: String(ratio) }}>{children}</div>
    </div>
  );
}

function PhotoVisual({ base, alt, load, priority, mobilePos = "object-top" }: { base: string; alt: string; load: boolean; priority?: boolean; mobilePos?: string }) {
  if (!load) return null;
  return (
    <>
      {/* Phones: lower part of the slide, fading up into the text */}
      <div className="absolute inset-x-0 bottom-0 h-[52%] md:hidden" style={{ maskImage: "linear-gradient(to top, black 55%, transparent)", WebkitMaskImage: "linear-gradient(to top, black 55%, transparent)" }}>
        <Image src={`/hero/${base}-mobile.webp`} alt={alt} fill sizes="100vw" className={`object-cover ${mobilePos}`} priority={priority} />
      </div>
      {/* Computers: right side, fading left into the text */}
      <div className="absolute inset-y-0 right-0 hidden w-[62%] md:block" style={{ maskImage: "linear-gradient(to right, transparent, black 38%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 38%)" }}>
        <Image src={`/hero/${base}-desktop.webp`} alt={alt} fill sizes="62vw" className="object-cover object-center" priority={priority} />
      </div>
      {/* Navy wash + soft cyan glow so text always reads */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#060b1c] via-[#060b1c]/70 to-[#233067]/20 md:bg-gradient-to-r md:from-[#060b1c] md:via-[#060b1c]/60 md:to-transparent" />
      <div className="pointer-events-none absolute bottom-0 right-0 z-0 h-2/3 w-2/3 rounded-full bg-[#01C4FA]/[0.12] blur-3xl" />
    </>
  );
}

const BUBBLES: { text: string; side: "l" | "r"; pos: string; delay: string }[] = [
  { text: "How much last?", side: "l", pos: "left-0 top-[4%]", delay: "0s" },
  { text: "₦45,000, and delivery is free today 😊", side: "r", pos: "right-0 top-[17%]", delay: "0.8s" },
  { text: "Do you deliver to Abuja?", side: "l", pos: "left-0 bottom-[17%]", delay: "1.6s" },
  { text: "Oya, I go pay now", side: "r", pos: "right-0 bottom-[3%]", delay: "2.4s" },
];

function AIVisual() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="absolute inset-[18%] rounded-full bg-[#01C4FA]/20 blur-3xl" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="trail" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#01C4FA" stopOpacity="0" />
            <stop offset="0.6" stopColor="#01C4FA" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
        </defs>
        <g className="hero-spin" style={{ transformOrigin: "200px 200px" }}>
          <ellipse cx="200" cy="200" rx="180" ry="70" fill="none" stroke="#01C4FA" strokeOpacity="0.25" />
          <ellipse cx="200" cy="200" rx="180" ry="70" fill="none" stroke="url(#trail)" strokeWidth="2.5" strokeDasharray="120 900" strokeLinecap="round" />
        </g>
        <g className="hero-spin-rev" style={{ transformOrigin: "200px 200px" }}>
          <ellipse cx="200" cy="200" rx="70" ry="175" fill="none" stroke="#01C4FA" strokeOpacity="0.18" transform="rotate(35 200 200)" />
          <ellipse cx="200" cy="200" rx="70" ry="175" fill="none" stroke="url(#trail)" strokeWidth="2" strokeDasharray="90 900" strokeLinecap="round" transform="rotate(35 200 200)" />
        </g>
        <circle cx="200" cy="200" r="120" fill="none" stroke="#233067" strokeOpacity="0.9" strokeWidth="1.5" strokeDasharray="2 8" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-[#01C4FA]/40 bg-[#081128]/90 shadow-[0_0_70px_rgba(1,196,250,0.45)]">
        <Image src="/logo-mark.png" alt="" width={120} height={120} className="h-[72%] w-[72%] object-contain" />
      </div>
      {BUBBLES.map((b) => (
        <div
          key={b.text}
          className={`hero-bob absolute max-w-[46%] rounded-2xl px-2.5 py-1.5 text-[11px] font-semibold leading-snug min-[400px]:text-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:text-[13px] ${b.pos} ${
            b.side === "l" ? "rounded-tl-sm border border-white/15 bg-white/10 text-white backdrop-blur-md" : "rounded-tr-sm bg-gradient-to-br from-[#01C4FA] to-[#0E7FC0] text-white"
          }`}
          style={{ animationDelay: b.delay }}
        >
          {b.text}
        </div>
      ))}
    </div>
  );
}

/* ── Slide 1: photo + floating chat bubbles ── */

const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const WIDE = "/hero/slide1-wide-640.webp 640w, /hero/slide1-wide-960.webp 960w, /hero/slide1-wide-1344.webp 1344w";
const TALL = "/hero/slide1-tall-540.webp 540w, /hero/slide1-tall-756.webp 756w";
const S1_ALT = "A young Nigerian businesswoman relaxing in her chair with her eyes closed, smiling, while her phone receives messages";

const S1_BUBBLES: { k: string; who: "customer" | "ai" | "note"; text: string }[] = [
  { k: "q", who: "customer", text: "How much for the blue bag? 😍" },
  { k: "a", who: "ai", text: "₦25,000 sis 😊 Black or blue?" },
  { k: "c", who: "customer", text: "Blue. I don pay!" },
  { k: "n", who: "note", text: "Payment received · Order confirmed" },
];

/** The floating bubbles. Positions per screen size live in globals.css (.s1-b-*). */
function Slide1Bubbles({ where }: { where: "s1-side" | "s1-full" }) {
  return (
    <div className={`s1-geom ${where} pointer-events-none z-[5]`} aria-hidden="true">
      {S1_BUBBLES.map((b, i) => (
        <div key={b.k} className={`s1-bubble-wrap s1-b-${b.k}`} style={{ ["--d" as string]: `${0.5 + i * 0.9}s` }}>
          <div className={`s1-bubble s1-bubble-${b.who}`}>
            {b.who === "ai" && <Dove className="h-3.5 w-3.5 shrink-0 text-[#9BE9FF]" aria-hidden="true" />}
            {b.who === "note" && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />}
            <span>{b.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Tablets and computers: the photo fills one side of the slide (left on computers, right on tablets). */
function Slide1Backdrop() {
  return (
    <>
      <div className="s1-geom s1-side s1-photo-side pointer-events-none z-0">
        <picture>
          <source media="(min-width: 1024px)" srcSet={WIDE} sizes="64vw" />
          <source media="(min-width: 768px)" srcSet={TALL} sizes="48vw" />
          {/* eslint-disable-next-line @next/next/no-img-element -- art-directed <picture>; only one photo downloads */}
          <img src={BLANK} alt={S1_ALT} fetchPriority="high" decoding="async" className="s1-img" />
        </picture>
      </div>
      {/* Navy fade + soft cyan glow behind the words */}
      <div className="s1-fade pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[4%] top-1/2 z-0 hidden h-[70%] w-[38%] -translate-y-1/2 rounded-full bg-[#01C4FA]/[0.10] blur-3xl lg:block" aria-hidden="true" />
      <Slide1Bubbles where="s1-side" />
    </>
  );
}

/** Phones: the photo sits under the words and fills the rest of the slide. */
function Slide1PhonePhoto() {
  return (
    <div className="s1-phone relative -mx-5 -mb-16 mt-3 min-h-0 flex-1 overflow-hidden sm:-mx-8 md:hidden">
      <picture>
        <source media="(min-width: 768px)" srcSet={BLANK} />
        <source media="(min-width: 640px)" srcSet={WIDE} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element -- art-directed <picture>; only one photo downloads */}
        <img src="/hero/slide1-tall-756.webp" srcSet={TALL} sizes="100vw" alt={S1_ALT} fetchPriority="high" decoding="async" className="s1-phone-img" />
      </picture>
      <Slide1Bubbles where="s1-full" />
    </div>
  );
}

/* ── The slides ── */

interface SlideDef {
  key: string;
  label: string;
  headline: ReactNode;
  /** Optional headline size for one slide (replaces the shared size scale). */
  headlineSize?: string;
  sub: string;
  buttons: Btn[];
  extra?: ReactNode;
  visual: (load: boolean) => ReactNode;
  photo?: boolean;
  slide1?: boolean;
}

export default function HeroSlider({ onSignUp }: { onSignUp: () => void }) {
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [announce, setAnnounce] = useState(false); // tell screen readers only about chosen slides
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const touch = useRef<{ x: number; y: number } | null>(null);
  const region = useRef<HTMLElement>(null);

  const scrollToDemo = useCallback(() => {
    document.getElementById("live-demo")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [reduce]);

  const slides: SlideDef[] = [
    {
      key: "dms-to-cash",
      label: "WhatsApp DMs into cash",
      headline: (
        <>
          Turn Your WhatsApp DMs into{" "}
          <span className="bg-gradient-to-r from-[#01C4FA] via-[#9BE9FF] to-[#01C4FA] bg-[size:200%] bg-clip-text text-transparent motion-safe:animate-gradient-shift">Cash</span> While You{" "}
          <span className="bg-gradient-to-r from-[#9BE9FF] via-[#01C4FA] to-[#9BE9FF] bg-[size:200%] bg-clip-text text-transparent motion-safe:animate-gradient-shift">Sleep</span>
        </>
      ),
      sub: "The only AI closer with Cultural Intelligence. Master English, Pidgin, and local context to close deals 24/7 while you sleep.",
      buttons: [{ label: "Connect WhatsApp", kind: "whatsapp", onClick: onSignUp, icon: true }],
      extra: (
        <>
          <p className="mt-3 text-sm text-white/55">Now in early access. Launching soon.</p>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-5 sm:gap-5">
            {[["2", "English & Pidgin"], ["24/7", "Replies 24/7"], ["₦", "Built for Nigerian vendors"]].map(([v, l]) => (
              <div key={l}>
                <p className="text-2xl font-extrabold text-[#01C4FA] drop-shadow-[0_0_10px_rgba(1,196,250,0.35)] sm:text-3xl">{v}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#9fb0d9]">{l}</p>
              </div>
            ))}
          </div>
        </>
      ),
      visual: () => null,
      slide1: true,
    },
    {
      key: "dms-everywhere",
      label: "One AI for all your DMs",
      headline: <>DMs <Hi>Everywhere</Hi>? Let <span className="whitespace-nowrap"><Hi alt>One AI</Hi></span> <span className="whitespace-nowrap">Handle Them.</span></>,
      sub: "Bombin replies to your WhatsApp customers, Instagram and TikTok in seconds.",
      buttons: [{ label: "Create your AI employee", kind: "primary", onClick: onSignUp, icon: true }],
      extra: (
        <div className="mt-4 flex flex-wrap gap-2">
          {["Instagram", "TikTok"].map((n) => (
            <span key={n} className="inline-flex items-center gap-1.5 rounded-full border border-[#01C4FA]/35 bg-[#060b1c]/60 px-3 py-1 text-[12px] font-semibold text-white/85 backdrop-blur-md">
              {n} <span className="rounded-full bg-[#01C4FA]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#01C4FA]">Coming soon</span>
            </span>
          ))}
        </div>
      ),
      visual: (load) => <PhotoVisual base="vendor-busy" alt="A vendor busy replying to messages on her phone" load={load} mobilePos="object-[center_80%]" />,
      photo: true,
    },
    {
      key: "websites",
      label: "Website development",
      headline: <>Your Business Deserves a <span className="whitespace-nowrap"><Hi>Website That Sells</Hi>.</span></>,
      sub: "Beautiful, fast websites for every kind of business, built by Bombin and ready for your customers.",
      buttons: [{ label: "Request a quote", kind: "primary", href: "/services/website-development#calculator", icon: true }],
      visual: () => <Fit ratio={1.6}><WebsiteVisual /></Fit>,
    },
    {
      key: "ai-sales-rep",
      label: "AI sales rep",
      headline: (
        <>
          AI That Speaks <Hi>Pidgin</Hi> and <span className="whitespace-nowrap"><Hi alt>English</Hi>.</span>{" "}
          {/* Each "Never ___." on its own line, with a little space above the group. */}
          <span className="mt-2 block sm:mt-3">
            <span className="block whitespace-nowrap">Never <HiWide>Sleeps</HiWide>.</span>
            <span className="block whitespace-nowrap">Never <HiWide>Tires</HiWide>.</span>
            <span className="block whitespace-nowrap">Never <HiWide>Forgets</HiWide>.</span>
          </span>
        </>
      ),
      headlineSize: "text-[clamp(23px,6.6vw,28px)] sm:text-[32px] lg:text-[36px] xl:text-[42px]",
      sub: "Bombin AI qualifies every lead, handles 'last price' and follows up until payment received, so your WhatsApp keeps selling day and night.",
      buttons: [
        { label: "Get started", kind: "primary", onClick: onSignUp, icon: true },
        { label: "See in action", kind: "ghost", onClick: scrollToDemo },
      ],
      visual: () => <Fit ratio={1}><AIVisual /></Fit>,
    },
    {
      key: "ai-marketing",
      label: "AI marketing",
      headline: <>Marketing That <Hi>Thinks</Hi> for You. Get millions of <Hi alt>views</Hi> and <Hi>orders</Hi> with new AI.</>,
      sub: "AI-powered content, SEO, ads and campaigns that bring real buyers to your door, 100% strategic.",
      buttons: [
        { label: "Request a quote", kind: "primary", href: "/services/ai-marketing#calculator", icon: true },
        { label: "Learn more", kind: "ghost", href: "/services/ai-marketing" },
      ],
      visual: () => <Fit ratio={1.3}><MarketingVisual /></Fit>,
    },
    {
      key: "how-much",
      label: "Instant replies",
      headline: <>Customer ask <span className="whitespace-nowrap"><Hi>{"'How much?'"}</Hi></span> Bombin don <span className="whitespace-nowrap"><Hi alt>already reply</Hi>.</span></>,
      sub: "No more losing buyers because you were busy, having fun or sleeping. Your AI answers in seconds, in English or Pidgin, and keeps them talking till they pay.",
      buttons: [{ label: "Start selling with AI", kind: "primary", onClick: onSignUp, icon: true }],
      visual: (load) => <PhotoVisual base="vendor-happy" alt="A happy vendor smiling at her phone in her shop" load={load} />,
      photo: true,
    },
  ];
  const n = slides.length;

  const go = useCallback((i: number, byUser: boolean) => {
    const next = (i + n) % n;
    setActive(next);
    setAnnounce(byUser);
    setLoaded((prev) => (prev.has(next) && prev.has((next + 1) % n) ? prev : new Set([...prev, next, (next + 1) % n])));
  }, [n]);

  // Reduce-motion setting.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Preload the next slide's photo a moment after the page settles.
  useEffect(() => {
    const t = setTimeout(() => setLoaded((prev) => new Set([...prev, 1])), 2500);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance (Step 5E: only while the hero is on screen and the tab is visible).
  const onScreen = useOnScreen(region, "0px");
  const playing = !reduce && !userPaused && !hover && onScreen;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") go(active + 1, false);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [playing, active, go]);

  // Arrow keys on computers (not while typing or while a pop-up is open).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const t = e.target instanceof Element ? e.target : null;
      if (t?.closest("input, textarea, select, [contenteditable], [role=tablist], [role=radiogroup]") || document.querySelector('[aria-modal="true"]')) return;
      const r = region.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault();
      go(active + (e.key === "ArrowRight" ? 1 : -1), true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  return (
    <section
      ref={region}
      aria-roledescription="carousel"
      aria-label="Bombin AI highlights"
      className="relative overflow-hidden bg-[#03060f]"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => { setHover(true); touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        setHover(false);
        const s = touch.current;
        touch.current = null;
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(active + (dx < 0 ? 1 : -1), true);
      }}
      onTouchCancel={() => { setHover(false); touch.current = null; }}
      style={{ touchAction: "pan-y" }}
    >
      {/* Background glow (decoration) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute -right-24 -top-32 h-[460px] w-[620px] rounded-full bg-[#01C4FA]/[0.16] blur-[110px]" />
        <div className="absolute -bottom-40 -left-24 h-[480px] w-[520px] rounded-full bg-[#233067]/60 blur-[120px]" />
      </div>

      <div className="relative z-10 h-[835px] min-[400px]:h-[815px] sm:h-[775px] md:h-[680px] lg:h-[640px]" aria-live={announce ? "polite" : "off"}>
        {slides.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.key}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${s.label}`}
              aria-hidden={!on}
              inert={!on}
              className={`absolute inset-0 ${s.slide1 && on ? "s1-on" : ""} ${reduce ? "" : "transition-[opacity,transform] duration-700 ease-out"} ${on ? "z-10 scale-100 opacity-100" : "pointer-events-none z-0 scale-[1.03] opacity-0"}`}
            >
              {/* Photos fill the slide behind the words. */}
              {s.photo && s.visual(loaded.has(i))}
              {s.slide1 && <Slide1Backdrop />}

              {/* Words first; a drawn visual fills whatever space is left (below on phones,
                  to the right on computers), so the two can never overlap. */}
              <div className={`relative z-10 mx-auto flex h-full max-w-7xl flex-col px-5 pb-16 pt-9 sm:px-8 sm:pt-12 md:flex-row md:items-center md:gap-8 md:pb-14 md:pt-0 ${s.slide1 ? "lg:justify-end" : ""}`}>
                <div className={`max-w-[580px] shrink-0 md:max-w-none ${s.slide1 ? "md:w-[54%] lg:w-[40%] xl:w-[42%]" : "md:w-[48%]"}`}>
                  <h2
                    className={`${s.headlineSize ?? "text-[clamp(25px,7.5vw,30px)] sm:text-4xl lg:text-[40px] xl:text-5xl"} font-black leading-[1.12] tracking-tight text-white [overflow-wrap:normal] ${s.slide1 ? "" : "[text-wrap:balance]"} ${reduce ? "" : "transition-all delay-150 duration-700"} ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                  >
                    {s.headline}
                  </h2>
                  <p className={`mt-4 text-[15px] leading-relaxed text-[#b8c4e0] sm:text-lg ${reduce ? "" : "transition-all delay-300 duration-700"} ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                    {s.sub}
                  </p>
                  <div className={`${reduce ? "" : "transition-all delay-[450ms] duration-700"} ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                    <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
                      {s.buttons.map((b) => <HeroButton key={b.label} b={b} />)}
                    </div>
                    {s.extra}
                  </div>
                </div>
                {s.slide1 && <Slide1PhonePhoto />}
                {/* Step 5E: drawn visuals are only built once their slide is next or showing (like the photos). */}
                {!s.photo && !s.slide1 && <div className="relative mt-6 min-h-0 flex-1 md:mt-0 md:h-[78%] md:max-h-[480px]">{loaded.has(i) ? s.visual(true) : null}</div>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots + pause/play */}
      <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-3">
        <div className="flex items-center gap-1" role="group" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              aria-label={`Slide ${i + 1}: ${s.label}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i, true)}
              style={{ touchAction: "manipulation" }}
              className={`${TOUCH} flex h-8 items-center px-1`}
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-[#01C4FA] shadow-[0_0_12px_rgba(1,196,250,0.75)]" : "w-2 bg-white/30 hover:bg-white/55"}`} />
            </button>
          ))}
        </div>
        {!reduce && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Play slides" : "Pause slides"}
            style={{ touchAction: "manipulation" }}
            className={`${TOUCH} flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 backdrop-blur-md hover:border-[#01C4FA]/50 hover:text-white`}
          >
            {userPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  );
}
