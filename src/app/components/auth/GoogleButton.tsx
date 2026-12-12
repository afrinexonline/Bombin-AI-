"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { clearLocalLoginIfAny } from "../../lib/authEmail";
import { AUTH_MSG, isOffline, withTimeout } from "../../lib/authMessages";
import {
  GOOGLE_CLIENT_ID,
  googleRedirectSignIn,
  loadGoogleScript,
  makeNonce,
  prepareGoogleButton,
} from "../../lib/googleSignIn";
import { useNavTransition } from "./NavTransition";

/*
 * Step 6A: "Continue with Google" / "Sign up with Google".
 *
 * Looks exactly like our own glass button. Google's real sign-in button sits on top of
 * it, almost invisible, so the tap goes straight to Google (its window opens from our
 * page, with the account chooser every time). Google hands back a signed token and
 * Supabase logs the person in with it: no full-page trip through supabase.co.
 *
 * Never hangs: if Google's script can't load, the window is closed, or Supabase can't
 * be reached, a friendly message shows with "Try again" and the older Google sign-in
 * (whole page, account chooser forced) as a fallback.
 */

type Phase =
  | "preparing" // loading Google's script
  | "ready" // waiting for a tap
  | "choosing" // Google's window is open
  | "signing" // Supabase is checking the token
  | "redirecting" // fallback: going to Google's page
  | "unavailable"; // Google's script could not load

type Props = {
  mode: "signin" | "signup";
  /** Tells the pop-up a sign-in is running, so it can't be closed half way. */
  onBusyChange?: (busy: boolean) => void;
};

