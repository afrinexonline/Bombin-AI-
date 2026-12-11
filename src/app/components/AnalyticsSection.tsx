"use client";

import { useState, useEffect } from "react";
import { BarChart3, PieChart as PieChartIcon } from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  weeklySales as weeklyData,
  monthlySales as monthlyData,
  yearlySales as yearlyData,
  closingCategories,
  type ChartPoint,
} from "../lib/dashboardData";
import EmptyState from "./EmptyState";
import { CardHeader } from "./CardHeader";

/** Axis label in Naira, e.g. ₦4k / ₦1.2M */
const nairaTick = (v: number) =>
  v >= 1_000_000 ? `₦${(v / 1_000_000).toFixed(1)}M` : `₦${(v / 1000).toFixed(0)}k`;

type Period = "weekly" | "monthly" | "yearly";
type ChartView = "area" | "bar";

const doughnutData = closingCategories;

const dataMap: Record<Period, ChartPoint[]> = {
  weekly: weeklyData,
  monthly: monthlyData,
  yearly: yearlyData,
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="glass-card-static px-3 py-2 text-xs"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border-card)" }}
    >
      <p className="font-medium mb-1" style={{ color: "var(--text-primary)" }}>{label}</p>
      <p style={{ color: "#01C4FA" }}>Sales: ₦{payload[0].value.toLocaleString()}</p>
      {payload[1] && <p style={{ color: "#0E7FC0" }}>Deals: {payload[1].value}</p>}
    </div>
  );
};

export default function AnalyticsSection() {
  const [period, setPeriod] = useState<Period>("weekly");
  const [chartView, setChartView] = useState<ChartView>("area");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="glass-card-static h-[420px] animate-pulse" aria-hidden="true" />;
  }

  const data = dataMap[period];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch animate-fade-up delay-5">
      {/* Main Chart */}
      <div className="lg:col-span-8 glass-card dash-card" id="sales-chart">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
          <CardHeader icon={BarChart3} title="Sales Performance" subtitle="Revenue & deals overview" className="!mb-0" />

          <div className="flex items-center gap-2">
            {/* Chart View Toggle */}
            <div className="flex gap-1 p-0.5 rounded-lg" style={{ background: "var(--bg-pill)" }}>
              <button
                onClick={() => setChartView("area")}
                className={`pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer px-2 py-1 rounded-md text-[11px] transition-all ${
                  chartView === "area" ? "bg-cyan/15 text-cyan" : ""
                }`}
                style={{ touchAction: "manipulation", ...(chartView !== "area" ? { color: "var(--text-muted)" } : {}) }}
              >
                Area
              </button>
              <button
                onClick={() => setChartView("bar")}
                className={`pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer px-2 py-1 rounded-md text-[11px] transition-all ${
                  chartView === "bar" ? "bg-cyan/15 text-cyan" : ""
                }`}
                style={{ touchAction: "manipulation", ...(chartView !== "bar" ? { color: "var(--text-muted)" } : {}) }}
              >
                Bar
              </button>
            </div>

            {/* Period Tabs */}
            <div className="flex gap-0.5">
              {(["weekly", "monthly", "yearly"] as Period[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`period-tab pointer-events-auto relative z-30 touch-action-manipulation cursor-pointer ${period === p ? "active" : ""}`}
                  style={{ touchAction: "manipulation" }}
                  id={`period-${p}`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="w-full min-w-0 relative h-[300px] min-h-[300px] flex-1"
          style={{ width: "100%" }}
        >
          {data.length === 0 && (
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <EmptyState
                className="w-full h-full"
                message="Sales and deals will show here once your WhatsApp assistant starts closing sales."
              />
            </div>
          )}
          <ResponsiveContainer width="100%" height="100%">
            {chartView === "area" ? (
              <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#01C4FA" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#01C4FA" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="dealsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E7FC0" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#0E7FC0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={nairaTick} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#01C4FA"
                  strokeWidth={2}
                  fill="url(#salesGradient)"
                  animationDuration={800}
                />
                <Area
                  type="monotone"
                  dataKey="deals"
                  stroke="#0E7FC0"
                  strokeWidth={2}
                  fill="url(#dealsGradient)"
                  animationDuration={1000}
                />
              </AreaChart>
            ) : (
              <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
                <defs>
                  <linearGradient id="barSalesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#01C4FA" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#01C4FA" stopOpacity={0.4} />
                  </linearGradient>
                  <linearGradient id="barDealsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E7FC0" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#0E7FC0" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={nairaTick} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sales" fill="url(#barSalesGrad)" radius={[4, 4, 0, 0]} animationDuration={800} />
                <Bar dataKey="deals" fill="url(#barDealsGrad)" radius={[4, 4, 0, 0]} animationDuration={1000} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="lg:col-span-4 glass-card dash-card" id="closing-categories">
        <CardHeader icon={PieChartIcon} title="Closing Categories" subtitle="Deal distribution" />

        <div
          className="w-full min-w-0 relative h-[240px] min-h-[240px] lg:h-[300px] lg:min-h-[300px] flex-1"
          style={{ width: "100%" }}
        >
          {doughnutData.length === 0 && (
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <EmptyState className="w-full h-full" message="Deal outcomes will show here." />
            </div>
          )}
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={doughnutData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                animationDuration={800}
                stroke="none"
              >
                {doughnutData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any, name: any) => [`${value}%`, String(name)]}
                contentStyle={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-card)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  backdropFilter: "blur(10px)",
                  color: "var(--text-primary)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className={`flex flex-col gap-2.5 ${doughnutData.length ? "mt-4" : ""}`}>
          {doughnutData.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: item.color }}
                />
                <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {item.name}
                </span>
              </div>
              <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
