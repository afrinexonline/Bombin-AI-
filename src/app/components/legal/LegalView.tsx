"use client";

import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { MarketingPage, PageHero, Glow, TOUCH } from "../marketing/Blocks";
import { SocialIcon } from "../site/SocialIcons";

/*
 * Step 6B: shared layout for /privacy and /terms.
 * Same frame as /about and /manifesto (shared top bar, dark hero, white reading section,
 * shared footer). Long-form text tuned for reading: short paragraphs, clear headings,
 * a sticky table of contents with jump links on computers, a fold-out one on phones.
 */

export const LEGAL_UPDATED = "12 December 2026";
export const LEGAL_EMAIL = "afrinexonline@gmail.com";
export const LEGAL_WHATSAPP = "+234 906 462 6982";
export const LEGAL_WHATSAPP_URL = "https://wa.me/2349064626982";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** A link inside the legal text (white section colours). */
export function A({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{ touchAction: "manipulation" }}
      className={`${TOUCH} font-semibold text-[#0A6E96] underline decoration-[#01C4FA]/40 underline-offset-2 hover:decoration-[#01C4FA] [overflow-wrap:anywhere]`}
    >
      {children}
    </a>
  );
}

/** Email + WhatsApp, used in the text and in the contact card. */
export function ContactLines() {
  return (
    <ul>
      <li>
        WhatsApp: <A href={LEGAL_WHATSAPP_URL} external>{LEGAL_WHATSAPP}</A>
      </li>
      <li>
        Email: <A href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</A>
      </li>
    </ul>
  );
}

const tocLink = `${TOUCH} block rounded-lg px-3 py-2 text-sm leading-snug text-[#4A5378] transition-colors hover:bg-[#01C4FA]/[0.08] hover:text-[#141A3A]`;

export default function LegalView({
  eyebrow,
  title,
  glow,
  intro,
  summary,
  sections,
}: {
  eyebrow: string;
  title: string;
  glow: string;
  intro: ReactNode;
  summary: ReactNode[];
  sections: LegalSection[];
}) {
  const toc = (
    <ol className="space-y-0.5">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} style={{ touchAction: "manipulation" }} className={tocLink}>
            <span className="mr-2 font-bold tabular-nums text-[#0A6E96]">{i + 1}.</span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <MarketingPage>
      <PageHero
        eyebrow={eyebrow}
        title={<>{title} <Glow>{glow}</Glow></>}
        sub={
          <>
            {intro}
            <span className="mt-4 block text-sm font-semibold text-[#9BE9FF]">Last updated: {LEGAL_UPDATED}</span>
          </>
        }
      />

      <div className="lp-white lp-light">
        <section className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
          <div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
            {/* Table of contents: sticky on computers */}
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-[#233067]/10 bg-white/70 p-3 shadow-[0_10px_30px_rgba(35,48,103,0.08)] backdrop-blur-xl">
                <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0A6E96]">On this page</p>
                {toc}
              </div>
            </nav>

            <article className="min-w-0 max-w-[70ch]">
              {/* The short version */}
              <div className="relative overflow-hidden rounded-3xl border border-[#01C4FA]/25 bg-gradient-to-br from-[#0d1838] via-[#0a1028] to-[#06101f] p-6 text-white shadow-[0_18px_50px_rgba(35,48,103,0.25)] sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-20 z-0 h-48 w-48 rounded-full bg-[#01C4FA]/20 blur-3xl" aria-hidden="true" />
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#01C4FA]">The short version</p>
                  <ul className="mt-4 space-y-3">
                    {summary.map((item, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-slate-200">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#01C4FA] shadow-[0_0_8px_#01C4FA]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Table of contents: fold-out on phones and tablets */}
              <details className="group mt-8 rounded-2xl border border-[#233067]/10 bg-white/80 shadow-[0_8px_24px_rgba(35,48,103,0.06)] lg:hidden">
                <summary
                  style={{ touchAction: "manipulation" }}
                  className={`${TOUCH} flex min-h-[48px] list-none items-center justify-between px-4 text-sm font-bold text-[#141A3A] [&::-webkit-details-marker]:hidden`}
                >
                  On this page
                  <span className="text-[#0A6E96] transition-transform group-open:rotate-45 text-xl leading-none" aria-hidden="true">+</span>
                </summary>
                <div className="border-t border-[#233067]/10 p-2">{toc}</div>
              </details>

              {/* The text */}
              <div className="legal-text">
                {sections.map((s, i) => (
                  <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-[#233067]/10 py-10 last:border-b-0" aria-labelledby={`${s.id}-title`}>
                    <h2 id={`${s.id}-title`} className="flex gap-3 text-xl font-extrabold leading-snug tracking-tight text-[#141A3A] sm:text-2xl">
                      <span className="bg-gradient-to-b from-[#01C4FA] to-[#233067] bg-clip-text tabular-nums text-transparent">{i + 1}.</span>
                      <span>{s.title}</span>
                    </h2>
                    <div className="text-base leading-relaxed text-[#4A5378] [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#141A3A] [&_li]:pl-1 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-[#141A3A] [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-[#01C4FA]">
                      {s.body}
                    </div>
                  </section>
                ))}
              </div>

              {/* Contact card */}
              <div className="mt-6 rounded-3xl border border-[#233067]/10 bg-white/80 p-6 shadow-[0_14px_40px_rgba(35,48,103,0.10)] backdrop-blur-xl sm:p-8">
                <h2 className="text-xl font-extrabold tracking-tight text-[#141A3A]">Questions? Talk to us.</h2>
                <p className="mt-2 text-base leading-relaxed text-[#4A5378]">BOMBIN AI LTD, registered with the Corporate Affairs Commission (CAC), Nigeria.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={LEGAL_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ touchAction: "manipulation" }}
                    className={`${TOUCH} btn-whatsapp inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-bold`}
                  >
                    <SocialIcon id="whatsapp" className="h-4 w-4" />
                    WhatsApp us
                  </a>
                  <a
                    href={`mailto:${LEGAL_EMAIL}`}
                    style={{ touchAction: "manipulation" }}
                    className={`${TOUCH} inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#233067]/15 bg-white px-5 py-3 text-base font-bold text-[#233067] transition-colors hover:border-[#01C4FA]/50 [overflow-wrap:anywhere]`}
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {LEGAL_EMAIL}
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </MarketingPage>
  );
}
