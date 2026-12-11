import type { Metadata } from "next";
import PricingView from "../components/marketing/PricingView";

export const metadata: Metadata = {
  title: "Pricing | Bombin AI",
  description: "Simple monthly plans in Naira for your AI sales assistant: Starter, Growth and Enterprise. Join early access today.",
};

export default function PricingPage() {
  return <PricingView />;
}
