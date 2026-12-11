import type { ComponentType, ReactNode } from "react";

/*
 * Shared headers so every dashboard card and page looks the same (Step 5B).
 * Icon in a cyan glass box, title, small subtitle, optional action on the right.
 * Layout only: no data, no behaviour.
 */

type IconType = ComponentType<{ className?: string }>;

function IconBox({ icon: Icon, size }: { icon: IconType; size: "card" | "page" }) {
  return (
    <div className={`dash-icon-box ${size === "page" ? "w-11 h-11" : "w-9 h-9"}`}>
      <Icon className={`${size === "page" ? "w-5 h-5" : "w-[18px] h-[18px]"} text-cyan`} />
    </div>
  );
}

export function CardHeader({
  icon,
  title,
  subtitle,
  action,
  className = "",
}: {
  icon?: IconType;
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start justify-between gap-3 mb-4 ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        {icon && <IconBox icon={icon} size="card" />}
        <div className="min-w-0">
          <h2 className="text-sm font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageHeader({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: IconType;
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 animate-fade-up">
      <div className="flex items-center gap-3 min-w-0">
        <IconBox icon={icon} size="page" />
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold tracking-tight leading-tight" style={{ color: "var(--text-primary)" }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}

/** A small number tile (label, value or "No data yet", optional note below). */
export function StatTile({
  icon,
  label,
  value,
  valueClassName = "",
  footer,
  className = "",
}: {
  icon?: IconType;
  label: string;
  value?: ReactNode;
  valueClassName?: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass-card h-full flex flex-col p-4 sm:p-5 ${className}`}>
      {icon && (
        <div className="mb-3">
          <IconBox icon={icon} size="card" />
        </div>
      )}
      <p className="text-[10.5px] sm:text-xs uppercase tracking-wider leading-snug mb-1" style={{ color: "var(--text-muted)" }}>
        {label}
      </p>
      {value ? (
        <p className={`mt-auto text-xl sm:text-2xl font-bold ${valueClassName}`} style={valueClassName ? undefined : { color: "var(--text-primary)" }}>
          {value}
        </p>
      ) : (
        <p className="mt-auto text-sm sm:text-base font-medium pt-1" style={{ color: "var(--text-dimmed)" }}>
          No data yet
        </p>
      )}
      {footer && <div className="mt-2">{footer}</div>}
    </div>
  );
}
