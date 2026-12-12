"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { ArrowLeft, Clock } from "lucide-react";
import CalculatorCard from "./CalculatorCard";
import AnimatedPrice from "./AnimatedPrice";
import ReviewOrder from "./ReviewOrder";
import { DEFAULT_CHOICES, SERVICES, WEBSITE, cleanChoices, naira, quote, visibleCards, type Choices, type ServiceId } from "../../lib/pricing";
import { applyChoice } from "../../lib/calculatorChoices";
import { SERVICES_HOME, serviceById } from "../../lib/dashboardServices";

/*
 * Step 5F: a service price calculator INSIDE the dashboard, so the customer stays in
 * their account. Same option cards, same prices (pricing.ts), same Review order and
 * Confirm order as the public pages; only the frame around it is the dashboard's.
 */

const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

export default function DashboardCalculator({ service }: { service: ServiceId }) {
  const svc = SERVICES[service];
  const meta = serviceById(service);
  const Icon = meta?.icon;
  const [choices, setChoices] = useState<Choices>(() => cleanChoices(service, DEFAULT_CHOICES[service]));
  const [reviewing, setReviewing] = useState(false);

  const setChoice = useCallback(
    (cardId: string, value: Choices[string]) => setChoices((prev) => applyChoice(service, prev, cardId, value)),
    [service],
  );

  const q = useMemo(() => quote(service, choices), [service, choices]);
  const cards = visibleCards(svc, choices);
  const webType = service === "website" ? WEBSITE.cards[0].options!.find((o) => o.id === choices.type) : undefined;
  const mainValue = (q.main === "monthly" ? q.monthly : q.oneTime) ?? 0;
  const priceLabel = q.custom ? "Estimated price" : q.main === "monthly" ? "Estimated price per month" : "Estimated price";

  const renderPrice = (big?: boolean) =>
    q.custom ? (
      <span className={`block font-extrabold leading-tight text-[var(--text-primary)] ${big ? "text-xl" : "text-[15px]"}`}>
        Custom project: <span className="text-[#01C4FA] light:text-[#0a6e96]">let&apos;s talk on WhatsApp</span>
      </span>
    ) : (
      <span className={`block font-extrabold leading-tight text-[var(--text-primary)] ${big ? "text-3xl" : "text-2xl"}`}>
        {q.fromPrice && <span className="mr-1 text-base font-semibold text-[var(--text-muted)]">from</span>}
        <AnimatedPrice value={mainValue} />
        {q.main === "monthly" && <span className="ml-1 text-sm font-semibold text-[var(--text-muted)]">/ month</span>}
      </span>
    );

  const secondLine =
    q.main === "oneTime" && q.monthly
      ? `+ ${naira(q.monthly)} / month`
      : q.main === "monthly" && q.oneTime
        ? `+ ${naira(q.oneTime)} one-time setup`
        : null;

  return (
    <div className="dash-calculator">
      {/* Back + title */}
      <div className="animate-fade-up">
        <Link
          href={SERVICES_HOME}
          style={{ touchAction: "manipulation" }}
          className={`${TOUCH} mb-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-1 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[#01C4FA]`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All services
        </Link>
        <section className="glass-card dash-card relative overflow-hidden">
          <div className="pointer-events-none absolute -right-20 -top-24 z-0 h-56 w-56 rounded-full bg-[#01C4FA]/[0.12] blur-3xl" aria-hidden="true" />
          <div className="relative z-10 flex items-center gap-3.5">
            {Icon && (
              <div className="dash-icon-box h-12 w-12 shrink-0">
                <Icon className="h-6 w-6 text-cyan" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#01C4FA] light:text-[#0a6e96]">Build your price</p>
              <h1 className="text-lg font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-xl">{svc.name}</h1>
              <p className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">Pick what you need. Your estimate updates as you go.</p>
            </div>
          </div>
        </section>
      </div>

      {/* Calculator */}
      <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          {cards.map((c, i) => (
            <CalculatorCard
              key={c.id}
              service={service}
              card={c}
              number={i + 1}
              choices={choices}
              setChoice={setChoice}
              pageWord={webType?.pageWord ?? "pages"}
              includedPages={webType?.includedPages}
              pageUnitPrice={webType?.extraPagePrice}
            />
          ))}
        </div>

        {/* Side panel (computers) */}
        <aside className="sticky top-24 hidden lg:block" aria-label="Your estimate">
          <div className="glass-card-static relative overflow-hidden rounded-3xl border-[#01C4FA]/25 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3),0_0_40px_rgba(1,196,250,0.1)] light:shadow-[0_20px_50px_rgba(35,48,103,0.12)]">
            <div className="pointer-events-none absolute -right-16 -top-16 z-0 h-48 w-48 rounded-full bg-[#01C4FA]/15 blur-3xl" aria-hidden="true" />
            <div className="relative z-10">
              <p className="text-sm font-semibold text-[var(--text-muted)]">{priceLabel}</p>
              <div className="mt-1">{renderPrice(true)}</div>
              {secondLine && <p className="mt-1.5 text-sm font-semibold text-[#01C4FA] light:text-[#0a6e96]">{secondLine}</p>}
              {q.atMinimum && <p className="mt-1 text-xs text-[var(--text-muted)]">Our minimum for {svc.name}</p>}
              <p className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border-card)] px-3 py-2.5 text-sm text-[var(--text-secondary)]">
                <Clock className="h-4 w-4 shrink-0 text-[#01C4FA]" aria-hidden="true" />
                <span>
                  Estimated delivery: <strong className="font-semibold text-[var(--text-primary)]">{q.deliveryText}</strong>
                </span>
              </p>
              <ul className="mt-4 max-h-[34vh] space-y-1.5 overflow-y-auto pr-1 text-[13px]">
                {q.lines
                  .filter((l) => l.part === "oneTime" || l.part === "monthly")
                  .map((l, i) => (
                    <li key={i} className="flex justify-between gap-3">
                      <span className="min-w-0 truncate text-[var(--text-muted)]">{l.label}</span>
                      <span className="shrink-0 tabular-nums text-[var(--text-secondary)]">
                        {l.tag ?? (l.amount !== undefined ? naira(l.amount) : "")}
                        {l.part === "monthly" && l.amount ? "/mo" : ""}
                      </span>
                    </li>
                  ))}
              </ul>
              <button
                type="button"
                onClick={() => setReviewing(true)}
                style={{ touchAction: "manipulation" }}
                className={`${TOUCH} btn-gradient btn-ready mt-5 w-full px-6 py-3.5 text-base font-bold text-white`}
              >
                Review order
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-[var(--text-dimmed)]">Estimate only. We confirm the final price on WhatsApp before any payment.</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Room so the price bar never covers the last card (phones and tablets) */}
      <div className="h-24 lg:hidden" aria-hidden="true" />

      {/* Price bar (phones and tablets): sits just above the dashboard's bottom bar */}
      <div className="dash-price-bar fixed inset-x-0 z-40 border-t border-[#01C4FA]/20 bg-[#070d22]/90 px-4 pb-3 pt-3 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden light:border-[#233067]/12 light:bg-white/90 light:shadow-[0_-12px_40px_rgba(35,48,103,0.12)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--text-muted)]">{priceLabel}</p>
            {renderPrice()}
            <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
              {secondLine ? <span className="font-semibold text-[#01C4FA] light:text-[#0a6e96]">{secondLine} · </span> : null}
              {q.deliveryText}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReviewing(true)}
            style={{ touchAction: "manipulation" }}
            className={`${TOUCH} btn-gradient btn-ready shrink-0 px-5 py-3 text-[15px] font-bold text-white`}
          >
            Review order
          </button>
        </div>
      </div>

      {reviewing && <ReviewOrder service={service} choices={choices} onClose={() => setReviewing(false)} />}
    </div>
  );
}