const GOOGLE_ICON = (
  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const MSG = {
  unavailable: "Google sign-in couldn't load just now.",
  closed: "The Google window was closed. Tap the Google button to pick an account.",
  failed: "We couldn't finish signing you in with Google.",
  slow: "Google's window didn't open?",
};

export default function GoogleButton({ mode, onBusyChange }: Props) {
  const { go, show } = useNavTransition();
  const hasClientId = GOOGLE_CLIENT_ID.length > 0;
  const [phase, setPhase] = useState<Phase>(hasClientId ? "preparing" : "ready");
  const [error, setError] = useState<string | null>(null);
  // "Try again" only where it can help (not after the person closed Google's window).
  const canRetry = error !== null && error !== MSG.closed;
  const [showSlowHint, setShowSlowHint] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const nonceRef = useRef<string>("");
  const tokenRef = useRef<string | null>(null); // kept so "Try again" can retry without reopening Google
  const phaseRef = useRef<Phase>(phase);
  const mounted = useRef(true);
  const prepareRef = useRef<(() => Promise<void>) | null>(null);
  const label = mode === "signup" ? "Sign up with Google" : "Continue with Google";

  const setP = useCallback((p: Phase) => {
    phaseRef.current = p;
    if (mounted.current) setPhase(p);
  }, []);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    const busy = phase === "signing" || phase === "redirecting";
    onBusyChange?.(busy);
  }, [phase, onBusyChange]);

  /* ── Step 2: Supabase checks Google's token, then the brand loader takes over ── */
  const finishWithToken = useCallback(
    async (token: string) => {
      tokenRef.current = token;
      setError(null);
      setShowSlowHint(false);
      setP("signing");
      try {
        window.localStorage.removeItem("bombin-onboarding");
      } catch {
        /* storage blocked */
      }
      const nonce = nonceRef.current;
      const attempt = () =>
        withTimeout(supabase.auth.signInWithIdToken({ provider: "google", token, nonce }), 20000);
      try {
        let { data, error: authError } = await attempt().catch((e) => ({ data: null, error: e }));
        // One quiet retry if the first request was lost on the way (the bad-network case).
        if (authError && !/nonce|token|audience|invalid|expired/i.test(String(authError?.message ?? ""))) {
          ({ data, error: authError } = await attempt().catch((e) => ({ data: null, error: e })));
        }
        if (authError || !data?.session) throw authError ?? new Error("No session");
        tokenRef.current = null;
        // Brand loader straight away (same as email log-in), so the page never flashes
        // while we check whether this person is new.
        show("Signing you in...");

        // New people go to onboarding, people who finished it go to the dashboard.
        let dest = "/dashboard";
        try {
          const { data: profile } = await withTimeout(
            Promise.resolve(
              supabase.from("profiles").select("current_step").eq("id", data.session.user.id).maybeSingle(),
            ),
            8000,
          );
          dest = (profile?.current_step ?? 1) >= 4 ? "/dashboard" : "/onboarding";
        } catch {
          /* the dashboard guard sorts it out */
        }
        go(dest, dest === "/onboarding" ? "Getting things ready..." : "Opening your dashboard...");
        // Stay "signing" until the page changes, so nothing can be pressed twice.
      } catch (err: unknown) {
        void clearLocalLoginIfAny().catch(() => {});
        const msg = String((err as { message?: string })?.message ?? "");
        // A used or expired token can't be retried; a lost request can.
        if (/nonce|token|audience|invalid|expired/i.test(msg)) tokenRef.current = null;
        if (!mounted.current) return;
        setError(isOffline() ? AUTH_MSG.offline : MSG.failed);
        setP(hasClientId && phaseRef.current !== "unavailable" ? "ready" : "unavailable");
        void prepareRef.current?.(); // fresh nonce for the next tap
      }
    },
    [go, show, setP, hasClientId],
  );

  /* ── Step 1: load Google's script and lay its button over ours ── */
  const prepare = useCallback(async () => {
    if (!hasClientId) return;
    try {
      const api = await loadGoogleScript();
      const { raw, hashed } = await makeNonce();
      if (!mounted.current || !overlayRef.current || !wrapRef.current) return;
      nonceRef.current = raw;
      prepareGoogleButton(api, overlayRef.current, {
        hashedNonce: hashed,
        mode,
        width: wrapRef.current.offsetWidth,
        onCredential: (token) => void finishWithToken(token),
      });
      if (phaseRef.current === "preparing" || phaseRef.current === "unavailable") setP("ready");
    } catch {
      if (!mounted.current) return;
      setP("unavailable");
      setError(MSG.unavailable);
    }
  }, [hasClientId, mode, finishWithToken, setP]);

  useEffect(() => {
    prepareRef.current = prepare;
    void prepare();
  }, [prepare]);

  // Redraw Google's button if the pop-up changes width (e.g. phone turned sideways).
  useEffect(() => {
    if (!hasClientId || !wrapRef.current) return;
    let last = wrapRef.current.offsetWidth;
    let t: number | undefined;
    const ro = new ResizeObserver(() => {
      const w = wrapRef.current?.offsetWidth ?? last;
      if (Math.abs(w - last) < 8) return;
      last = w;
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        if (phaseRef.current === "ready") void prepare();
      }, 250);
    });
    ro.observe(wrapRef.current);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, [hasClientId, prepare]);

  /* Tapping Google's button moves focus into its frame: that's how we know it was pressed.
     When focus comes back without a token, the window was closed. */
  const choosingWatch = useRef<number | undefined>(undefined);
  const enterChoosing = useCallback(() => {
    if (phaseRef.current !== "ready") return;
    setError(null);
    setShowSlowHint(false);
    setP("choosing");
    // Watch whether Google's window really opened (our page loses focus or is hidden),
    // and when it is gone again without a token, the person closed it.
    window.clearInterval(choosingWatch.current);
    const started = Date.now();
    let sawAway = false;
    let backAt = 0;
    choosingWatch.current = window.setInterval(() => {
      if (phaseRef.current !== "choosing" || !mounted.current) {
        window.clearInterval(choosingWatch.current);
        return;
      }
      const away = !document.hasFocus() || document.visibilityState === "hidden";
      if (away) {
        sawAway = true;
        backAt = 0;
        return;
      }
      if (sawAway) {
        // Back on our page. Give Google's answer a moment to arrive first.
        if (!backAt) backAt = Date.now();
        if (Date.now() - backAt >= 2500) {
          window.clearInterval(choosingWatch.current);
          setP("ready");
          setError(MSG.closed);
        }
        return;
      }
      if (Date.now() - started >= 3000) {
        // Google's window never opened (blocked, or Google not ready): free the button.
        window.clearInterval(choosingWatch.current);
        setP("ready");
        setShowSlowHint(true);
      }
    }, 400);
  }, [setP]);

  useEffect(() => {
    if (!hasClientId) return;
    const onBlur = () => {
      window.setTimeout(() => {
        const active = document.activeElement;
        if (active instanceof HTMLIFrameElement && overlayRef.current?.contains(active)) enterChoosing();
      }, 0);
    };
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("blur", onBlur);
      window.clearInterval(choosingWatch.current);
    };
  }, [hasClientId, enterChoosing]);

  /* The older whole-page Google sign-in (account chooser forced). */
  const startRedirect = async () => {
    if (phaseRef.current === "redirecting" || phaseRef.current === "signing") return;
    setError(null);
    setShowSlowHint(false);
    setP("redirecting");
    try {
      await googleRedirectSignIn(mode);
      // The browser is leaving for Google. If it somehow doesn't, free the button again.
      window.setTimeout(() => {
        if (mounted.current && phaseRef.current === "redirecting") {
          setP("ready");
          setError(MSG.failed);
        }
      }, 15000);
    } catch {
      setP(hasClientId && nonceRef.current ? "ready" : hasClientId ? "unavailable" : "ready");
      setError(mode === "signup" ? "Google sign-up is not available right now. Please sign up with your email and a password." : AUTH_MSG.googleUnavailable);
    }
  };

  const tryAgain = () => {
    setError(null);
    if (tokenRef.current) {
      void finishWithToken(tokenRef.current);
      return;
    }
    if (phaseRef.current === "unavailable") setP("preparing");
    void prepare();
  };

  // Google's own button takes the tap only when it is drawn and nothing is running.
  const overlayActive = hasClientId && (phase === "ready" || phase === "choosing");
  const working = phase === "preparing" || phase === "choosing" || phase === "signing" || phase === "redirecting";
  const text =
    phase === "signing"
      ? "Signing you in..."
      : phase === "redirecting"
        ? "Opening Google..."
        : phase === "choosing"
          ? "Waiting for Google..."
          : phase === "preparing"
            ? "Getting Google ready..."
            : label;

  // Without Google's button on top, our own button does the work (fallback page sign-in).
  const ownButtonClick = () => {
    if (overlayActive || working) return;
    void startRedirect();
  };

  return (
    <div className="mt-2">
      <div
        ref={wrapRef}
        className="group pointer-events-auto relative z-30 overflow-hidden rounded-xl touch-action-manipulation focus-within:ring-2 focus-within:ring-[#01C4FA]/70 focus-within:ring-offset-0"
        style={{ touchAction: "manipulation" }}
        data-google-button={mode}
        data-phase={phase}
      >
        {/* Our glass button: what people see. */}
        <button
          type="button"
          onClick={ownButtonClick}
          disabled={working}
          aria-hidden={overlayActive ? true : undefined}
          tabIndex={overlayActive ? -1 : 0}
          aria-busy={working || undefined}
          style={{ touchAction: "manipulation" }}
          className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer flex w-full min-h-[46px] items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/[0.08] group-hover:border-white/20 group-hover:bg-white/[0.08] disabled:cursor-wait"
        >
          {working ? (
            <span className="h-5 w-5 shrink-0 rounded-full border-2 border-white/25 border-t-[#01C4FA] animate-spin" aria-hidden="true" />
          ) : (
            GOOGLE_ICON
          )}
          <span aria-live="polite">{text}</span>
        </button>

        {/* Google's real button, laid exactly over ours and nearly invisible. */}
        {hasClientId && (
          <div
            className={`absolute inset-0 z-40 flex items-center justify-center overflow-hidden ${overlayActive ? "pointer-events-auto cursor-pointer" : "pointer-events-none"}`}
            // Taps on Google's button before its frame has loaded land here (not in a frame).
            onClickCapture={enterChoosing}
            style={{ opacity: 0.001 }}
          >
            <div ref={overlayRef} className="origin-center" style={{ transform: "scale(1.12, 1.3)" }} />
          </div>
        )}
      </div>

      {(error || showSlowHint) && (
        <div
          role="alert"
          className="mt-2 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-center text-xs text-rose-100 backdrop-blur-md"
          data-google-error
        >
          <p>{error ?? MSG.slow}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {canRetry && (
              <button
                type="button"
                onClick={tryAgain}
                style={{ touchAction: "manipulation" }}
                className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer min-h-[32px] font-semibold text-[#01C4FA] hover:underline"
              >
                Try again
              </button>
            )}
            <button
              type="button"
              onClick={() => void startRedirect()}
              style={{ touchAction: "manipulation" }}
              className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer min-h-[32px] font-semibold text-white/75 hover:text-white hover:underline"
            >
              Use Google&apos;s full page instead
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
