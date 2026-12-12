"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp, ClipboardList, MessageCircle, RefreshCw } from "lucide-react";
import { CardHeader } from "../CardHeader";
import { naira } from "../../lib/pricing";
import { whatsAppLink } from "../../lib/orders";
import { serviceById } from "../../lib/dashboardServices";

/*
 * Step 5F: "My orders" on the dashboard Services page.
 * Reads only the logged-in customer's own orders from /api/my-orders (the server checks
 * the log-in and filters by user). Shows reference, service, price, date and status.
 */

const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

type Order = {
  reference: string;
  service: string;
  estimatedTotal: number | null;
  monthlyTotal: number | null;
  custom: boolean;
  delivery: string | null;
  status: string;
  createdAt: string;
};

const STATUS: Record<string, { label: string; className: string }> = {
  new: { label: "New", className: "order-chip-new" },
  contacted: { label: "Contacted", className: "order-chip-contacted" },
  confirmed: { label: "Confirmed", className: "order-chip-confirmed" },
  completed: { label: "Completed", className: "order-chip-completed" },
  cancelled: { label: "Cancelled", className: "order-chip-cancelled" },
};

function priceText(o: Order): string {
  if (o.custom) return "Custom quote";
  if (o.estimatedTotal != null && o.monthlyTotal != null) return `${naira(o.estimatedTotal)} + ${naira(o.monthlyTotal)} / month`;
  if (o.estimatedTotal != null) return naira(o.estimatedTotal);
  if (o.monthlyTotal != null) return `${naira(o.monthlyTotal)} / month`;
  return "Price on WhatsApp";
}

function dateText(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

type State = { kind: "loading" } | { kind: "error" } | { kind: "ready"; orders: Order[] };

export default function MyOrders() {
  const [state, setState] = useState<State>({ kind: "loading" });

  const load = useCallback(async () => {
    setState({ kind: "loading" });
    try {
      const { supabase } = await import("../../lib/supabaseClient");
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) return setState({ kind: "error" });
      const res = await fetch("/api/my-orders", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
      if (!res.ok) return setState({ kind: "error" });
      const body = await res.json();
      setState({ kind: "ready", orders: Array.isArray(body?.orders) ? body.orders : [] });
    } catch {
      setState({ kind: "error" });
    }
  }, []);

  useEffect(() => {
    // Fetching on open is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const count = state.kind === "ready" ? state.orders.length : 0;

  return (
    <section aria-labelledby="my-orders-title" className="glass-card dash-card animate-fade-up delay-2" id="my-orders">
      <CardHeader
        icon={ClipboardList}
        title={<span id="my-orders-title">My orders</span>}
        subtitle={state.kind === "ready" && count > 0 ? `${count} order${count === 1 ? "" : "s"} · newest first` : "Orders you place while logged in show here."}
        action={
          state.kind !== "loading" ? (
            <button
              type="button"
              onClick={() => void load()}
              aria-label="Refresh my orders"
              style={{ touchAction: "manipulation" }}
              className={`${TOUCH} flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] text-[var(--text-secondary)] transition-colors hover:border-[#01C4FA]/40 hover:text-[#01C4FA]`}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : undefined
        }
      />

      {state.kind === "loading" && (
        <div className="space-y-2.5" aria-busy="true" aria-label="Loading your orders">
          {[0, 1].map((i) => (
            <div key={i} className="h-[92px] animate-pulse rounded-2xl" style={{ background: "var(--bg-pill)" }} />
          ))}
          <span className="sr-only">Loading your orders</span>
        </div>
      )}

      {state.kind === "error" && (
        <div className="empty-state flex flex-col items-center justify-center gap-2.5 px-4 py-8 text-center">
          <p className="text-sm font-semibold text-[var(--text-secondary)]">We couldn&apos;t load your orders</p>
          <p className="max-w-[280px] text-xs leading-relaxed text-[var(--text-muted)]">Check your connection and try again.</p>
          <button
            type="button"
            onClick={() => void load()}
            style={{ touchAction: "manipulation" }}
            className={`${TOUCH} btn-connect-soon mt-1 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-[13px] font-semibold`}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
        </div>
      )}

      {state.kind === "ready" && state.orders.length === 0 && (
        <div className="empty-state flex flex-col items-center justify-center gap-2.5 px-4 py-8 text-center" data-orders-empty>
          <div className="empty-state-icon">
            <ClipboardList className="h-5 w-5 text-cyan" />
          </div>
          <p className="text-sm font-semibold text-[var(--text-secondary)]">No orders yet</p>
          <p className="max-w-[280px] text-xs leading-relaxed text-[var(--text-muted)]">Pick a service above, build your price and confirm. Your order will show here.</p>
          <a
            href="#services-list"
            style={{ touchAction: "manipulation" }}
            className={`${TOUCH} btn-connect-soon mt-1 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-[13px] font-semibold`}
          >
            Pick a service
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {state.kind === "ready" && state.orders.length > 0 && (
        <ul className="flex flex-col gap-2.5">
          {state.orders.map((o) => {
            const svc = serviceById(o.service);
            const Icon = svc?.icon ?? ClipboardList;
            const chip = STATUS[o.status] ?? STATUS.new;
            return (
              <li
                key={o.reference}
                data-order-row={o.reference}
                className="relative flex flex-col gap-3 overflow-hidden rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between"
                style={{ background: "var(--bg-pill)", border: "1px solid var(--border-card)" }}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="dash-icon-box h-10 w-10 shrink-0">
                    <Icon className="h-5 w-5 text-cyan" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{svc?.name ?? "Service order"}</p>
                      <span className={`order-chip ${chip.className}`}>{chip.label}</span>
                    </div>
                    <p className="mt-0.5 font-mono text-[13px] font-semibold tracking-wide text-[#01C4FA] light:text-[#0a6e96]">{o.reference}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--text-secondary)]">{priceText(o)}</span>
                      <span aria-hidden="true"> · </span>
                      {dateText(o.createdAt)}
                    </p>
                  </div>
                </div>
                <a
                  href={whatsAppLink(`Hello Bombin! I'd like to ask about my order ${o.reference}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp us about order ${o.reference}`}
                  style={{ touchAction: "manipulation" }}
                  className={`${TOUCH} btn-whatsapp inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-[13px] font-bold`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us about this order
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
