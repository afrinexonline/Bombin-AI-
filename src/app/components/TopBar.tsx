"use client";

import { Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import Image from "next/image";
import { useConnectApps } from "./apps/ConnectApps";
import { AppStack } from "./apps/AppUI";
import { anyConnected } from "../lib/apps";

/*
 * Dashboard top bar (Step 5B: layout and look only).
 * Logo (phones), page title on Home, theme switch and the Connect Apps button
 * (Step 5D-2: opens the Connect Apps pop-up; replaces "Connect WhatsApp").
 * Other pages show their own title below, so the bar does not repeat "Dashboard" there.
 */
export default function TopBar() {
  const { openApps } = useConnectApps();
  const connected = anyConnected();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const isHome = pathname === "/dashboard" || pathname === "/";

  return (
    <>
      <header className="px-4 sm:px-6 pt-3 pb-4 sm:pt-4">
        <div className="flex items-center justify-between gap-2">
        {/* Left: logo (phones) and, on Home, the page title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Image
            src="/logo-mark.png"
            alt="Bombin AI"
            width={56}
            height={56}
            className="brand-logo h-11 w-11 sm:h-14 sm:w-14 -mx-1.5 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(1,196,250,0.3)] lg:hidden"
            priority
          />
          {isHome && (
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight leading-tight" style={{ color: "var(--text-primary)" }}>
                Dashboard
              </h1>
              <p className="hidden sm:block text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Welcome back — your AI is warmed up
              </p>
            </div>
          )}
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            className="theme-toggle pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer"
            id="theme-toggle"
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <div className="theme-toggle-knob">
              {theme === "dark" ? <Moon className="w-3 h-3 text-white" /> : <Sun className="w-3 h-3 text-white" />}
            </div>
          </button>

          <button
            onClick={openApps}
            className="btn-connect-apps pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer flex items-center gap-1.5 sm:gap-2.5 text-xs sm:text-sm whitespace-nowrap pl-2 pr-3 min-[390px]:pr-3.5 sm:pl-2.5 sm:pr-5 py-2 sm:py-2.5 rounded-xl font-semibold transition-all hover:scale-[1.02]"
            id="connect-apps"
            aria-haspopup="dialog"
            aria-label={connected ? "Connect Apps (an app is connected)" : "Connect Apps"}
            style={{ touchAction: "manipulation" }}
          >
            <AppStack size={18} />
            <span>Connect Apps</span>
          </button>
        </div>
        </div>
        {/* Phones: greeting on its own line so it is never cut off */}
        {isHome && (
          <p className="sm:hidden text-xs mt-2" style={{ color: "var(--text-muted)" }}>
            Welcome back — your AI is warmed up
          </p>
        )}
      </header>
    </>
  );
}
