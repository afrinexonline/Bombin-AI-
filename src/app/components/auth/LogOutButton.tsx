"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Modal from "../ui/Modal";
import { logOut } from "../../lib/authEmail";
import { useNavTransition } from "./NavTransition";

/*
 * Log Out (Step 3E redesign, Step 3D safety kept).
 * - variant="profile": full-width glass button at the bottom of the Profile page.
 * - variant="link": small text link (onboarding, where Profile can't be reached).
 * Both open the same confirmation pop-up. Confirming:
 * 1. The brand loader covers the screen at once (no dashboard or landing flash).
 * 2. The saved login and our own saved notes are wiped from this browser.
 * 3. Straight to the landing page, replacing this page in the history, so the
 *    phone's Back button can't step back into it (and the guards send anyone who
 *    tries to the landing page).
 */
export default function LogOutButton({ variant }: { variant: "profile" | "link" }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    // Give focus back to the button that opened the pop-up.
    requestAnimationFrame(() => opener.current?.focus());
  }, []);

  return (
    <>
      {variant === "profile" ? (
        <button
          ref={opener}
          type="button"
          id="profile-logout"
          onClick={() => setOpen(true)}
          style={{ touchAction: "manipulation" }}
          className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer group flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#01C4FA]/30 bg-[#01C4FA]/[0.07] px-5 py-4 text-base font-semibold text-[#01C4FA] backdrop-blur-xl transition-all hover:border-[#01C4FA]/60 hover:bg-[#01C4FA]/[0.12] hover:shadow-[0_0_24px_rgba(1,196,250,0.25)] active:scale-[0.99] light:border-[#233067]/25 light:bg-white/70 light:text-[#233067] light:hover:border-[#233067]/45 light:hover:bg-white light:hover:shadow-[0_6px_24px_rgba(35,48,103,0.15)]"
        >
          <LogOut className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          Log out
        </button>
      ) : (
        <button
          ref={opener}
          type="button"
          id="onboarding-logout"
          onClick={() => setOpen(true)}
          style={{ touchAction: "manipulation" }}
          className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-white/60 transition-colors hover:text-[#01C4FA] light:text-[#233067]/70 light:hover:text-[#233067]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Log out
        </button>
      )}

      {open && <LogOutDialog onClose={close} />}
    </>
  );
}

function LogOutDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { show } = useNavTransition();
  const busy = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const stayBtn = useRef<HTMLButtonElement>(null);

  const confirm = async () => {
    if (busy.current) return;
    busy.current = true;
    setLeaving(true);
    show("Logging you out...");
    const clean = await logOut();
    if (clean) {
      router.replace("/");
    } else {
      // Supabase couldn't be told (e.g. offline). The login is already wiped from this
      // browser; a full page load makes sure nothing of it stays in memory either.
      window.location.replace("/");
    }
  };

  // Step 5E: the shared pop-up wrapper (components/ui/Modal) handles the X, outside tap,
  // Escape, focus (starts on "No, stay") and the scroll lock.
  return (
    <Modal
      onClose={onClose}
      busy={leaving}
      role="alertdialog"
      labelledBy="logout-title"
      describedBy="logout-text"
      initialFocus={stayBtn}
      overlayClassName=""
      overlayStyle={{ background: "rgba(5, 8, 20, 0.65)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
      panelClassName="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#01C4FA]/25 bg-[#0b1230]/85 p-6 pt-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.55),0_0_40px_rgba(1,196,250,0.12)] backdrop-blur-2xl light:border-[#233067]/15 light:bg-white/90 light:shadow-[0_20px_60px_rgba(35,48,103,0.25)]"
    >
        {/* Soft brand glow (decoration only) */}
        <div className="pointer-events-none absolute -top-16 left-1/2 z-0 h-32 w-56 -translate-x-1/2 rounded-full bg-[#01C4FA]/20 blur-3xl" aria-hidden="true" />

        <div className="relative z-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#01C4FA]/30 bg-[#01C4FA]/10 text-[#01C4FA] shadow-[0_0_24px_rgba(1,196,250,0.25)] light:border-[#233067]/20 light:bg-[#233067]/[0.06] light:text-[#233067]">
            <LogOut className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 id="logout-title" className="text-lg font-bold text-white light:text-[#233067]">
            Are you sure you want to log out?
          </h2>
          <p id="logout-text" className="mt-2 text-sm text-white/60 light:text-[#233067]/70">
            You can log back in any time with your email and password.
          </p>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            <button
              ref={stayBtn}
              type="button"
              onClick={onClose}
              style={{ touchAction: "manipulation" }}
              className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer flex-1 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base font-semibold text-white transition-all hover:bg-white/[0.12] light:border-[#233067]/20 light:bg-[#233067]/[0.05] light:text-[#233067] light:hover:bg-[#233067]/10"
            >
              No, stay
            </button>
            <button
              type="button"
              onClick={confirm}
              style={{ touchAction: "manipulation" }}
              className="pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#01C4FA] to-[#233067] px-4 py-3 text-base font-semibold text-white shadow-[0_0_20px_rgba(1,196,250,0.3)] transition-all hover:shadow-[0_0_28px_rgba(1,196,250,0.45)] active:scale-[0.99]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Log out
            </button>
          </div>
        </div>
    </Modal>
  );
}
