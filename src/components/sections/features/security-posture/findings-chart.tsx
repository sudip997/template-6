"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { postureData } from "@/data/security-posture";
import { cn } from "@/lib/utils";

const { days } = postureData.week;
const scale = Math.max(...days.map((d) => Math.max(d.detected, d.resolved))) * 1.3;

/**
 * Findings detected per day as bars, with a tick for how many were resolved.
 * Hover, focus or tap a day to read its numbers.
 */
export function FindingsChart() {
  const [selected, setSelected] = useState<string>(postureData.week.initialDay);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const grown = inView || reduceMotion;

  return (
    <div
      ref={ref}
      className="flex min-h-56 flex-1 flex-col gap-3 rounded-md border border-border p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        <p>{postureData.week.title}</p>
        <ul className="flex items-center gap-3">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2 rounded-xs bg-border" />
            detected
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-0.5 w-2.5 bg-success" />
            resolved
          </li>
        </ul>
      </div>

      <div className="relative flex-1">
        <ul className="absolute inset-0 grid grid-cols-7 gap-1.5 @md:gap-2">
          {days.map((d, index) => {
            const active = d.day === selected;
            const edge =
              index === 0
                ? "left-0"
                : index === days.length - 1
                  ? "right-0"
                  : "left-1/2 -translate-x-1/2";

            return (
              <li key={d.day} className="relative">
                <button
                  type="button"
                  aria-pressed={active}
                  aria-label={`${d.day}: ${d.detected} detected, ${d.resolved} resolved`}
                  onClick={() => setSelected(d.day)}
                  onMouseEnter={() => setSelected(d.day)}
                  onFocus={() => setSelected(d.day)}
                  className="group absolute inset-0 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ scaleY: grown ? 1 : 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      height: `${(d.detected / scale) * 100}%`,
                      originY: 1,
                    }}
                    className={cn(
                      "absolute inset-x-0 bottom-0 rounded-[3px] transition-colors",
                      active ? "bg-primary" : "bg-border group-hover:bg-foreground/20",
                    )}
                  />
                  <span
                    aria-hidden="true"
                    style={{ bottom: `${(d.resolved / scale) * 100}%` }}
                    className={cn(
                      "absolute -inset-x-0.5 h-0.5 bg-success transition-opacity duration-500",
                      grown ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
                {active && (
                  <span
                    aria-hidden="true"
                    style={{
                      bottom: `calc(${(Math.max(d.detected, d.resolved) / scale) * 100}% + 8px)`,
                    }}
                    className={cn(
                      "pointer-events-none absolute z-10 rounded-sm bg-foreground px-2 py-1 text-[11px] whitespace-nowrap text-background",
                      edge,
                    )}
                  >
                    {d.detected} new · {d.resolved} fixed
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <ul className="grid grid-cols-7 gap-1.5 text-center text-[11px] text-muted-foreground @md:gap-2">
        {days.map((d) => (
          <li
            key={d.day}
            className={cn(d.day === selected && "text-foreground")}
          >
            {d.day}
          </li>
        ))}
      </ul>
    </div>
  );
}
