"use client";

import { AnimatePresence, motion } from "motion/react";
import { threatData, type ThreatStatus } from "@/data/threat-monitoring";
import { cn } from "@/lib/utils";
import { SeverityBadge } from "../severity-badge";
import type { LiveEvent } from "./use-threat-stream";

const status: Record<ThreatStatus, { label: string; className: string }> = {
  blocked: { label: "Blocked", className: "text-success" },
  open: { label: "Open", className: "text-warning" },
  resolved: { label: "Resolved", className: "text-muted-foreground" },
};

/**
 * The newest events first. The newest row slides in at the top and the oldest
 * fades out. The time and status columns appear once the feed is wide enough.
 */
export function EventFeed({ events }: { events: LiveEvent[] }) {
  return (
    <div className="@container flex h-full min-w-0 flex-col">
      <ul aria-label="Recent security events" className="relative h-75 overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {events.map((event) => {
            const state = status[event.status];
            return (
              <motion.li
                key={event.key}
                layout
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex h-15 items-center gap-3 border-b border-border px-3.5 first:bg-secondary"
              >
                <span className="hidden w-15 shrink-0 text-xs text-muted-foreground tabular-nums @sm:block">
                  {event.time}
                </span>
                <SeverityBadge severity={event.severity} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] leading-snug font-medium">
                    {event.title}
                  </p>
                  <p className="truncate text-[11.5px] leading-snug text-muted-foreground">
                    <span className={cn("@sm:hidden", state.className)}>
                      {state.label} ·{" "}
                    </span>
                    {event.source}
                  </p>
                </div>
                <span
                  className={cn(
                    "hidden shrink-0 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] @sm:inline-block",
                    state.className,
                  )}
                >
                  {state.label}
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      <p className="mt-auto flex items-center gap-2 px-3.5 py-2.5 text-[11.5px] text-muted-foreground">
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-success"
        />
        Correlated into {threatData.incidents} open incidents
      </p>
    </div>
  );
}
