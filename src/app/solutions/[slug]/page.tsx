import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionView from "../../components/marketing/SolutionView";
import { SOLUTIONS, solutionBySlug } from "../../components/marketing/solutions";

/* /solutions/<slug>: the 9 Solutions pages (Step 5D-1). Built ahead of time; other addresses show "not found". */

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = solutionBySlug((await params).slug);
  if (!s) return {};
  return { title: `${s.eyebrow.replace("Use case · ", "")} | Bombin AI`, description: s.meta };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!solutionBySlug(slug)) notFound();
  return <SolutionView slug={slug} />;
}
