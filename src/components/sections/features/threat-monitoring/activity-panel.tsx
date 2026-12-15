import { threatData, type CountedSeverity } from "@/data/threat-monitoring";
import { cn } from "@/lib/utils";
import { Sparkline } from "./sparkline";

const number = new Intl.NumberFormat("en-US");

const rows: { key: CountedSeverity; label: string; bar: string }[] = [
  { key: "critical", label: "Critical", bar: "bg-destructive" },
  { key: "high", label: "High", bar: "bg-warning" },
  { key: "medium", label: "Medium", bar: "bg-primary" },
];

/**
 * Events per minute with a trend line, and the last 24 hours of detections by
 * severity. Sits beside the feed on wide cards and below it on narrow ones.
 */
export function ActivityPanel({
  rates,
  counts,
}: {
  rates: number[];
  counts: Record<CountedSeverity, number>;
}) {
  const latest = rates[rates.length - 1];
  const delta = Math.round(((latest - rates[0]) / rates[0]) * 100);
  const max = Math.max(...Object.values(counts));

  return (
    <div className="@container min-w-0">
      <div className="grid gap-4 p-4 @md:grid-cols-2 @md:gap-0">
        <div className="flex flex-col gap-3 @md:pr-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11.5px] text-muted-foreground">
              {threatData.rateLabel}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-[28px] leading-none font-extrabold tabular-nums">
                {number.format(latest)}
              </span>
              <span
                className={cn(
                  "text-[11.5px] tabular-nums",
                  delta >= 0 ? "text-success" : "text-warning",
                )}
              >
                {delta >= 0 ? "+" : ""}
                {delta}%
              </span>
            </div>
          </div>
          <Sparkline
            values={rates}
            label={`${threatData.rateLabel} over the last hour, ${delta >= 0 ? "up" : "down"} ${Math.abs(delta)} percent`}
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-4 @md:border-t-0 @md:border-l @md:pt-0 @md:pl-6">
          <p
            id="threat-detections-label"
            className="text-[11.5px] text-muted-foreground"
          >
            Detections, last 24h
          </p>
          <ul
            aria-labelledby="threat-detections-label"
            className="flex flex-col gap-3"
          >
            {rows.map((row) => (
              <li
                key={row.key}
                className="flex items-center gap-2.5 text-[11.5px]"
              >
                <span className="w-13 shrink-0 text-muted-foreground">
                  {row.label}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
                >
                  <span
                    className={cn(
                      "block h-full rounded-full ring-1 ring-foreground/10 ring-inset transition-[width] duration-500",
                      row.bar,
                    )}
                    style={{
                      width: `${Math.max(6, (counts[row.key] / max) * 100)}%`,
                    }}
                  />
                </span>
                <span className="w-6 shrink-0 text-right tabular-nums">
                  {counts[row.key]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
