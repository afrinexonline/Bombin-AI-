"use client";

import Image from "next/image";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../ThemeProvider";
import { NavMenus, NavMobileButton } from "./ServicesMenu";

/*
 * The one top bar for every public page (Step 4A; Step 5D-1: shared by the landing page too).
 *   logo · Products ▾ · Solutions ▾ · Pricing · Resources ▾ · Log In · Start Selling
 * Phones and tablets: the menus live in the glass sheet behind the menu icon.
 *
 * tone="dark": always-dark pages (landing, pricing, solutions, about...).
 * tone="auto": follows the light/dark theme and shows the sun/moon switch (service pages).
 * onLogin / onSignup: the landing page opens its pop-ups in place; elsewhere the buttons
 * go to the landing page and open them there (/?login=1, /?signup=1).
 */
const TOUCH = "pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer";

export default function SiteHeader({
  tone = "auto",
  onLogin,
  onSignup,
  brandHeading = false,
  sticky = true,
}: {
  tone?: "dark" | "auto";
  onLogin?: () => void;
  onSignup?: () => void;
  /** The landing page shows the brand name as its main heading (h1). */
  brandHeading?: boolean;
  sticky?: boolean;
}) {
  const auto = tone === "auto";
  const Brand = brandHeading ? "h1" : "span";
  const loginCls = `${TOUCH} whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium sm:px-3.5 sm:py-2 sm:text-sm text-white backdrop-blur-md transition-colors hover:bg-white/[0.08] ${auto ? "light:border-[#233067]/15 light:bg-white/70 light:text-[#233067]" : ""}`;
  const signupCls = `${TOUCH} btn-gradient whitespace-nowrap px-3 py-1.5 text-xs font-bold text-white sm:px-4 sm:py-2 sm:text-sm`;

  return (
    <header
      className={`${sticky ? "sticky top-0" : "relative"} z-50 w-full border-b backdrop-blur-xl ${
        auto ? "border-[var(--border-card)] bg-[var(--bg-body)]/70" : "border-white/[0.07] bg-[#05070f]/60"
      }`}
    >
      <div className="mx-auto flex min-h-[4.25rem] max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-8">
        <Link href="/" style={{ touchAction: "manipulation" }} className={`${TOUCH} flex min-w-0 items-center gap-2 sm:gap-3`} aria-label="Bombin AI home">
          <Image src="/logo-mark.png" alt="" width={56} height={56} className="brand-logo -mx-1.5 h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(1,196,250,0.35)] sm:h-14 sm:w-14" priority />
          <span className="min-w-0">
            <Brand className={`block truncate text-base font-extrabold leading-tight tracking-tight text-white sm:text-lg ${auto ? "light:text-[#233067]" : ""}`}>
              Bombin <span className="text-[#01C4FA]">AI</span>
            </Brand>
            <span className={`hidden text-[10px] text-slate-400 min-[380px]:block sm:text-xs ${auto ? "light:text-[#233067]/60" : ""}`}>AI Sales Closer</span>
          </span>
        </Link>

        <NavMenus tone={tone} />

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {auto && <ThemeSwitch />}
          {onLogin ? (
            <button type="button" onClick={onLogin} style={{ touchAction: "manipulation" }} className={loginCls}>Log In</button>
          ) : (
            <Link href="/?login=1" style={{ touchAction: "manipulation" }} className={loginCls}>Log In</Link>
          )}
          {onSignup ? (
            <button type="button" onClick={onSignup} style={{ touchAction: "manipulation" }} className={signupCls}>Start Selling</button>
          ) : (
            <Link href="/?signup=1" style={{ touchAction: "manipulation" }} className={signupCls}>Start Selling</Link>
          )}
          <NavMobileButton tone={tone} onLogin={onLogin} onSignup={onSignup} />
        </div>
      </div>
    </header>
  );
}

function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      style={{ touchAction: "manipulation" }}
      className={`${TOUCH} flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#01C4FA] backdrop-blur-md transition-colors hover:bg-white/[0.08] light:border-[#233067]/15 light:bg-white/70 light:text-[#233067]`}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
