import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import { PageHeader } from "../../../components/CardHeader";
import MyOrders from "../../../components/services/MyOrders";
import { DASHBOARD_SERVICES } from "../../../lib/dashboardServices";

/*
 * Step 5F: Services inside the dashboard (/dashboard/services).
 * Three service cards ("From" prices = pricing.ts minimums) that open the calculators
 * inside the dashboard, then the customer's own orders.
 */

const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

export default function ServicesPage() {
  return (
    <>
      <PageHeader icon={Rocket} title="Services" subtitle="Grow your business with Bombin's experts." />

      <section id="services-list" aria-label="Services" className="scroll-mt-24 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {DASHBOARD_SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <article
              key={s.id}
              data-service-card={s.id}
              className={`service-card glass-card dash-card animate-fade-up delay-${i + 1} relative flex flex-col overflow-hidden`}
            >
              {/* Decoration only */}
              <div className="pointer-events-none absolute -right-14 -top-16 z-0 h-44 w-44 rounded-full bg-[#01C4FA]/[0.12] blur-3xl light:bg-[#01C4FA]/[0.10]" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-gradient-to-r from-transparent via-[#01C4FA]/60 to-transparent" aria-hidden="true" />

              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex items-center gap-3">
                  <div className="dash-icon-box h-12 w-12 shrink-0">
                    <Icon className="h-6 w-6 text-cyan" />
                  </div>
                  <h2 className="text-base font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-lg">{s.name}</h2>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{s.line}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">From</p>
                <p className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">{s.from}</p>
                <Link
                  href={s.href}
                  style={{ touchAction: "manipulation" }}
                  className={`${TOUCH} btn-gradient btn-ready mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-[15px] font-bold text-white`}
                  aria-label={`Get your price for ${s.name}`}
                >
                  Get your price
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      <MyOrders />
    </>
  );
}
