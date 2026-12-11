"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import WaitlistDialog from "./WaitlistDialog";
import type { WaitlistChoice } from "../../lib/waitlist";
import { PRODUCTS, RESOURCES, SOLUTIONS_BY_TYPE, SOLUTIONS_USE_CASES, type NavLink } from "./navData";

/*
 * Site menus (Step 4A "Services" menu; Step 5D-1: Products, Solutions, Pricing, Resources).
 * - <NavMenus>: the menu row for computers (lg and up). One dropdown open at a time.
 * - <NavMobileButton>: menu icon + glass sheet for phones and tablets (below lg), with
 *   Products, Solutions and Resources as groups that open and close.
 * Dropdowns close on outside tap/click and Escape, and work with the keyboard
 * (Enter/Space/Arrow Down to open, arrows to move, Escape to close).
 * tone="dark" for the always-dark pages; "auto" follows the light/dark theme.
 */

type Tone = "dark" | "auto";
type MenuKey = "products" | "solutions" | "resources";

const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

/** One row in a panel or the sheet. */
function NavRow({ s, tone, onPick, onWaitlist, big }: { s: NavLink; tone: Tone; onPick: () => void; onWaitlist: (c: WaitlistChoice) => void; big?: boolean }) {
  const Icon = s.icon;
  const auto = tone === "auto";
  const inner = (
    <>
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl border border-[#01C4FA]/25 bg-[#01C4FA]/10 text-[#01C4FA] shadow-[0_0_16px_rgba(1,196,250,0.15)] transition-shadow group-hover:shadow-[0_0_20px_rgba(1,196,250,0.35)] ${big ? "h-10 w-10" : "h-9 w-9"} ${auto ? "light:border-[#233067]/15 light:bg-[#01C4FA]/[0.08] light:text-[#0a6e96]" : ""}`}
        aria-hidden="true"
      >
        <Icon className={big ? "h-5 w-5" : "h-[18px] w-[18px]"} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 font-semibold ${big ? "text-[15px]" : "text-sm"} text-white ${auto ? "light:text-[#233067]" : ""}`}>
          {s.label}
          {s.soon && (
            <span className={`rounded-full border border-[#01C4FA]/30 bg-[#01C4FA]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#01C4FA] ${auto ? "light:border-[#233067]/20 light:bg-[#233067]/[0.06] light:text-[#233067]" : ""}`}>
              Coming soon
            </span>
          )}
        </span>
        <span className={`mt-0.5 block text-xs leading-snug text-white/60 ${auto ? "light:text-[#233067]/65" : ""}`}>{s.description}</span>
      </span>
    </>
  );
  const rowClass = `group flex w-full items-center gap-3 rounded-xl px-3 ${big ? "py-2.5" : "py-2"} text-left outline-none transition-colors`;
  const hover = `${TOUCH} hover:bg-[#01C4FA]/10 focus-visible:bg-[#01C4FA]/12 focus-visible:ring-2 focus-visible:ring-[#01C4FA]/60 ${auto ? "light:hover:bg-[#233067]/[0.05]" : ""}`;
  if (s.waitlist) {
    const choice = s.waitlist;
    return (
      <button type="button" role="menuitem" aria-haspopup="dialog" onClick={() => onWaitlist(choice)} style={{ touchAction: "manipulation" }} className={`${rowClass} ${hover}`}>
        {inner}
      </button>
    );
  }
  if (!s.href) return null;
  return (
    <Link href={s.href} role="menuitem" onClick={onPick} style={{ touchAction: "manipulation" }} className={`${rowClass} ${hover}`}>
      {inner}
    </Link>
  );
}

function GroupTitle({ children, tone }: { children: React.ReactNode; tone: Tone }) {
  return (
    <p className={`px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#01C4FA]/90 ${tone === "auto" ? "light:text-[#0a6e96]" : ""}`}>{children}</p>
  );
}

