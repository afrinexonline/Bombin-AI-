import RevenueCard from "../../components/RevenueCard";
import MomentumTracker from "../../components/MomentumTracker";
import AITrainingBox from "../../components/AITrainingBox";
import HybridAssistant from "../../components/HybridAssistant";
import AnalyticsSection from "../../components/AnalyticsSection";
import ProductCatalog from "../../components/ProductCatalog";
import { YourAppsCard } from "../../components/apps/YourApps";
import GrowBusinessCard from "../../components/services/GrowBusinessCard";

export const metadata = {
  title: "Dashboard — BOMBIN AI",
};

/*
 * Home layout (Step 5B), most important first:
 *   1. today's numbers (+ "Your apps", Step 5D-2, + "Grow your business", Step 5F)   2. activity (deals + AI assistant)
 *   3. charts            4. setup (catalogue + AI training)
 * Every card in a row stretches to the same height.
 * The AI Assistant card shows on computers; phones use the floating dove button.
 */
export default function DashboardPage() {
  return (
    <>
      {/* Row 1: numbers */}
      <section aria-label="Key numbers">
        <RevenueCard />
      </section>

      {/* Your apps (Step 5D-2): status of each sales app + Connect shortcut */}
      <YourAppsCard />

      {/* Grow your business (Step 5F): shortcut to Services */}
      <GrowBusinessCard />

      {/* Row 2: activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        <MomentumTracker />
        <div className="hidden lg:block min-w-0">
          <HybridAssistant />
        </div>
      </section>

      {/* Row 3: charts */}
      <AnalyticsSection />

      {/* Row 4: setup */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        <ProductCatalog />
        <AITrainingBox />
      </section>
    </>
  );
}
