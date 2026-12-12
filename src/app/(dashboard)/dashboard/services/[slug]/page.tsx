import { notFound } from "next/navigation";
import DashboardCalculator from "../../../../components/services/DashboardCalculator";
import { DASHBOARD_SERVICES, serviceBySlug } from "../../../../lib/dashboardServices";

/* Step 5F: a service calculator inside the dashboard, e.g. /dashboard/services/website-development */

export const dynamicParams = false;

export function generateStaticParams() {
  return DASHBOARD_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = serviceBySlug(slug);
  if (!svc) notFound();
  return <DashboardCalculator service={svc.id} />;
}
