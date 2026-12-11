"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useOnScreen } from "../../lib/useOnScreen";
import Image from "next/image";
import { ClipboardList, Globe, Users } from "lucide-react";
import { BRAND_ICONS, type BrandId } from "../services/brandIcons";
import { SOCIAL } from "../site/SocialIcons";

/*
 * Small "how it flows" picture for the Solutions pages (Step 5D-1), in the same style
 * as the AI Automation flows: app chips, glass step cards, a cyan line that lights up
 * step by step. Built in code (no images). Vertical on phones, a row on computers.
 * Reduce motion: every step is shown lit, nothing moves.
 */
export type FlowApp = BrandId | "messenger" | "bombin" | "crm" | "orders" | "form";
export interface FlowStep {
  app: FlowApp;
  name: string;
  body: ReactNode;
}

function AppChip({ app }: { app: FlowApp }) {
  if (app === "bombin")
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0b1230] ring-1 ring-[#01C4FA]/40">
        <Image src="/logo-mark.png" alt="" width={28} height={28} className="h-[90%] w-[90%] object-contain" />
      </span>
    );
  if (app === "crm" || app === "orders" || app === "form") {
    const Icon = app === "crm" ? Users : app === "orders" ? ClipboardList : Globe;
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#01C4FA] to-[#233067] text-white">
        <Icon size={15} aria-hidden="true" />
      </span>
    );
  }
  // Official app icons in their own colours on a white chip (see brandIcons.ts / SocialIcons.tsx).
  const b = app === "messenger" ? { title: "Messenger", hex: SOCIAL.messenger.brand, path: SOCIAL.messenger.path } : BRAND_ICONS[app];
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-black/5">
      <svg viewBox="0 0 24 24" width={17} height={17} role="img" aria-label={b.title}>
        <path d={b.path} fill={b.hex} />
      </svg>
    </span>
  );
}

/** A chat bubble for a flow step. */
export function FlowBubble({ children, ai = false }: { children: ReactNode; ai?: boolean }) {
  return (
    <span
      className={`block max-w-full rounded-2xl px-3 py-2 text-[12.5px] leading-snug ${
        ai ? "self-end rounded-tr-sm bg-gradient-to-br from-[#d9f6ff] to-[#bfeeff] text-[#0a2540]" : "self-start rounded-tl-sm bg-[#eef1f6] text-[#1b2238]"
      }`}
    >
      {children}
    </span>
  );
}

/** A plain result line (for "saved", "order logged"...). */
export function FlowNote({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 rounded-xl bg-[#e9fbf1] px-3 py-2 text-[12px] font-semibold text-[#0d6b3a]">
      <span aria-hidden="true">✓</span>
      {children}
    </span>
  );
}

export default function FlowDemo({ steps, label, soon }: { steps: FlowStep[]; label: string; soon?: boolean }) {
  const [lit, setLit] = useState(steps.length); // all lit before the page loads and with reduce motion
  const box = useRef<HTMLElement>(null);
  const onScreen = useOnScreen(box); // Step 5E: only animate while visible
  useEffect(() => {
    if (!onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = steps.length + 1; // the first tick starts the run from step 0
    const tick = () => {
      i = (i + 1) % (steps.length + 2); // a short pause on the full picture
      setLit(Math.min(i, steps.length));
    };
    const t = setInterval(tick, 1300);
    return () => clearInterval(t);
  }, [steps.length, onScreen]);

  return (
    <figure ref={box} className="relative mx-auto w-full max-w-5xl" aria-label={label}>
      <div className="flex flex-col items-stretch md:flex-row md:items-stretch">
        {steps.map((s, i) => {
          const on = i < lit;
          return (
            <div key={i} className="contents">
              {i > 0 && (
                <div className="relative mx-auto h-8 w-[3px] shrink-0 md:mx-0 md:my-auto md:h-[3px] md:w-8" aria-hidden="true">
                  <div className={`absolute inset-0 rounded-full transition-all duration-500 ${on ? "bg-[#01C4FA] shadow-[0_0_12px_rgba(1,196,250,0.8)]" : "bg-white/10"}`} />
                </div>
              )}
              <div
                className={`relative min-w-0 flex-1 rounded-2xl border p-3 transition-all duration-500 ${
                  on ? "border-[#01C4FA]/55 bg-[#0d1733]/85 shadow-[0_0_0_1px_rgba(1,196,250,0.2),0_0_26px_rgba(1,196,250,0.2)]" : "border-white/10 bg-white/[0.03] opacity-50"
                }`}
              >
                <div className="mb-2.5 flex items-center gap-2">
                  <AppChip app={s.app} />
                  <span className="truncate text-[13px] font-bold text-white">{s.name}</span>
                </div>
                <div className="flex min-h-[84px] flex-col justify-center gap-1.5 rounded-xl bg-[#f7f9fc] p-2">{s.body}</div>
              </div>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-4 text-center text-xs text-slate-400">
        {label}
        {soon && <span className="ml-2 rounded-full border border-[#01C4FA]/35 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#01C4FA]">Coming soon</span>}
      </figcaption>
    </figure>
  );
}
