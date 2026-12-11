import type { Metadata } from "next";
import ComingSoonView from "../components/marketing/ComingSoonView";
import { COMING_SOON } from "../components/marketing/comingSoonData";

export const metadata: Metadata = { title: "Company (coming soon) | Bombin AI", description: COMING_SOON.company.promise };

export default function CompanyPage() {
  return <ComingSoonView slug="company" />;
}
