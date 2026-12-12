import { Home, Zap, BarChart3, CreditCard, User, MessageSquare, Rocket } from "lucide-react";
import type { ComponentType } from "react";
import { DoveBrain } from "./icons/DoveIcons";

/*
 * The 8 dashboard pages (Services added in Step 5F), shared by the computer sidebar, the phone bottom bar
 * and the phone Menu sheet so they always match (Step 5B). Same addresses as before.
 */
export type NavItem = {
  id: string;
  href: string;
  label: string; // full name (sidebar tooltip, Menu sheet)
  short: string; // short name (bottom bar)
  icon: ComponentType<{ className?: string }>;
  inBottomBar: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", href: "/dashboard", label: "Home", short: "Home", icon: Home, inBottomBar: true },
  { id: "momentum", href: "/momentum", label: "Momentum", short: "Momentum", icon: Zap, inBottomBar: true },
  { id: "training", href: "/training", label: "AI Training", short: "AI", icon: DoveBrain, inBottomBar: false },
  { id: "analytics", href: "/analytics", label: "Analytics", short: "Analytics", icon: BarChart3, inBottomBar: true },
  { id: "billing", href: "/billing", label: "Billing", short: "Billing", icon: CreditCard, inBottomBar: false },
  { id: "profile", href: "/profile", label: "Profile", short: "Profile", icon: User, inBottomBar: true },
  { id: "chat", href: "/chat", label: "Chat", short: "Chat", icon: MessageSquare, inBottomBar: false },
  { id: "services", href: "/dashboard/services", label: "Services", short: "Services", icon: Rocket, inBottomBar: false },
];

/** Same rule the sidebar and bottom bar used before. */
export function isActivePath(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/" || pathname === "/dashboard";
  return pathname.startsWith(href);
}
