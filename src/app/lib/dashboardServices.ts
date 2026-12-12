import type { ComponentType } from "react";
import { Globe, Megaphone } from "lucide-react";
import { Dove } from "../components/icons/DoveIcons";
import { SERVICES, naira, type ServiceId } from "./pricing";

/*
 * Step 5F: the three Bombin services shown inside the dashboard (Services page,
 * dashboard calculators, Home card and My orders). Same icons as the site menu.
 * "From" prices come straight from the minimums in pricing.ts.
 */
export interface DashboardService {
  id: ServiceId;
  slug: string;
  name: string;
  line: string;
  icon: ComponentType<{ className?: string }>;
  href: string;
  from: string;
}

const make = (id: ServiceId, line: string, icon: DashboardService["icon"]): DashboardService => ({
  id,
  slug: SERVICES[id].slug,
  name: SERVICES[id].name,
  line,
  icon,
  href: `/dashboard/services/${SERVICES[id].slug}`,
  from: naira(SERVICES[id].minimum),
});

export const DASHBOARD_SERVICES: DashboardService[] = [
  make("website", "Fast, beautiful websites that sell, built for your brand.", Globe),
  make("marketing", "AI content, SEO and ads that bring real buyers to you.", Megaphone),
  make("automation", "AI agents that take the busywork off your hands.", Dove),
];

export const SERVICES_HOME = "/dashboard/services";

export function serviceBySlug(slug: string): DashboardService | undefined {
  return DASHBOARD_SERVICES.find((s) => s.slug === slug);
}

export function serviceById(id: string): DashboardService | undefined {
  return DASHBOARD_SERVICES.find((s) => s.id === id);
}
