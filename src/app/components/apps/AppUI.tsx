"use client";

/*
 * Small shared pieces for the multi-app dashboard (Step 5D-2):
 * app logos in their official colours, status chips, the app tabs/filter and the
 * "Coming soon" panel. Layout only; app details come from lib/apps.ts.
 */
import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { SocialIcon } from "../site/SocialIcons";
import { APPS, STATUS_LABEL, appById, type AppId, type AppStatus } from "../../lib/apps";

export const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

/* Official app-icon colours (each brand's own palette). */
const TILE: Record<AppId, string> = {
  whatsapp: "#25D366",
  instagram: "radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)",
  tiktok: "#000000",
  messenger: "linear-gradient(45deg, #0099FF 0%, #A033FF 60%, #FF5280 90%, #FF7061 100%)",
};

/** The app's real logo on its official-colour tile. */
export function AppLogo({ id, size = 40, dot = false, className = "" }: { id: AppId; size?: number; dot?: boolean; className?: string }) {
  const glyph = Math.round(size * 0.56);
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center text-white ${className}`}
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.28), background: TILE[id], boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25), 0 4px 14px rgba(0,0,0,0.18)" }}
    >
      <SocialIcon
        id={id}
        width={glyph}
        height={glyph}
        style={id === "tiktok" ? { filter: "drop-shadow(1.2px 1.2px 0 #FE2C55) drop-shadow(-1.2px -1.2px 0 #25F4EE)" } : undefined}
      />
      {dot && <ConnectedDot />}
    </span>
  );
}

/** Small green dot: shown on an app that is connected. */
export function ConnectedDot() {
  return (
    <span
      className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-body)] bg-[#25D366] shadow-[0_0_8px_#25D366]"
      aria-hidden="true"
    />
  );
}

/** Tiny overlapping logos for the top-bar button. The 4th hides on the smallest phones. */
export function AppStack({ size = 18 }: { size?: number }) {
  return (
    <span className="flex items-center" aria-hidden="true">
      {APPS.map((a, i) => (
        <span
          key={a.id}
          className={`relative rounded-[7px] ring-2 ring-[#0d4f86] ${i > 0 ? "-ml-1.5" : ""} ${i === 3 ? "hidden min-[390px]:inline-flex" : "inline-flex"}`}
          style={{ zIndex: 4 - i }}
        >
          <AppLogo id={a.id} size={size} dot={a.status === "connected"} />
        </span>
      ))}
    </span>
  );
}

/** Status chip: Connected (green), Not connected (neutral), Coming soon (cyan). */
export function StatusChip({ status, className = "" }: { status: AppStatus; className?: string }) {
  const tone =
    status === "connected"
      ? "app-chip-on"
      : status === "coming_soon"
        ? "app-chip-soon"
        : "app-chip-off";
  return (
    <span className={`app-chip inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${tone} ${className}`}>
      <span className="app-chip-dot h-1.5 w-1.5 rounded-full" aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}

/**
 * App tabs (Chat) or app filter (Momentum, Analytics): All · WhatsApp · Instagram · TikTok · Messenger.
 * Scrolls sideways inside its own strip on small phones; arrow keys move between options.
 */
export function AppPills({
  value,
  onChange,
  label,
  mode = "filter",
}: {
  value: "all" | AppId;
  onChange: (v: "all" | AppId) => void;
  label: string;
  mode?: "tabs" | "filter";
}) {
  const opts: ("all" | AppId)[] = ["all", ...APPS.map((a) => a.id)];
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = mode === "tabs";
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + opts.length) % opts.length;
    onChange(opts[n]);
    refs.current[n]?.focus();
  };
  return (
    <div className="app-pills-wrap -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto overscroll-x-contain">
      <div role={tabs ? "tablist" : "radiogroup"} aria-label={label} className="app-pills inline-flex min-w-max items-center gap-1 rounded-2xl p-1">
        {opts.map((o, i) => {
          const on = value === o;
          const app = o === "all" ? null : appById(o);
          return (
            <button
              key={o}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role={tabs ? "tab" : "radio"}
              aria-selected={tabs ? on : undefined}
              aria-checked={tabs ? undefined : on}
              tabIndex={on ? 0 : -1}
              data-app={o}
              onClick={() => onChange(o)}
              onKeyDown={(e) => onKey(e, i)}
              style={{ touchAction: "manipulation" }}
              className={`app-pill ${on ? "is-on" : ""} ${TOUCH} inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-[13px] font-semibold transition-all`}
            >
              {app && <AppLogo id={app.id} size={18} />}
              {app ? app.name : "All"}
              {app?.status === "coming_soon" && <span className="app-pill-soon text-[10px] font-bold uppercase tracking-wider">Soon</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Friendly panel for an app that isn't built yet. */
export function ComingSoonPanel({ id, title, message, action }: { id: AppId; title: string; message: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 z-0 -m-4 rounded-full bg-[#01C4FA]/15 blur-2xl" aria-hidden="true" />
        <AppLogo id={id} size={56} className="relative z-10" />
      </div>
      <StatusChip status="coming_soon" />
      <p className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>{title}</p>
      <p className="max-w-[300px] text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{message}</p>
      {action}
    </div>
  );
}
