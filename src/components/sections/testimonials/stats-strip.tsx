import { stats } from "@/data/testimonials";
import { StatValue } from "./stat-value";

/**
 * Four headline numbers in one bordered container. The 1px gap over a
 * border-colored background draws the dividers, so they stay single at 4 and 2
 * columns.
 */
export function StatsStrip() {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="flex flex-col gap-2 bg-background p-5 sm:p-6"
        >
          <dt className="order-2 text-xs leading-relaxed text-muted-foreground">
            {stat.label}
          </dt>
          <dd className="order-1">
            <StatValue stat={stat} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
