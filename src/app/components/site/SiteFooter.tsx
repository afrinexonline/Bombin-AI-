"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import WaitlistDialog from "./WaitlistDialog";
import type { WaitlistChoice } from "../../lib/waitlist";
import { SOCIAL, SocialIcon, type SocialId } from "./SocialIcons";
import { PRODUCTS, RESOURCES, SOLUTIONS_BY_TYPE, SOLUTIONS_USE_CASES, WHATSAPP_CHAT_URL, type NavLink } from "./navData";

/*
 * The one footer for every public page (Step 5D-1).
 * tone="dark" on the always-dark pages; "auto" follows the light/dark theme (service pages).
 * Social icons are white (navy on light), and light up in each app's own colour on hover/tap.
 */
const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

const SOCIALS: { id: SocialId; href: string }[] = [
  { id: "tiktok", href: "https://www.tiktok.com/@bombinai1" },
  { id: "instagram", href: "https://www.instagram.com/bombinai1" },
  { id: "facebook", href: "https://www.facebook.com/share/1AEs7eGvYj/" },
  { id: "x", href: "https://x.com/bombinai1" },
  { id: "youtube", href: "https://youtube.com/@bombinaiapp" },
  { id: "linkedin", href: "https://www.linkedin.com/in/zee-john-ochie-015ab541b" },
];

const COMPANY: NavLink[] = [
  RESOURCES.find((r) => r.label === "About")!,
  RESOURCES.find((r) => r.label === "Manifesto")!,
  { label: "Pricing", description: "", icon: () => null, href: "/pricing" },
];

export default function SiteFooter({ tone = "dark" }: { tone?: "dark" | "auto" }) {
  const [waitlist, setWaitlist] = useState<WaitlistChoice | null>(null);
  const auto = tone === "auto";
  const head = `mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#01C4FA] ${auto ? "light:text-[#0a6e96]" : ""}`;
  const link = `${TOUCH} inline-flex items-center gap-2 py-1 text-left text-sm text-white/65 transition-colors hover:text-white ${auto ? "light:text-[#233067]/75 light:hover:text-[#233067]" : ""}`;
  const soon = `rounded-full border border-[#01C4FA]/30 px-1.5 py-px text-[10px] font-bold uppercase tracking-wider text-[#01C4FA] ${auto ? "light:text-[#0a6e96]" : ""}`;

  const item = (s: NavLink) => (
    <li key={s.label}>
      {s.waitlist ? (
        <button type="button" onClick={() => setWaitlist(s.waitlist!)} aria-haspopup="dialog" style={{ touchAction: "manipulation" }} className={link}>
          {s.label} <span className={soon}>Soon</span>
        </button>
      ) : (
        <Link href={s.href!} style={{ touchAction: "manipulation" }} className={link}>
          {s.label}
          {s.soon && <span className={soon}>Soon</span>}
        </Link>
      )}
    </li>
  );

  return (
    <footer
      className={`site-footer relative z-10 border-t ${
        auto ? "border-[var(--border-card)] bg-[var(--bg-body)] light:bg-[#F3F6FC]" : "border-white/[0.07] bg-[#05070f]"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-gradient-to-r from-transparent via-[#01C4FA]/50 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 z-0 h-40 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-[#01C4FA]/[0.07] blur-3xl" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2.7fr]">
          {/* Brand, WhatsApp and socials */}
          <div className="max-w-sm">
            <Link href="/" style={{ touchAction: "manipulation" }} className={`${TOUCH} inline-flex items-center gap-2.5`} aria-label="Bombin AI home">
              <Image src="/logo-mark.png" alt="" width={48} height={48} className="brand-logo -mx-1 h-11 w-11 object-contain drop-shadow-[0_0_12px_rgba(1,196,250,0.35)]" />
              <span className={`text-lg font-extrabold tracking-tight text-white ${auto ? "light:text-[#233067]" : ""}`}>
                Bombin <span className="text-[#01C4FA]">AI</span>
              </span>
            </Link>
            <p className={`mt-3 text-sm leading-relaxed text-white/60 ${auto ? "light:text-[#233067]/70" : ""}`}>
              Your AI sales team that never sleeps. It replies, persuades and follows up in English and Pidgin, so you close more sales.
            </p>

            <a
              href={WHATSAPP_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ touchAction: "manipulation" }}
              className={`${TOUCH} btn-whatsapp mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm`}
            >
              <SocialIcon id="whatsapp" className="h-4 w-4" />
              Chat with us
            </a>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Bombin AI on social media">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Bombin AI on ${SOCIAL[s.id].title} (opens in a new tab)`}
                    title={SOCIAL[s.id].title}
                    style={{ touchAction: "manipulation", ["--brand" as string]: SOCIAL[s.id].brand }}
                    className={`${TOUCH} social-chip social-${s.id} flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white ${auto ? "light:border-[#233067]/15 light:bg-white light:text-[#233067]" : ""}`}
                  >
                    <SocialIcon id={s.id} className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            <div>
              <h2 className={head}>Products</h2>
              <ul>{PRODUCTS.map(item)}</ul>
            </div>
            <div>
              <h2 className={head}>Solutions</h2>
              <ul>{[...SOLUTIONS_BY_TYPE, ...SOLUTIONS_USE_CASES].map(item)}</ul>
            </div>
            <div>
              <h2 className={head}>Resources</h2>
              <ul>{RESOURCES.filter((r) => r.label !== "About" && r.label !== "Manifesto").map(item)}</ul>
            </div>
            <div>
              <h2 className={head}>Company</h2>
              <ul>{COMPANY.map(item)}</ul>
            </div>
          </nav>
        </div>

        <div className={`mt-12 flex flex-col items-center gap-4 border-t border-white/[0.07] pt-6 text-center text-xs text-white/45 md:flex-row md:justify-between md:text-left ${auto ? "light:border-[#233067]/10 light:text-[#233067]/60" : ""}`}>
          <p>© 2026 BOMBIN AI LTD. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 uppercase tracking-widest">
            <ShieldCheck className="h-3.5 w-3.5 text-[#01C4FA]" aria-hidden="true" />
            NDPR &amp; GDPR Compliant Architecture
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" style={{ touchAction: "manipulation" }} className={`${TOUCH} transition-colors hover:text-white/70 ${auto ? "light:hover:text-[#233067]" : ""}`}>Privacy Policy</Link>
            <Link href="/terms" style={{ touchAction: "manipulation" }} className={`${TOUCH} transition-colors hover:text-white/70 ${auto ? "light:hover:text-[#233067]" : ""}`}>Terms of Service</Link>
          </div>
        </div>
      </div>
      {waitlist && <WaitlistDialog initial={waitlist} tone={tone} onClose={() => setWaitlist(null)} />}
    </footer>
  );
}
