/*
 * The sales apps Bombin AI works on (Step 5D-2). One place for names, descriptions and status.
 *
 * Turning on a real connection later is a small change here: set an app's `status`
 * to "connected" (for example from the vendor's saved settings) and every screen
 * follows: the green dot on the top-bar button, the Connect Apps pop-up, the Home
 * "Your apps" card, the Profile list, the Chat tabs and the app filters.
 *
 * Honest by default: WhatsApp is "not_connected" until the official connection is
 * built; the others are "coming_soon" and open the waitlist.
 */
import type { WaitlistChannel } from "./waitlist";

export type AppId = "whatsapp" | "instagram" | "tiktok" | "messenger";
export type AppStatus = "connected" | "not_connected" | "coming_soon";

export type SalesApp = {
  id: AppId;
  name: string;
  /** What Bombin AI does on this app. */
  does: string;
  status: AppStatus;
  /** Coming-soon apps open the waitlist with this channel ticked. */
  waitlist?: WaitlistChannel;
};

/** In this order everywhere. */
export const APPS: SalesApp[] = [
  { id: "whatsapp", name: "WhatsApp", does: "Replies to DMs and closes sales", status: "not_connected" },
  { id: "instagram", name: "Instagram", does: "Replies to DMs and comments", status: "coming_soon", waitlist: "instagram" },
  { id: "tiktok", name: "TikTok", does: "Replies to DMs and comments", status: "coming_soon", waitlist: "tiktok" },
  { id: "messenger", name: "Messenger", does: "Replies to Facebook messages", status: "coming_soon", waitlist: "messenger" },
];

export const STATUS_LABEL: Record<AppStatus, string> = {
  connected: "Connected",
  not_connected: "Not connected",
  coming_soon: "Coming soon",
};

export const appById = (id: AppId) => APPS.find((a) => a.id === id)!;
export const anyConnected = () => APPS.some((a) => a.status === "connected");
