import { IconCheck, IconChevronDown, IconChevronRight } from "@tabler/icons-react";
import type { steps } from "@/data/how-it-works";

type Step = (typeof steps)[number];

/**
 * One step: a number chip joined to the next step by a dashed connector, the
 * copy, and a product preview. The last step ends in a check instead of an
 * arrow. The arrow points right on desktop and down when the steps stack.
 */
export function StepCard({
  step,
  isLast,
  children,
}: {
  step: Step;
  isLast: boolean;
  children: React.ReactNode;
}) {
  const headingId = `how-${step.id}-heading`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex h-full w-full min-w-0 flex-col gap-5 bg-background p-5 sm:p-6"
    >
      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
          {step.number}
        </span>
        <span className="h-px flex-1 border-t border-dashed border-foreground/25" />
        {isLast ? (
          <IconCheck className="size-4 text-success" stroke={2} />
        ) : (
          <>
            <IconChevronRight className="hidden size-4 text-muted-foreground lg:block" />
            <IconChevronDown className="size-4 text-muted-foreground lg:hidden" />
          </>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <h3 id={headingId} className="text-lg leading-snug font-bold sm:text-xl">
          <span className="sr-only">Step {Number(step.number)}: </span>
          {step.title}
        </h3>
        <p className="text-[13.5px] leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>

      {children}
    </article>
  );
}
