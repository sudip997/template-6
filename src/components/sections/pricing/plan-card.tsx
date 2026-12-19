import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import { CopyCommand } from "@/components/sections/hero/copy-command";
import { buttonVariants } from "@/components/ui/button";
import type { Billing, Plan } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { AnimatedPrice } from "./animated-price";

const usd = new Intl.NumberFormat("en-US");

/** Line under the price: the yearly total, or the plan's own note. */
function billingNote(plan: Plan, billing: Billing) {
  if (!plan.price || plan.price.monthly === 0) return plan.note;
  if (billing === "yearly") {
    return `$${usd.format(plan.price.yearly * 12)} billed yearly`;
  }
  return plan.note;
}

/**
 * One plan. Cards sit on the page background and turn to the card color on
 * hover; the featured plan stays on the card color with a yellow top rule.
 * Inner boxes flip the other way so they always stay readable.
 */
export function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const headingId = `plan-${plan.id}-heading`;
  const price = plan.price ? plan.price[billing] : null;
  const note = billingNote(plan, billing);

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "group/plan relative flex h-full min-w-0 flex-col gap-5 p-5 transition-colors sm:p-6",
        plan.featured
          ? "bg-card before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-primary"
          : "bg-background hover:bg-card",
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <h3 id={headingId} className="text-base font-bold">
            {plan.name}
          </h3>
          {plan.featured && (
            <span className="rounded-sm bg-primary px-2 py-0.5 text-[10.5px] font-bold whitespace-nowrap text-primary-foreground">
              Most popular
            </span>
          )}
        </div>
        <p className="min-h-9 text-xs leading-relaxed text-muted-foreground">
          {plan.tagline}
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex h-10 items-baseline gap-1">
          {price === null ? (
            <span className="text-4xl leading-none font-extrabold tracking-tight">
              Custom
            </span>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="text-xl font-bold text-muted-foreground"
              >
                $
              </span>
              <span className="text-4xl leading-none font-extrabold tracking-tight">
                <AnimatedPrice value={price} />
              </span>
              <span aria-hidden="true" className="text-xs text-muted-foreground">
                /mo
              </span>
              <span className="sr-only" aria-live="polite">
                {`$${price} per month`}
              </span>
            </>
          )}
        </div>
        <p className="min-h-4 text-xs text-muted-foreground">{note}</p>
      </div>

      <a
        href={plan.cta.href}
        className={cn(
          buttonVariants({
            variant: plan.featured ? "default" : "outline",
            size: "lg",
          }),
          "w-full",
          plan.featured && "font-bold",
        )}
      >
        {plan.cta.label}
        <IconArrowRight aria-hidden="true" />
      </a>

      <dl
        className={cn(
          "rounded-lg border border-border px-3 transition-colors",
          plan.featured
            ? "bg-background"
            : "bg-card group-hover/plan:bg-background",
        )}
      >
        {plan.specs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center justify-between gap-3 border-b border-dashed border-border py-2 text-xs last:border-b-0"
          >
            <dt className="text-muted-foreground">{spec.label}</dt>
            <dd className="font-medium">{spec.value}</dd>
          </div>
        ))}
      </dl>

      {plan.command && <CopyCommand command={plan.command} />}

      <div className="flex flex-col gap-3">
        <p className="text-xs text-muted-foreground">{plan.lead}</p>
        <ul className="flex flex-col gap-2.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-[13px] leading-snug">
              <IconCheck
                aria-hidden="true"
                className="mt-px size-4 shrink-0 text-highlight"
                stroke={2}
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