/** What each menu shows. `wide` panels use two columns on computers. */
function MenuBody({ k, tone, onPick, onWaitlist, big }: { k: MenuKey; tone: Tone; onPick: () => void; onWaitlist: (c: WaitlistChoice) => void; big?: boolean }) {
  const row = (s: NavLink) => <NavRow key={s.label} s={s} tone={tone} onPick={onPick} onWaitlist={onWaitlist} big={big} />;
  if (k === "products") return <div className="flex flex-col gap-0.5">{PRODUCTS.map(row)}</div>;
  if (k === "solutions")
    return (
      <div className={big ? "flex flex-col gap-2" : "grid grid-cols-2 gap-x-2"}>
        <div className="flex flex-col gap-0.5">
          <GroupTitle tone={tone}>By business type</GroupTitle>
          {SOLUTIONS_BY_TYPE.map(row)}
        </div>
        <div className="flex flex-col gap-0.5">
          <GroupTitle tone={tone}>Use cases</GroupTitle>
          {SOLUTIONS_USE_CASES.map(row)}
        </div>
      </div>
    );
  return <div className={big ? "flex flex-col gap-0.5" : "grid grid-cols-2 gap-x-2 gap-y-0.5"}>{RESOURCES.map(row)}</div>;
}

const LABELS: Record<MenuKey, string> = { products: "Products", solutions: "Solutions", resources: "Resources" };
const WIDTHS: Record<MenuKey, string> = { products: "w-[390px]", solutions: "w-[720px]", resources: "w-[620px]" };

/** Arrow-key movement between the clickable rows of a menu. */
function useMenuKeys(container: React.RefObject<HTMLElement | null>, close: () => void) {
  return useCallback(
    (e: React.KeyboardEvent) => {
      const items = Array.from(container.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
      else if (e.key === "Home") { e.preventDefault(); items[0]?.focus(); }
      else if (e.key === "End") { e.preventDefault(); items[items.length - 1]?.focus(); }
      else if (e.key === "Escape") { e.preventDefault(); close(); }
    },
    [container, close],
  );
}

/** One dropdown: trigger button + glass panel. */
function Dropdown({ k, tone, open, setOpen, onWaitlist }: { k: MenuKey; tone: Tone; open: boolean; setOpen: (v: boolean) => void; onWaitlist: (c: WaitlistChoice) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const auto = tone === "auto";

  const close = useCallback(() => { setOpen(false); button.current?.focus(); }, [setOpen]);
  const onKeys = useMenuKeys(panel, close);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, setOpen]);

  const openAndFocus = () => {
    flushSync(() => setOpen(true));
    panel.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  };

  return (
    <div ref={wrap} className="relative" onBlur={(e) => { if (open && !wrap.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); }
          else if (e.key === "ArrowDown" || ((e.key === "Enter" || e.key === " ") && !open)) { e.preventDefault(); openAndFocus(); }
        }}
        style={{ touchAction: "manipulation" }}
        className={`${TOUCH} flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white xl:px-3.5 ${open ? "bg-white/[0.06] text-white" : ""} ${auto ? "light:text-[#233067]/80 light:hover:bg-[#233067]/[0.06] light:hover:text-[#233067]" : ""}`}
      >
        {LABELS[k]}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180 text-[#01C4FA]" : ""}`} aria-hidden="true" />
      </button>

      <div
        ref={panel}
        id={id}
        role="menu"
        aria-label={LABELS[k]}
        onKeyDown={onKeys}
        // Visible at once on open (so keyboard focus can move in), hidden only after the fade-out.
        style={{ transition: `opacity 200ms ease, transform 200ms ease, visibility 0s linear ${open ? "0s" : "200ms"}` }}
        className={`nav-panel absolute left-1/2 top-full z-[60] mt-3 ${WIDTHS[k]} max-w-[calc(100vw-2rem)] -translate-x-1/2 origin-top rounded-2xl border border-[#01C4FA]/20 bg-[#0b1230]/[0.97] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_36px_rgba(1,196,250,0.16)] backdrop-blur-2xl ${open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"} ${auto ? "light:border-[#233067]/12 light:bg-white/[0.97] light:shadow-[0_24px_60px_rgba(35,48,103,0.18),0_0_28px_rgba(1,196,250,0.14)]" : ""}`}
      >
        <div className="pointer-events-none absolute -top-10 left-1/2 z-0 h-24 w-56 -translate-x-1/2 rounded-full bg-[#01C4FA]/15 blur-3xl" aria-hidden="true" />
        <div className="relative z-10">
          <MenuBody k={k} tone={tone} onPick={() => setOpen(false)} onWaitlist={(c) => { setOpen(false); onWaitlist(c); }} />
        </div>
      </div>
    </div>
  );
}

