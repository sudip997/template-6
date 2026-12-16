import type { ThreatSeverity } from "@/data/threat-monitoring";
import { cn } from "@/lib/utils";

/** Shared by the severity pill and any other severity-colored element. */
export const severityStyles: Record<
  ThreatSeverity,
  { short: string; full: string; className: string }
> = {
  critical: {
    short: "CRIT",
    full: "Critical",
    className: "bg-destructive/15 text-destructive",
  },
  high: { short: "HIGH", full: "High", className: "bg-warning/15 text-warning" },
  medium: {
    short: "MED",
    full: "Medium",
    className: "bg-primary/20 text-highlight",
  },
  info: {
    short: "INFO",
    full: "Info",
    className: "bg-secondary text-muted-foreground",
  },
};

/** A compact severity pill. Status colors are reserved for security states like this. */
export function SeverityBadge({
  severity,
  className,
}: {
  severity: ThreatSeverity;
  className?: string;
}) {
  const style = severityStyles[severity];

  return (
    <span
      className={cn(
        "inline-flex h-5 w-12 shrink-0 items-center justify-center rounded-[5px] text-[10.5px] font-bold",
        style.className,
        className,
      )}
    >
      <span aria-hidden="true">{style.short}</span>
      <span className="sr-only">{style.full}</span>
    </span>
  );
}
