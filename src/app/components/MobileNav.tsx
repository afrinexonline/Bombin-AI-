"use client";

import { LayoutGrid, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS, isActivePath } from "./navItems";

/*
 * Phone bottom bar (Step 5B): Home, Momentum, Analytics, Profile + Menu.
 * Menu opens a glass sheet with all 8 pages. The sheet closes on a page tap,
 * a tap outside, a swipe down or Escape. While it is open the page behind
 * cannot scroll and the floating dove button hides (html[data-menu-open]).
 */
export default function MobileNav() {
  const pathname = usePathname();
  // The sheet remembers which page it was opened on, so it closes by itself when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const [dragY, setDragY] = useState(0);

  const barItems = NAV_ITEMS.filter((i) => i.inBottomBar);
  const menuOnlyActive = NAV_ITEMS.some((i) => !i.inBottomBar && isActivePath(pathname, i.href));

  const close = useCallback(() => {
    setOpenOn(null);
    setDragY(0);
  }, []);

  // While open: lock page scroll, hide floating buttons, move focus in, trap Tab, Escape closes
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    html.dataset.menuOpen = "true";
    const firstLink = sheetRef.current?.querySelector<HTMLElement>("a[aria-current=page]") ?? sheetRef.current?.querySelector<HTMLElement>("a,button");
    firstLink?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "Tab" && sheetRef.current) {
        const items = [...sheetRef.current.querySelectorAll<HTMLElement>("a,button")];
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const btn = menuBtnRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      delete html.dataset.menuOpen;
      btn?.focus({ preventScroll: true });
    };
  }, [open, close]);

  // Swipe down to close
  const onTouchStart = (e: React.TouchEvent) => {
    dragStart.current = e.touches[0].clientY;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (dragStart.current === null) return;
    setDragY(Math.max(0, e.touches[0].clientY - dragStart.current));
  };
  const onTouchEnd = () => {
    if (dragY > 70) close();
    else setDragY(0);
    dragStart.current = null;
  };

  const tap = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

  return (
    <>
      <nav
        className="mobile-nav fixed bottom-0 left-0 right-0 z-50 lg:hidden grid grid-cols-5 px-1 pt-1.5"
        aria-label="Main menu"
      >
        {barItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              prefetch={true}
              aria-current={isActive ? "page" : undefined}
              className={`nav-item ${tap} flex flex-col items-center justify-center gap-1 min-h-[52px] rounded-xl`}
              style={{ touchAction: "manipulation" }}
              id={`mobile-nav-${item.id}`}
            >
              {isActive && <span className="nav-item-glow" aria-hidden="true" />}
              <Icon className="nav-item-icon w-5 h-5" />
              <span className="text-[10px] font-medium leading-none">{item.short}</span>
            </Link>
          );
        })}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => (open ? close() : setOpenOn(pathname))}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Menu"
          className={`nav-item ${tap} flex flex-col items-center justify-center gap-1 min-h-[52px] rounded-xl`}
          style={{ touchAction: "manipulation", ...(menuOnlyActive && !open ? { color: "var(--accent-text)" } : {}) }}
          id="mobile-nav-menu"
        >
          {(menuOnlyActive || open) && <span className="nav-item-glow" aria-hidden="true" />}
          <LayoutGrid className="nav-item-icon w-5 h-5" />
          <span className="text-[10px] font-medium leading-none">Menu</span>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden">
          <div className="sheet-backdrop fixed inset-0 z-[60]" data-sheet-backdrop onClick={close} />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="All pages"
            className="menu-sheet fixed left-0 right-0 bottom-0 z-[61] px-4 pt-2"
            style={dragY ? { transform: `translateY(${dragY}px)`, transition: "none" } : undefined}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className="flex justify-center py-2">
              <span className="sheet-handle" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between mb-4 px-1">
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                Menu
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className={`${tap} w-10 h-10 rounded-xl flex items-center justify-center glass-pill`}
                style={{ touchAction: "manipulation", color: "var(--text-secondary)" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="grid grid-cols-2 gap-2.5" aria-label="All pages">
              {NAV_ITEMS.map((item, i) => {
                const Icon = item.icon;
                // An odd last item stretches across both columns (with 8 pages none does).
                const wide = NAV_ITEMS.length % 2 === 1 && i === NAV_ITEMS.length - 1;
                const isActive = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    prefetch={true}
                    onClick={close}
                    aria-current={isActive ? "page" : undefined}
                    className={`sheet-item ${tap} flex items-center gap-3 rounded-2xl px-3.5 min-h-[56px] ${wide ? "col-span-2" : ""}`}
                    style={{ touchAction: "manipulation" }}
                    id={`menu-${item.id}`}
                  >
                    <span className="dash-icon-box w-9 h-9">
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