/** The menu row for computers: Products ▾ · Solutions ▾ · Pricing · Resources ▾ */
export function NavMenus({ tone = "auto" }: { tone?: Tone }) {
  const [openKey, setOpenKey] = useState<MenuKey | null>(null);
  const [waitlist, setWaitlist] = useState<WaitlistChoice | null>(null);
  const auto = tone === "auto";
  const setter = (k: MenuKey) => (v: boolean) => setOpenKey((cur) => (v ? k : cur === k ? null : cur));
  return (
    <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
      <Dropdown k="products" tone={tone} open={openKey === "products"} setOpen={setter("products")} onWaitlist={setWaitlist} />
      <Dropdown k="solutions" tone={tone} open={openKey === "solutions"} setOpen={setter("solutions")} onWaitlist={setWaitlist} />
      <Link
        href="/pricing"
        style={{ touchAction: "manipulation" }}
        className={`${TOUCH} rounded-xl px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white xl:px-3.5 ${auto ? "light:text-[#233067]/80 light:hover:bg-[#233067]/[0.06] light:hover:text-[#233067]" : ""}`}
      >
        Pricing
      </Link>
      <Dropdown k="resources" tone={tone} open={openKey === "resources"} setOpen={setter("resources")} onWaitlist={setWaitlist} />
      {waitlist && <WaitlistDialog initial={waitlist} tone={tone} onClose={() => setWaitlist(null)} />}
    </nav>
  );
}

