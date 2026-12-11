import { Inbox } from "lucide-react";
import type { ComponentType } from "react";

/**
 * Honest placeholder shown where real data will appear later.
 * Fills the space it is given (flex-1) so empty cards keep the same height
 * as the rest of their row and look intentional, not broken.
 */
export default function EmptyState({
  title = "No data yet",
  message,
  icon: Icon = Inbox,
  className = "",
}: {
  title?: string;
  message?: string;
  icon?: ComponentType<{ className?: string }>;
  className?: string;
}) {
  return (
    <div className={`empty-state flex-1 flex flex-col items-center justify-center text-center gap-2.5 py-8 px-4 ${className}`}>
      <div className="empty-state-icon">
        <Icon className="w-5 h-5 text-cyan" />
      </div>
      <p className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
        {title}
      </p>
      {message && (
        <p className="text-xs leading-relaxed max-w-[260px]" style={{ color: "var(--text-muted)" }}>
          {message}
        </p>
      )}
    </div>
  );
}
