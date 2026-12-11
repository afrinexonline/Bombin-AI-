import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ComingSoonView from "../../components/marketing/ComingSoonView";
import { COMING_SOON, type ComingSoonSlug } from "../../components/marketing/comingSoonData";

/* /resources/<slug>: Resources pages that are coming soon (Step 5D-1). /company has its own route. */

const SLUGS: ComingSoonSlug[] = (Object.keys(COMING_SOON) as ComingSoonSlug[]).filter((s) => s !== "company");

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = COMING_SOON[(await params).slug as ComingSoonSlug];
  return p ? { title: `${p.title} (coming soon) | Bombin AI`, description: p.promise } : {};
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!SLUGS.includes(slug as ComingSoonSlug)) notFound();
  return <ComingSoonView slug={slug as ComingSoonSlug} />;
}
