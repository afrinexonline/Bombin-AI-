import AnalyticsSection from "../../components/AnalyticsSection";
import { BarChart3, Percent, Trophy, Clock } from "lucide-react";
import { analyticsSummary } from "../../lib/dashboardData";
import NairaIcon from "../../components/NairaIcon";
import { PageHeader, StatTile } from "../../components/CardHeader";
import AppFilterGate from "../../components/apps/AppFilterGate";

export const metadata = {
  title: "Analytics — BOMBIN AI",
};

const tileIcons = [Percent, NairaIcon, Trophy, Clock];

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader icon={BarChart3} title="Sales Analytics" subtitle="Performance metrics and closing insights" />

      {/* App filter (Step 5D-2) */}
      <AppFilterGate what="analytics">
      {/* Summary Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-stretch animate-fade-up delay-1">
        {analyticsSummary.map((stat, i) => (
          <StatTile
            key={stat.label}
            icon={tileIcons[i % tileIcons.length]}
            label={stat.label}
            value={stat.value}
            footer={stat.change ? <span className="text-xs text-success">{stat.change}</span> : undefined}
          />
        ))}
      </div>

      {/* Charts */}
      <AnalyticsSection />
      </AppFilterGate>
    </>
  );
}
