import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseUrl, supabaseAnonKey } from "./supabaseClient";

/*
 * Step 5F: who is logged in? (server only)
 * The browser sends the person's Supabase access token as "Authorization: Bearer <token>".
 * We ask Supabase to confirm it. Returns the user id, or null if there is no valid log-in.
 * The token itself is never stored or logged.
 */
export async function getSignedInUserId(headers: Headers): Promise<string | null> {
  const header = headers.get("authorization") ?? "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match || !supabaseUrl || !supabaseAnonKey) return null;
  try {
    const client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await client.auth.getUser(match[1].trim());
    if (error || !data?.user?.id) return null;
    return data.user.id;
  } catch {
    return null;
  }
}
