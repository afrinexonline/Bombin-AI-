"use client";

/*
 * "Connect Apps" pop-up for the dashboard (Step 5D-2). Replaces the WhatsApp-only modal.
 *
 * - One provider in the dashboard layout, so the top bar, the Home "Your apps" card,
 *   Profile and Chat can all open the same pop-up (useConnectApps().openApps()).
 * - Closes only with X, a tap outside or Escape. Never closes or "connects" by itself.
 * - WhatsApp "Connect" shows an honest "we're setting it up" panel inside the pop-up.
 * - Instagram, TikTok, Messenger "Connect" open the existing waitlist with that app ticked.
 * - App names, descriptions and status come from lib/apps.ts.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Mail, X } from "lucide-react";
import WaitlistDialog from "../site/WaitlistDialog";
import { Dove } from "../icons/DoveIcons";
import { APPS, type SalesApp } from "../../lib/apps";
import type { WaitlistChannel } from "../../lib/waitlist";
import { SocialIcon } from "../site/SocialIcons";
import { AppLogo, StatusChip, TOUCH } from "./AppUI";

type Ctx = { openApps: () => void; openWaitlist: (c: WaitlistChannel) => void };
const ConnectAppsContext = createContext<Ctx | null>(null);

export function useConnectApps(): Ctx {
  const c = useContext(ConnectAppsContext);
  if (!c) throw new Error("useConnectApps must be used inside ConnectAppsProvider");
  return c;
}

export function ConnectAppsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [waitlist, setWaitlist] = useState<WaitlistChannel | null>(null);
  const openApps = useCallback(() => setOpen(true), []);
  const openWaitlist = useCallback((c: WaitlistChannel) => setWaitlist(c), []);
  const value = useMemo(() => ({ openApps, openWaitlist }), [openApps, openWaitlist]);

  return (
    <ConnectAppsContext.Provider value={value}>
      {children}
      {open && <ConnectAppsDialog onClose={() => setOpen(false)} onWaitlist={openWaitlist} waitlistOpen={waitlist !== null} />}
      {waitlist && <WaitlistDialog key={waitlist} initial={waitlist} tone="auto" onClose={() => setWaitlist(null)} />}
    </ConnectAppsContext.Provider>
  );
}

function ConnectAppsDialog({ onClose, onWaitlist, waitlistOpen }: { onClose: () => void; onWaitlist: (c: WaitlistChannel) => void; waitlistOpen: boolean }) {
  const [waOpen, setWaOpen] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const state = useRef({ onClose, waitlistOpen });
  useEffect(() => {
    state.current = { onClose, waitlistOpen };
  });

  // Focus, Escape, keep Tab inside, stop the page behind from scrolling.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (state.current.waitlistOpen) return; // the waitlist on top handles its own keys
      if (e.key === "Escape") { e.preventDefault(); state.current.onClose(); return; }
      if (e.key !== "Tab" || !card.current) return;
      const items = [...card.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center bg-[rgba(3,6,18,0.62)] p-3 sm:p-4 backdrop-blur-md animate-fade-in"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ca-title"
        aria-describedby="ca-sub"
        className="connect-apps relative max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-[#01C4FA]/25 bg-[#0b1230]/[0.96] p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_40px_rgba(1,196,250,0.14)] backdrop-blur-2xl animate-fade-up light:border-[#233067]/12 light:bg-[#f7f9fc]/[0.98] light:shadow-[0_24px_60px_rgba(35,48,103,0.2)]"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 z-0 h-44 w-72 -translate-x-1/2 rounded-full bg-[#01C4FA]/20 blur-3xl" aria-hidden="true" />
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{ touchAction: "manipulation" }}
          className={`${TOUCH} !absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white light:text-[#233067]/60 light:hover:bg-[#233067]/10`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative z-10">
          <div className="mb-5 pr-10">
            <div className="mb-3 flex items-center gap-2">
              <span className="dash-icon-box h-9 w-9"><Dove className="h-[18px] w-[18px] text-cyan" /></span>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#01C4FA] light:text-[#0A6E96]">Bombin AI</span>
            </div>
            <h2 id="ca-title" className="text-xl sm:text-2xl font-extrabold tracking-tight text-white light:text-[#233067]">
              Connect your sales apps
            </h2>
            <p id="ca-sub" className="mt-1.5 text-sm leading-relaxed text-white/65 light:text-[#233067]/70">
              Let Bombin AI reply and sell on every app your customers use
            </p>
          </div>

          <ul className="space-y-3">
            {APPS.map((app) => (
              <AppRow
                key={app.id}
                app={app}
                expanded={app.id === "whatsapp" && waOpen}
                onConnect={() => (app.waitlist ? onWaitlist(app.waitlist) : setWaOpen((v) => !v))}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function AppRow({ app, expanded, onConnect }: { app: SalesApp; expanded: boolean; onConnect: () => void }) {
  const wa = app.id === "whatsapp";
  const panelId = `ca-${app.id}-panel`;
  return (
    <li className="connect-app-row rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4 light:border-[#233067]/10 light:bg-white">
      <div className="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-3">
        <AppLogo id={app.id} size={44} dot={app.status === "connected"} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-[15px] font-bold text-white light:text-[#233067]">{app.name}</h3>
            <StatusChip status={app.status} />
          </div>
          <p className="mt-0.5 text-[13px] leading-snug text-white/60 light:text-[#233067]/65">{app.does}</p>
        </div>
        <button
          type="button"
          onClick={onConnect}
          aria-expanded={wa ? expanded : undefined}
          aria-controls={wa ? panelId : undefined}
          aria-label={wa ? "Connect WhatsApp" : `Connect ${app.name}: join the waitlist`}
          data-connect={app.id}
          style={{ touchAction: "manipulation" }}
          className={`${TOUCH} col-start-2 sm:col-start-auto justify-self-end inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-5 text-sm transition-all hover:scale-[1.02] ${
            wa ? "btn-whatsapp" : "btn-connect-soon font-semibold"
          }`}
        >
          {wa && <AppGlyph />}
          Connect
        </button>
      </div>

      {wa && expanded && (
        <div
          id={panelId}
          role="status"
          aria-live="polite"
          className="mt-3 rounded-xl border border-[#01C4FA]/25 bg-[#01C4FA]/[0.07] p-3.5 animate-fade-up light:border-[#01C4FA]/30 light:bg-[#01C4FA]/[0.06]"
        >
          <div className="flex items-start gap-3">
            <span className="dash-icon-box h-9 w-9 shrink-0"><Dove className="h-[18px] w-[18px] text-cyan" /></span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-relaxed text-white light:text-[#233067]">
                We&apos;re setting up the official WhatsApp connection. You&apos;ll be one of the first to connect.
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-[13px] text-white/70 light:text-[#233067]/70">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#01C4FA] light:text-[#0A6E96]" aria-hidden="true" />
                We&apos;ll email you as soon as it&apos;s ready.
              </p>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

/* Small white WhatsApp mark for the green button. */
function AppGlyph() {
  return <SocialIcon id="whatsapp" className="h-4 w-4" />;
}
