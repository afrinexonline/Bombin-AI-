/*
 * Waitlist helpers shared by the pop-up (browser) and /api/waitlist (server). Step 4B.
 * Step 5D-1: Messenger added; the pop-up ticks any of Instagram, TikTok, Messenger.
 * No secrets here: this file runs in both places.
 */
import { checkContact, type ContactErrors } from "./orders";

export type WaitlistChannel = "instagram" | "tiktok" | "messenger";
/** What a "Join the waitlist" button pre-ticks. "both" is the old Step 4B value (Instagram + TikTok). */
export type WaitlistChoice = WaitlistChannel | "both";

/** Step 5D-1: the pop-up is a multi-select of these. */
export const WAITLIST_CHANNELS: { id: WaitlistChannel; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "messenger", label: "Messenger" },
];

const ALL: WaitlistChannel[] = WAITLIST_CHANNELS.map((c) => c.id);

export interface WaitlistInput {
  name: string;
  whatsapp: string;
  email: string;
  channels: WaitlistChannel[];
}

export type WaitlistErrors = Pick<ContactErrors, "name" | "whatsapp" | "email"> & { choice?: string };

/** The channels a pre-tick choice stands for ("both" = Instagram and TikTok). */
export function channelsFor(choice: WaitlistChoice): WaitlistChannel[] {
  return choice === "both" ? ["instagram", "tiktok"] : [choice];
}

/** Reads the ticked channels: the new `channels` list, or the old single `choice` (pages opened before 5D-1). */
function readChannels(input: { channels?: unknown; choice?: unknown }): WaitlistChannel[] | null {
  let list: unknown[] | null = null;
  if (Array.isArray(input.channels)) list = input.channels;
  else if (input.choice === "both" || ALL.includes(input.choice as WaitlistChannel)) list = channelsFor(input.choice as WaitlistChoice);
  if (!list || list.length === 0 || list.length > ALL.length) return null;
  if (!list.every((c) => ALL.includes(c as WaitlistChannel))) return null;
  return ALL.filter((c) => list!.includes(c)); // no repeats, fixed order
}

/** Same checks as the order form: name, WhatsApp number (Nigerian or international), optional email. */
export function checkWaitlist(input: { name?: unknown; whatsapp?: unknown; email?: unknown; channels?: unknown; choice?: unknown }):
  | { ok: true; value: WaitlistInput }
  | { ok: false; errors: WaitlistErrors } {
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const contact = checkContact({ name: str(input.name), whatsapp: str(input.whatsapp), email: str(input.email), business: "", notes: "" });
  const channels = readChannels(input);
  if (!contact.ok || !channels) {
    const errors: WaitlistErrors = contact.ok ? {} : { name: contact.errors.name, whatsapp: contact.errors.whatsapp, email: contact.errors.email };
    if (!channels) errors.choice = "Please tick at least one: Instagram, TikTok or Messenger.";
    return { ok: false, errors };
  }
  return { ok: true, value: { name: contact.value.name, whatsapp: contact.value.whatsapp, email: contact.value.email, channels } };
}
