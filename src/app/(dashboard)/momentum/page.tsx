"use client";

import { Zap, ArrowUpRight, ArrowDownRight, Clock, Filter, Flame, Snowflake } from "lucide-react";
import { deals as dealMomentum, formatNaira } from "../../lib/dashboardData";
import EmptyState from "../../components/EmptyState";
import NairaIcon from "../../components/NairaIcon";
import { CardHeader, PageHeader, StatTile } from "../../components/CardHeader";
import AppFilterGate from "../../components/apps/AppFilterGate";

export default function MomentumPage() {
  const hasData = dealMomentum.length > 0;
  const totalValue = dealMomentum.reduce((sum, d) => sum + (d.amount ?? 0), 0);
  const formattedPipeline = formatNaira(totalValue);

  const hotDeals = dealMomentum.filter((d) => d.sentiment === "🔥").length;
  const coldDeals = dealMomentum.filter((d) => d.sentiment === "❄️").length;

  return (
    <>
      <PageHeader
        icon={Zap}
        title="Deal Momentum"
        subtitle={`${dealMomentum.length} active conversations in pipeline`}
        action={
          <button
            type="button"
            disabled
            className="glass-pill px-4 py-2 flex items-center gap-2 text-xs cursor-not-allowed opacity-60"
            style={{ color: "var(--text-muted)" }}
          >
            <Filter className="w-3.5 h-3.5" /> Filters coming soon
          </button>
        }
      />

      {/* App filter (Step 5D-2) */}
      <AppFilterGate what="deals">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-stretch animate-fade-up delay-1">
        <StatTile
          icon={NairaIcon}
          label="Pipeline Value"
          value={hasData ? formattedPipeline : null}
          valueClassName="glow-number"
        />
        <StatTile
          icon={Flame}
          label="Hot Deals"
          value={hasData ? `${hotDeals} 🔥` : null}
          footer={
            <div className="flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5 text-success" />
              <span className="text-xs text-success">Ready to close</span>
            </div>
          }
        />
        <StatTile
          icon={Snowflake}
          label="Cold Deals"
          value={hasData ? `${coldDeals} ❄️` : null}
          footer={
            <div className="flex items-center gap-1">
              <ArrowDownRight className="w-3.5 h-3.5 text-warning" />
              <span className="text-xs text-warning">Needs attention</span>
            </div>
          }
        />
      </div>

      {/* Full Deal List */}
      <div className="glass-card dash-card animate-fade-up delay-2">
        <CardHeader
          icon={Zap}
          title="All Active Deals"
          action={
            hasData ? (
              <span className="relative flex h-2.5 w-2.5 mt-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success"></span>
              </span>
            ) : undefined
          }
        />

        {!hasData && (
          <EmptyState icon={Zap} className="min-h-[220px]" message="Deals will appear here once customers start chatting with you on WhatsApp." />
        )}

        {hasData && (
          <div className="flex flex-col gap-2 overflow-y-auto max-h-[500px] pr-1">
            {dealMomentum.map((deal, i) => (
              <div key={i} className="momentum-item">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{deal.sentiment}</span>
                    <div>
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                        {deal.name}
                      </p>
                      <p className="text-[11px]" style={{ color: "var(--text-dimmed)" }}>
                        {deal.company}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
                      {deal.value}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      <Clock className="w-2.5 h-2.5" style={{ color: "var(--text-dimmed)" }} />
                      <p className="text-[10px]" style={{ color: "var(--text-dimmed)" }}>
                        {deal.lastActive}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="progress-bar flex-1">
                    <div className="progress-fill" style={{ width: `${deal.progress}%` }} />
                  </div>
                  <span className="text-[10px] min-w-[80px] text-right" style={{ color: "var(--text-muted)" }}>
                    {deal.stage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      </AppFilterGate>
    </>
  );
}
