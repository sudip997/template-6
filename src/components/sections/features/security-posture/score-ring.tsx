"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const SIZE = 132;
const CENTER = SIZE / 2;
const OUTER = 58;
const LENGTH = 9;

/**
 * A score gauge drawn as ticks around a circle. Filled ticks light up in
 * sequence the first time the ring scrolls into view.
 */
export function ScoreRing({
  value,
  ticks,
  label,
}: {
  value: number;
  ticks: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const filled = Math.round((value / 100) * ticks);
  const lit = inView || reduceMotion;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`${label}: ${value} out of 100`}
      className="relative size-33 shrink-0"
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full" aria-hidden="true">
        {Array.from({ length: ticks }, (_, i) => {
          const angle = (i / ticks) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle);
          const y = Math.sin(angle);
          const on = i < filled;

          return (
            <line
              key={i}
              x1={(CENTER + x * (OUTER - LENGTH)).toFixed(2)}
              y1={(CENTER + y * (OUTER - LENGTH)).toFixed(2)}
              x2={(CENTER + x * OUTER).toFixed(2)}
              y2={(CENTER + y * OUTER).toFixed(2)}
              strokeWidth={3}
              strokeLinecap="round"
              style={{ transitionDelay: lit && !reduceMotion ? `${i * 18}ms` : "0ms" }}
              className={cn(
                "transition-colors duration-300",
                on && lit ? "stroke-primary" : "stroke-border",
              )}
            />
          );
        })}
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <span className="text-3xl leading-none font-extrabold tabular-nums">
          {value}
        </span>
        <span className="mt-1.5 text-[11px] text-muted-foreground">of 100</span>
      </div>
    </div>
  );
}
