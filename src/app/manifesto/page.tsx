import type { Metadata } from "next";
import ManifestoView from "../components/marketing/ManifestoView";

export const metadata: Metadata = {
  title: "Manifesto | Bombin AI",
  description: "Every small business deserves a sales team that never sleeps. What Bombin AI believes, and why we build.",
};

export default function ManifestoPage() {
  return <ManifestoView />;
}