/** Menu icon + glass sheet for phones and tablets. */
export function NavMobileButton({ tone = "auto", onLogin, onSignup }: { tone?: Tone; onLogin?: () => void; onSignup?: () => void }) {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<MenuKey | null>(null);
  const [waitlist, setWaitlist] = useState<WaitlistChoice | null>(null);
  const [shown, setShown] = useState(false); // for the slide-in animation
  const sheet = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const auto = tone === "auto";

  const close = useCallback(() => {
    setShown(false);
    setTimeout(() => { setOpen(false); button.current?.focus(); }, 220);
  }, []);
  const onKeys = useMenuKeys(sheet, close);
  const leave = () => { setShown(false); setOpen(false); };

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => {
      setShown(true);
      sheet.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    });
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      html.style.overflow = prev[0];
      document.body.style.overflow = prev[1];
    };
  }, [open]);

  const groupBtn = `${TOUCH} flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-semibold text-white transition-colors hover:bg-white/[0.06] ${auto ? "light:text-[#233067] light:hover:bg-[#233067]/[0.05]" : ""}`;
  const account = `${TOUCH} flex w-full items-center justify-center rounded-xl py-3 text-base font-semibold`;

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        style={{ touchAction: "manipulation" }}
        className={`${TOUCH} flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white backdrop-blur-md transition-colors hover:bg-white/[0.08] lg:hidden ${auto ? "light:border-[#233067]/15 light:bg-white/70 light:text-[#233067]" : ""}`}
      >
        <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      {open &&
        createPortal(
          <div
            className={`fixed inset-0 z-[140] flex items-end justify-center transition-colors duration-200 lg:hidden ${shown ? "bg-[rgba(3,6,18,0.6)] backdrop-blur-md" : "bg-transparent"}`}
            onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <div
              ref={sheet}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              onKeyDown={onKeys}
              className={`relative flex max-h-[88dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-b-0 border-[#01C4FA]/20 bg-[#0b1230]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.5),0_0_32px_rgba(1,196,250,0.12)] backdrop-blur-2xl transition-transform duration-200 ease-out ${shown ? "translate-y-0" : "translate-y-full"} ${auto ? "light:border-[#233067]/12 light:bg-white/95" : ""}`}
            >
              <div className="pointer-events-none absolute -top-12 left-1/2 z-0 h-28 w-56 -translate-x-1/2 rounded-full bg-[#01C4FA]/15 blur-3xl" aria-hidden="true" />
              <div className="relative z-10 shrink-0 px-3 pt-3">
                <div className={`mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15 ${auto ? "light:bg-[#233067]/15" : ""}`} aria-hidden="true" />
                <div className="flex items-center justify-between px-2 pb-1">
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] text-[#01C4FA] ${auto ? "light:text-[#0a6e96]" : ""}`}>Menu</p>
                  <button
                    type="button"
                    data-close
                    onClick={close}
                    aria-label="Close menu"
                    style={{ touchAction: "manipulation" }}
                    className={`${TOUCH} flex h-10 w-10 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white ${auto ? "light:text-[#233067]/70 light:hover:bg-[#233067]/10" : ""}`}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav aria-label="Main" className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-2">
                {(["products", "solutions", "pricing", "resources"] as const).map((g) => {
                  if (g === "pricing")
                    return (
                      <Link key={g} href="/pricing" onClick={leave} style={{ touchAction: "manipulation" }} className={groupBtn}>
                        Pricing
                      </Link>
                    );
                  const isOpen = group === g;
                  const regionId = `sheet-${g}`;
                  return (
                    <div key={g} className={`border-b border-white/[0.06] last:border-b-0 ${auto ? "light:border-[#233067]/[0.07]" : ""}`}>
                      <button type="button" aria-expanded={isOpen} aria-controls={regionId} onClick={() => setGroup(isOpen ? null : g)} style={{ touchAction: "manipulation" }} className={groupBtn}>
                        {LABELS[g]}
                        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#01C4FA]" : "text-white/50"} ${auto && !isOpen ? "light:text-[#233067]/45" : ""}`} aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <div id={regionId} role="menu" aria-label={LABELS[g]} className="nav-sheet-group pb-2">
                          <MenuBody k={g} tone={tone} big onPick={leave} onWaitlist={(c) => { leave(); setWaitlist(c); }} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className={`relative z-10 grid shrink-0 grid-cols-2 gap-2 border-t border-white/10 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 ${auto ? "light:border-[#233067]/10" : ""}`}>
                {onLogin ? (
                  <button type="button" onClick={() => { leave(); onLogin(); }} style={{ touchAction: "manipulation" }} className={`${account} border border-white/12 bg-white/[0.05] text-white`}>
                    Log In
                  </button>
                ) : (
                  <Link href="/?login=1" onClick={leave} style={{ touchAction: "manipulation" }} className={`${account} border border-white/12 bg-white/[0.05] text-white ${auto ? "light:border-[#233067]/15 light:bg-[#233067]/[0.04] light:text-[#233067]" : ""}`}>
                    Log In
                  </Link>
                )}
                {onSignup ? (
                  <button type="button" onClick={() => { leave(); onSignup(); }} style={{ touchAction: "manipulation" }} className={`${account} btn-gradient font-bold text-white`}>
                    Start Selling
                  </button>
                ) : (
                  <Link href="/?signup=1" onClick={leave} style={{ touchAction: "manipulation" }} className={`${account} btn-gradient font-bold text-white`}>
                    Start Selling
                  </Link>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
      {waitlist && <WaitlistDialog initial={waitlist} tone={tone} onClose={() => setWaitlist(null)} />}
    </>
  );
}
