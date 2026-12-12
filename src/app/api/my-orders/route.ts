import { NextResponse, type NextRequest } from "next/server";
import { underRateLimit, visitorKey } from "../../lib/emailServerChecks";
import { getSupabaseAdmin } from "../../lib/supabaseAdmin";
import { getSignedInUserId } from "../../lib/serverAuth";

/*
 * GET /api/my-orders  (Step 5F)
 * Returns ONLY the logged-in customer's own service orders, newest first.
 *
 * - The browser sends its Supabase log-in token as "Authorization: Bearer <token>".
 *   The server checks it with Supabase; no valid log-in = 401.
 * - Reads with the server-only admin client, always filtered by that user's id.
 * - Returns only: reference, service, estimated total, monthly total, custom-quote flag,
 *   delivery estimate, status and date. No names, phone numbers, emails or notes.
 * - Rate-limited per visitor. Nothing personal is ever logged.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const MAX_ORDERS = 50;

export async function GET(request: NextRequest) {
  if (!underRateLimit(`my-orders:${visitorKey(request.headers)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a minute and try again." }, { status: 429, headers: NO_STORE });
  }

  const userId = await getSignedInUserId(request.headers);
  if (!userId) {
    return NextResponse.json({ error: "Please log in again." }, { status: 401, headers: NO_STORE });
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    console.error("my-orders: server key not set");
    return NextResponse.json({ orders: [], available: false }, { headers: NO_STORE });
  }

  const { data, error } = await admin
    .from("service_orders")
    .select("reference, service, estimated_total, monthly_total, is_custom_quote, delivery_estimate, status, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(MAX_ORDERS);

  if (error) {
    // e.g. the Step 5F migration (user_id column) isn't applied yet.
    console.error("my-orders: read failed", error.code ?? "unknown");
    return NextResponse.json({ orders: [], available: false }, { headers: NO_STORE });
  }

  const orders = (data ?? []).map((o) => ({
    reference: String(o.reference),
    service: String(o.service),
    estimatedTotal: typeof o.estimated_total === "number" ? o.estimated_total : o.estimated_total == null ? null : Number(o.estimated_total),
    monthlyTotal: typeof o.monthly_total === "number" ? o.monthly_total : o.monthly_total == null ? null : Number(o.monthly_total),
    custom: !!o.is_custom_quote,
    delivery: o.delivery_estimate ? String(o.delivery_estimate) : null,
    status: String(o.status),
    createdAt: String(o.created_at),
  }));
  return NextResponse.json({ orders, available: true }, { headers: NO_STORE });
}
