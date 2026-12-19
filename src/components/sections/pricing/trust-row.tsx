import { IconCheck } from "@tabler/icons-react";
import { trust } from "@/data/pricing";

/** Trial terms and compliance badges under the plans. */
export function TrustRow() {
  return (
    <div
      aria-label={trust.label}
      className="flex flex-col items-center justify-center gap-4 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6"
    >
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {trust.points.map((point) => (
          <li key={point} className="flex items-center gap-1.5">
            <IconCheck
              aria-hidden="true"
              className="size-4 text-highlight"
              stroke={2}
            />
            {point}
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {trust.badges.map((badge) => (
          <li
            key={badge}
            className="rounded-md border border-border bg-card px-2.5 py-1 text-[11px] text-foreground"
          >
            {badge}
          </li>
        ))}
      </ul>
    </div>
  );
}
