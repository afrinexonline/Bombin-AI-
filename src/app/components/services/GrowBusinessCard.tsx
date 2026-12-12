import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";
import { DASHBOARD_SERVICES, SERVICES_HOME } from "../../lib/dashboardServices";

/*
 * Step 5F: slim "Grow your business" card on the dashboard Home (below "Your apps").
 * Same frame as "Your apps": three service icons, one short line, "Explore services".
 */

const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

export default function GrowBusinessCard() {
  return (
    <section aria-labelledby="grow-title" className="glass-card dash-card animate-fade-up delay-2 relative overflow-hidden !py-4" data-grow-card>
      <div className="pointer-events-none absolute -right-16 -top-20 z-0 h-44 w-44 rounded-full bg-[#01C4FA]/[0.1] blur-3xl" aria-hidden="true" />
      <div className="relative z-10 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex min-w-0 items-center gap-3 lg:flex-1">
          <div className="dash-icon-box h-9 w-9 shrink-0">
            <Rocket className="h-[18px] w-[18px] text-cyan" />
          </div>
          <div className="min-w-0">
            <h2 id="grow-title" className="text-sm font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
              Grow your business
            </h2>
            <p className="mt-0.5 text-xs leading-snug" style={{ color: "var(--text-muted)" }}>
              Websites, AI marketing and automation by Bombin&apos;s experts.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 lg:shrink-0 lg:justify-end lg:gap-4">
          <ul className="flex items-center gap-2" aria-label="Services">
            {DASHBOARD_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.id} title={s.name} className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-pill)]" style={{ border: "1px solid var(--border-card)" }}>
                  <Icon className="h-[18px] w-[18px] text-cyan" />
                  <span className="sr-only">{s.name}</span>
                </li>
              );
            })}
          </ul>
          <Link
            href={SERVICES_HOME}
            style={{ touchAction: "manipulation" }}
            className={`btn-connect-soon ${TOUCH} inline-flex min-h-[40px] items-center gap-1 rounded-xl pl-3.5 pr-2.5 text-[13px] font-semibold transition-all`}
          >
            Explore services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
