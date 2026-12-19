"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { plans, type Billing } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { BillingToggle } from "./billing-toggle";
import { PlanCard } from "./plan-card";

/**
 * Billing toggle plus the four plans in one bordered container. The 1px gap
 * over a border-colored background draws the dividers, so they stay single at
 * one, two and four columns. The featured plan moves first on phones.
 */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <>
      <Reveal inView delay={0.05} className="flex justify-center">
        <BillingToggle value={billing} onChange={setBilling} />
      </Reveal>

      <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan, i) => (
          <li
            key={plan.id}
            className={cn("flex bg-background", plan.featured && "max-sm:order-first")}
          >
            <Reveal inView delay={0.06 * i} className="flex w-full">
              <div className="w-full">
                <PlanCard plan={plan} billing={billing} />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
