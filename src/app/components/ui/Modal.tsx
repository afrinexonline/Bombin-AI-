"use client";

/*
 * One shared pop-up wrapper for the whole site (Step 5E).
 * Every pop-up gets the same behaviour:
 * - an X button in the TOP-RIGHT corner (40 × 40, easy to tap);
 * - closes on a tap/click outside the card, and on Escape;
 * - while something is being sent (`busy`), outside taps, Escape and X are ignored,
 *   so a request is never cut off half-way;
 * - the page behind can't scroll; focus moves into the pop-up, Tab stays inside, and
 *   focus goes back to whatever opened it when it closes;
 * - pop-ups opened on top of another pop-up: Escape closes only the top one.
 * Each pop-up keeps its own look by passing its card classes (`panelClassName`).
 */
import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Open pop-ups, newest last (only the top one answers Escape / Tab).
const stack: symbol[] = [];
// The card of each open pop-up, same order.
const stackPanels: HTMLElement[] = [];
// How many pop-ups currently lock the page scroll.
let locks = 0;
let saved: [string, string] = ["", ""];

export type ModalProps = {
  onClose: () => void;
  children: ReactNode;
  /** true while sending: outside taps, Escape and the X don't close. */
  busy?: boolean;
  /** id of the pop-up's heading (preferred), or a plain label. */
  labelledBy?: string;
  label?: string;
  describedBy?: string;
  role?: "dialog" | "alertdialog";
  /** Classes for the card itself (look, size, padding). */
  panelClassName: string;
  /** Classes for the dimmed backdrop (default: dark see-through + light blur). */
  overlayClassName?: string;
  overlayStyle?: CSSProperties;
  /** Where the card sits (default: centred, 16px gap round the edges). */
  layoutClassName?: string;
  /** Stacking level of the whole pop-up. */
  zClassName?: string;
  /** Colours of the X (follow the pop-up's light/dark look). */
  closeClassName?: string;
  /** Where focus goes first (default: the first field or button in the card). */
  initialFocus?: RefObject<HTMLElement | null>;
  panelRef?: RefObject<HTMLDivElement | null>;
  panelId?: string;
  /** Keep the shared X off (only for pop-ups that draw their own X in the top-right). */
  hideClose?: boolean;
};

export default function Modal({
  onClose,
  children,
  busy = false,
  labelledBy,
  label,
  describedBy,
  role = "dialog",
  panelClassName,
  overlayClassName = "bg-[rgba(3,6,18,0.62)] backdrop-blur-md",
  overlayStyle,
  layoutClassName = "items-center p-4",
  zClassName = "z-[150]",
  closeClassName = "text-white/60 hover:bg-white/10 hover:text-white light:text-[#233067]/60 light:hover:bg-[#233067]/10 light:hover:text-[#233067]",
  initialFocus,
  panelRef,
  panelId,
  hideClose = false,
}: ModalProps) {
  const ownPanel = useRef<HTMLDivElement>(null);
  const panel = panelRef ?? ownPanel;
  const closeRef = useRef(onClose);
  const busyRef = useRef(busy);
  const downOnBackdrop = useRef(false);

  useEffect(() => {
    closeRef.current = onClose;
    busyRef.current = busy;
  });

  useEffect(() => {
    const me = Symbol("modal");
    stack.push(me);
    const myPanel = panel.current;
    if (myPanel) stackPanels.push(myPanel);
    const opener = document.activeElement as HTMLElement | null;

    // Lock the page behind (counted, so pop-ups on top of pop-ups unlock correctly).
    const html = document.documentElement;
    if (locks++ === 0) {
      saved = [html.style.overflow, document.body.style.overflow];
      html.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }

    // Focus into the pop-up.
    const first = initialFocus?.current ?? panel.current?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel.current)?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== me) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (!busyRef.current) closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!items.length) { e.preventDefault(); return; }
      const a = items[0], z = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === a || !inside)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && (document.activeElement === z || !inside)) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      const i = stack.indexOf(me);
      if (i >= 0) stack.splice(i, 1);
      const pi = myPanel ? stackPanels.indexOf(myPanel) : -1;
      if (pi >= 0) stackPanels.splice(pi, 1);
      if (--locks === 0) {
        html.style.overflow = saved[0];
        document.body.style.overflow = saved[1];
      }
      // Give focus back to what opened the pop-up (if it is still on the page and no other
      // pop-up has opened in its place, e.g. "Log In" → "Start Selling").
      requestAnimationFrame(() => {
        const top = stackPanels[stackPanels.length - 1];
        if (top && top.contains(document.activeElement)) return;
        if (opener && document.contains(opener) && opener !== document.body) opener.focus({ preventScroll: true });
      });
    };
    // Runs once per opening; the latest onClose/busy are read through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <div
      className={`fixed inset-0 ${zClassName} flex justify-center animate-fade-in ${layoutClassName} ${overlayClassName}`}
      style={overlayStyle}
      // Close only when the tap both starts and ends on the dimmed area (dragging out of a
      // text box doesn't close it). Works for mouse and touch.
      onPointerDown={(e) => { downOnBackdrop.current = e.target === e.currentTarget; }}
      onClick={(e) => {
        const ok = downOnBackdrop.current && e.target === e.currentTarget;
        downOnBackdrop.current = false;
        if (ok && !busyRef.current) closeRef.current();
      }}
    >
      <div
        ref={panel}
        id={panelId}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : label}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={`${panelClassName} outline-none`}
      >
        {!hideClose && (
          <button
            type="button"
            onClick={() => { if (!busyRef.current) closeRef.current(); }}
            disabled={busy}
            aria-label="Close"
            data-modal-close=""
            style={{ touchAction: "manipulation", position: "absolute", top: 12, right: 12 }}
            className={`pointer-events-auto z-30 flex h-10 w-10 cursor-pointer touch-action-manipulation items-center justify-center rounded-full transition-colors disabled:opacity-40 ${closeClassName}`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        {children}
      </div>
    </div>,
    document.body,
  );
}
