"use client";

import { useRef } from "react";
import { yearlyDiscount, type Billing } from "@/data/pricing";
import { cn } from "@/lib/utils";

const options: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

/** Segmented Monthly / Yearly control. A radio group with arrow-key support. */
export function BillingToggle({
  value,
  onChange,
}: {
  value: Billing;
  onChange: (value: Billing) => void;
}) {
  const refs = useRef<Record<Billing, HTMLButtonElement | null>>({
    monthly: null,
    yearly: null,
  });

  function onKeyDown(e: React.KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      return;
    }
    e.preventDefault();
    const next: Billing = value === "monthly" ? "yearly" : "monthly";
    onChange(next);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      onKeyDown={onKeyDown}
      className="inline-flex gap-0.5 rounded-lg border border-border bg-card p-1"
    >
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[option.value] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex h-8 cursor-pointer items-center gap-2 rounded-md px-3.5 text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              selected
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
            {option.value === "yearly" && (
              <span className="rounded-sm bg-primary px-1.5 py-px text-[10.5px] font-bold text-primary-foreground">
                -{yearlyDiscount}%
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
