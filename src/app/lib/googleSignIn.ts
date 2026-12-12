"use client";

import { supabase } from "./supabaseClient";

/*
 * Step 6A: Google sign-in on our own page (Google Identity Services).
 *
 * Google's own sign-in window opens from our page and hands us a signed Google
 * ID token; Supabase checks it (signInWithIdToken). No full-page trip through
 * the supabase.co address, so Google's screen names our site, not Supabase.
 *
 * Only the public Web client ID is used here (NEXT_PUBLIC_GOOGLE_CLIENT_ID).
 * The client secret is never needed in the browser and must never be put here.
 */

export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

const SCRIPT_SRC = "https://accounts.google.com/gsi/client";
const SCRIPT_TIMEOUT_MS = 10000;

/* The small part of Google's script we use. */
type GoogleCredentialResponse = { credential?: string };
type GoogleIdApi = {
  initialize: (config: Record<string, unknown>) => void;
  renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
  disableAutoSelect: () => void;
  cancel: () => void;
};
type GoogleGlobal = { accounts?: { id?: GoogleIdApi } };

function googleId(): GoogleIdApi | null {
  if (typeof window === "undefined") return null;
  return (window as unknown as { google?: GoogleGlobal }).google?.accounts?.id ?? null;
}

let scriptPromise: Promise<GoogleIdApi> | null = null;

/**
 * Load Google's sign-in script once. Rejects (never hangs) if it isn't ready in time.
 * A slow download is left running, so "Try again" picks it up instead of starting over;
 * a failed one is removed so "Try again" loads it afresh.
 */
export function loadGoogleScript(): Promise<GoogleIdApi> {
  const ready = googleId();
  if (ready) return Promise.resolve(ready);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<GoogleIdApi>((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    const s = script;
    const cleanup = () => {
      window.clearTimeout(timer);
      s.removeEventListener("load", onLoad);
      s.removeEventListener("error", onError);
    };
    const onLoad = () => {
      cleanup();
      const api = googleId();
      if (api) return resolve(api);
      scriptPromise = null;
      reject(new Error("google-script"));
    };
    const onError = () => {
      cleanup();
      scriptPromise = null;
      s.remove();
      reject(new Error("google-script"));
    };
    const timer = window.setTimeout(() => {
      cleanup();
      scriptPromise = null; // keep downloading; the next try waits on the same script
      reject(new Error("google-script-slow"));
    }, SCRIPT_TIMEOUT_MS);
    s.addEventListener("load", onLoad);
    s.addEventListener("error", onError);
  });
  return scriptPromise;
}

/**
 * A fresh nonce for one sign-in: Google gets the hashed one (inside its token),
 * Supabase gets the raw one and checks they match, so a token can't be replayed.
 */
export async function makeNonce(): Promise<{ raw: string; hashed: string }> {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const raw = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  const hashed = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return { raw, hashed };
}

/** Set Google up for one attempt and draw its (invisible) button into `parent`. */
export function prepareGoogleButton(
  api: GoogleIdApi,
  parent: HTMLElement,
  opts: { hashedNonce: string; mode: "signin" | "signup"; width: number; onCredential: (token: string) => void },
) {
  api.initialize({
    client_id: GOOGLE_CLIENT_ID,
    nonce: opts.hashedNonce,
    callback: (res: GoogleCredentialResponse) => {
      if (res?.credential) opts.onCredential(res.credential);
    },
    ux_mode: "popup",
    // Always let people choose the account (no automatic sign-in, no One Tap).
    auto_select: false,
    cancel_on_tap_outside: true,
    context: opts.mode === "signup" ? "signup" : "signin",
    itp_support: true,
  });
  api.disableAutoSelect();
  parent.innerHTML = "";
  api.renderButton(parent, {
    type: "standard",
    theme: "filled_black",
    size: "large",
    shape: "rectangular",
    text: opts.mode === "signup" ? "signup_with" : "continue_with",
    logo_alignment: "center",
    width: Math.max(200, Math.min(400, Math.round(opts.width))),
  });
}

/** Called on log-out: Google must not pick the last account by itself next time. */
export function stopGoogleAutoSelect() {
  try {
    googleId()?.disableAutoSelect();
  } catch {
    /* Google's script not on this page: nothing to do */
  }
}

/** The older way (full page through Google), kept as a fallback. Always shows the account chooser. */
export async function googleRedirectSignIn(mode: "signin" | "signup") {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}${mode === "signup" ? "/onboarding" : "/dashboard"}`,
      queryParams: { prompt: "select_account" },
    },
  });
  if (error) throw error;
}
