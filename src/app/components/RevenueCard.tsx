"use client";

import { statCards as revenueStats } from "../lib/dashboardData";

const delayClasses = ["delay-1", "delay-2", "delay-3", "delay-4"];

export default function RevenueCard() {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 items-stretch">
      {revenueStats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className={`glass-card h-full flex flex-col p-4 sm:p-5 shine-effect liquid-shimmer animate-fade-up ${delayClasses[i]}`}
            id={`stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}
          >
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <div className="dash-icon-box w-9 h-9 sm:w-10 sm:h-10">
                <Icon className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-cyan" />
              </div>
              {stat.change && (
                <span className="text-xs font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">
                  {stat.change}
                </span>
              )}
            </div>
            <p
              className="text-[10.5px] sm:text-xs mb-1 uppercase tracking-wider leading-snug"
              style={{ color: "var(--text-muted)" }}
            >
              {stat.label}
            </p>
            {stat.value ? (
              <p
                className={`mt-auto text-2xl sm:text-3xl font-bold tracking-tight stat-number ${
                  stat.label === "Revenue Influenced" ? "glow-number" : ""
                }`}
                style={stat.label !== "Revenue Influenced" ? { color: "var(--text-primary)" } : {}}
              >
                {stat.value}
              </p>
            ) : (
              <p className="mt-auto text-sm sm:text-base font-medium pt-1.5" style={{ color: "var(--text-dimmed)" }}>
                No data yet
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
