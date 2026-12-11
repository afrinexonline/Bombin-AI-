import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { underRateLimit, visitorKey } from "../../lib/emailServerChecks";
import { getSupabaseAdmin } from "../../lib/supabaseAdmin";

/*
 * GET /api/keep-alive  (Step 5D-2)
 * Keeps the free Supabase database awake. Supabase pauses a free project after about a
 * week with no activity; a Vercel Cron Job (vercel.json) calls this once a day.
 *
 * - Runs one tiny, harmless read: counts the waitlist rows ("head" request, so no rows
 *   and no personal data ever come back). Answers only "ok" or "error".
 * - If CRON_SECRET is set (Vercel env var), the call must send
 *   "Authorization: Bearer <CRON_SECRET>". Vercel adds this header to its cron calls.
 * - Rate-limited. Nothing is logged except a short error word, never data or secrets.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const reply = (word: "ok" | "error", status: number) =>
  new NextResponse(word, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

function allowed(request: NextRequest): boolean {
  const secret = (process.env.CRON_SECRET ?? "").trim();
  if (!secret) return true; // no secret set yet: open, but rate-limited and harmless
  const got = Buffer.from(request.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function GET(request: NextRequest) {
  if (!underRateLimit(`keep-alive:${visitorKey(request.headers)}`, 6, 60 * 60_000)) return reply("error", 429);
  if (!allowed(request)) return reply("error", 401);

  const admin = getSupabaseAdmin();
  if (!admin) return reply("error", 503);
  try {
    const { error } = await admin.from("waitlist").select("id", { count: "exact", head: true });
    if (error) {
      console.error("keep-alive: database read failed");
      return reply("error", 502);
    }
    return reply("ok", 200);
  } catch {
    console.error("keep-alive: database unreachable");
    return reply("error", 502);
  }
}
