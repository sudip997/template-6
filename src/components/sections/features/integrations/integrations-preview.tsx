"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { integrationsData } from "@/data/integrations";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../preview-window";
import { SeverityBadge } from "../severity-badge";

/**
 * The Integrations preview: one finding fanned out to the tools a team uses,
 * each route with its own switch, and a grid of connected tools below.
 */
export function IntegrationsPreview() {
  const { routes, tools, finding, moreCount } = integrationsData;
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(routes.map((route) => [route.id, true])),
  );
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const shown = inView || reduceMotion;
  const routedCount = routes.filter((route) => enabled[route.id]).length;

  return (
    <PreviewWindow
      title={<span className="truncate">{integrationsData.title}</span>}
      className="@container"
    >
      <div ref={ref} className="flex flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3.5">
          <SeverityBadge severity={finding.severity} />
          <p className="min-w-0 truncate text-xs font-medium">{finding.title}</p>
          <p
            aria-live="polite"
            className="ml-auto shrink-0 text-[11px] text-muted-foreground"
          >
            routed to {routedCount}
          </p>
        </div>

        <ul>
          {routes.map((route, i) => {
            const on = enabled[route.id];
            const Icon = route.icon;

            return (
              <motion.li
                key={route.id}
                initial={false}
                animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 6 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : i * 0.1,
                }}
                className="flex items-center gap-3 border-b border-border py-1 pr-1 pl-3.5 last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-md border border-border transition-opacity",
                    !on && "opacity-50",
                  )}
                >
                  <Icon className="size-4" stroke={1.75} />
                </span>
                <div className="min-w-0 flex-1 py-1.5">
                  <p
                    className={cn(
                      "truncate text-xs transition-colors",
                      !on && "text-muted-foreground",
                    )}
                  >
                    {route.name}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {on ? route.done : "paused"}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Send to ${route.name}`}
                  onClick={() =>
                    setEnabled((prev) => ({ ...prev, [route.id]: !on }))
                  }
                  className="group flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ring"
                >
                  <span
                    className={cn(
                      "relative h-4 w-7 rounded-full transition-colors",
                      on ? "bg-primary" : "bg-border",
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 left-0.5 size-3 rounded-full transition-transform",
                        on
                          ? "translate-x-3 bg-primary-foreground"
                          : "bg-muted-foreground",
                      )}
                    />
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>

        <ul className="mt-auto grid grid-cols-4 gap-1.5 border-t border-border p-3">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <li
                key={tool.name}
                aria-label={`${tool.name}, ${tool.connected ? "connected" : "not connected"}`}
                className="relative flex h-10 items-center justify-center rounded-md border border-border"
              >
                <Icon aria-hidden="true" className="size-[17px]" stroke={1.5} />
                {tool.connected && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1 right-1 size-[5px] rounded-full bg-success"
                  />
                )}
              </li>
            );
          })}
          <li className="flex h-10 items-center justify-center rounded-md border border-border text-[11px] text-muted-foreground">
            +{moreCount}
          </li>
        </ul>
      </div>
    </PreviewWindow>
  );
}
