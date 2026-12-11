import type { Metadata } from "next";
import AboutView from "../components/marketing/AboutView";

export const metadata: Metadata = {
  title: "About | Bombin AI",
  description: "BOMBIN AI LTD is a CAC-registered Nigerian company building AI sales assistants and AI services for online businesses, starting in Nigeria, then Africa, then the world.",
};

export default function AboutPage() {
  return <AboutView />;
}
