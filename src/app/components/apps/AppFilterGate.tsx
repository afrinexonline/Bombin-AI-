"use client";

/*
 * App filter for Momentum and Analytics (Step 5D-2): All / WhatsApp / Instagram / TikTok / Messenger.
 * "All" and live apps show the page as before (charts and empty states unchanged).
 * A coming-soon app shows a friendly "Coming soon" note with a waitlist button instead.
 */
import { useState, type ReactNode } from "react";
import { appById, type AppId } from "../../lib/apps";
import { AppPills, ComingSoonPanel, TOUCH } from "./AppUI";
import { useConnectApps } from "./ConnectApps";

export default function AppFilterGate({ what, children }: { what: string; children: ReactNode }) {
  const [app, setApp] = useState<"all" | AppId>("all");
  const { openWaitlist } = useConnectApps();
  const picked = app === "all" ? null : appById(app);
  const soon = picked?.status === "coming_soon" ? picked : null;

  return (
    <>
      <div className="animate-fade-up delay-1">
        <AppPills label={`Show ${what} for`} value={app} onChange={setApp} />
      </div>
      {soon ? (
        <div className="glass-card dash-card animate-fade-up" role="status">
          <ComingSoonPanel
            id={soon.id}
            title={`${soon.name} ${what} are coming soon`}
            message={`When the ${soon.name} assistant launches, its ${what} will show here alongside WhatsApp.`}
            action={
              <button
                type="button"
                onClick={() => soon.waitlist && openWaitlist(soon.waitlist)}
                style={{ touchAction: "manipulation" }}
                className={`btn-connect-soon ${TOUCH} mt-1 inline-flex min-h-[42px] items-center rounded-xl px-5 text-sm font-semibold`}
              >
                Join the waitlist
              </button>
            }
          />
        </div>
      ) : (
        children
      )}
    </>
  );
}
