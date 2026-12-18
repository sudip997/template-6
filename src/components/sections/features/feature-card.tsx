import type { Feature } from "@/data/features";
import { cn } from "@/lib/utils";

/**
 * The shared shell for every bento card: icon, tag, title, description and a
 * slot for the product preview. The card's id is the nav anchor.
 */
export function FeatureCard({
  feature,
  className,
  children,
}: {
  feature: Feature;
  className?: string;
  children?: React.ReactNode;
}) {
  const Icon = feature.icon;
  const headingId = `${feature.id}-heading`;

  return (
    <article
      id={feature.id}
      aria-labelledby={headingId}
      className={cn(
        "flex w-full min-w-0 flex-col gap-5 rounded-xl border border-border bg-background p-5 text-card-foreground transition-colors hover:border-foreground/25 sm:p-6",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-highlight"
        >
          <Icon className="size-[18px]" stroke={1.75} />
        </span>
        <span className="truncate rounded-md border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
          {feature.tag}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h3
          id={headingId}
          className="text-lg leading-snug font-bold sm:text-xl"
        >
          {feature.title}
        </h3>
        <p className="max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>

      {children}
    </article>
  );
}
