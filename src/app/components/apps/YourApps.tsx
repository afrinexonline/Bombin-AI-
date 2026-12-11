"use client";

/*
 * Home "Your apps" card and Profile "Connected apps" section (Step 5D-2).
 * Both list the four apps from lib/apps.ts and open the Connect Apps pop-up.
 */
import { ChevronRight, Link2 } from "lucide-react";
import { APPS } from "../../lib/apps";
import { CardHeader } from "../CardHeader";
import { AppLogo, StatusChip, TOUCH } from "./AppUI";
import { useConnectApps } from "./ConnectApps";

function ConnectShortcut({ label = "Connect" }: { label?: string }) {
  const { openApps } = useConnectApps();
  return (
    <button
      type="button"
      onClick={openApps}
      aria-haspopup="dialog"
      style={{ touchAction: "manipulation" }}
      className={`btn-connect-soon ${TOUCH} inline-flex min-h-[40px] items-center gap-1 rounded-xl pl-3.5 pr-2.5 text-[13px] font-semibold transition-all`}
    >
      {label}
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

/** Slim card under the number tiles on Home. */
export function YourAppsCard() {
  return (
    <section aria-labelledby="your-apps-title" className="glass-card dash-card animate-fade-up delay-1 !py-4">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
        <div className="flex items-center justify-between gap-3 lg:shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="dash-icon-box w-9 h-9"><Link2 className="w-[18px] h-[18px] text-cyan" /></div>
            <h2 id="your-apps-title" className="text-sm font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
              Your apps
            </h2>
          </div>
          <div className="lg:hidden"><ConnectShortcut /></div>
        </div>

        <ul className="grid grid-cols-1 min-[560px]:grid-cols-2 2xl:grid-cols-4 lg:flex-1 gap-2">
          {APPS.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-2.5 min-w-0 rounded-xl px-2.5 py-2 bg-[var(--bg-pill)]" data-app-row={a.id}>
              <span className="flex items-center gap-2.5 min-w-0">
                <AppLogo id={a.id} size={28} dot={a.status === "connected"} />
                <span className="text-sm font-medium truncate" style={{ color: "var(--text-secondary)" }}>{a.name}</span>
              </span>
              <StatusChip status={a.status} />
            </li>
          ))}
        </ul>

        <div className="hidden lg:block lg:shrink-0"><ConnectShortcut /></div>
      </div>
    </section>
  );
}

/** "Connected apps" section on Profile. */
export function ConnectedAppsSection() {
  return (
    <section aria-labelledby="connected-apps-title" className="glass-card dash-card animate-fade-up">
      <CardHeader
        icon={Link2}
        title={<span id="connected-apps-title">Connected apps</span>}
        subtitle="Where Bombin AI sells for you"
        action={<ConnectShortcut label="Manage apps" />}
      />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {APPS.map((a) => (
          <li key={a.id} className="flex items-center gap-3 rounded-xl p-3" style={{ background: "var(--bg-pill)", border: "1px solid var(--border-card)" }} data-app-row={a.id}>
            <AppLogo id={a.id} size={36} dot={a.status === "connected"} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{a.name}</p>
                <StatusChip status={a.status} />
              </div>
              <p className="mt-0.5 text-xs leading-snug" style={{ color: "var(--text-muted)" }}>{a.does}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
