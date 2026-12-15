"use client";

import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { threatData } from "@/data/threat-monitoring";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../preview-window";
import { ActivityPanel } from "./activity-panel";
import { EventFeed } from "./event-feed";
import { useThreatStream } from "./use-threat-stream";

/**
 * The Threat monitoring preview: a live event feed beside an activity panel.
 * It only updates while on screen, pauses while a mouse hovers it, and has
 * a Pause button for everyone else.
 */
export function ThreatMonitoringPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const running = inView && !paused && !hovered;
  const stream = useThreatStream(running);

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Threat monitoring preview with sample data"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className="flex min-w-0 flex-1 flex-col"
    >
      <PreviewWindow
        title={
          <>
            <span
              aria-hidden="true"
              className={cn(
                "size-2 shrink-0 rounded-full",
                paused ? "bg-muted-foreground" : "bg-success",
                running && "motion-safe:animate-pulse",
              )}
            />
            <span className="truncate">
              {threatData.title}
              <span aria-hidden="true"> · </span>
              {paused ? "paused" : "live"}
            </span>
          </>
        }
        action={
          <Button
            type="button"
            variant="ghost"
            onClick={() => setPaused((value) => !value)}
            className="h-11 gap-1.5 px-3 text-xs text-foreground motion-reduce:hidden"
          >
            {paused ? (
              <IconPlayerPlay className="size-3.5" />
            ) : (
              <IconPlayerPause className="size-3.5" />
            )}
            {paused ? "Resume" : "Pause"}
            <span className="sr-only"> live feed</span>
          </Button>
        }
      >
        <div className="@container flex min-w-0 flex-1 flex-col">
          <div className="flex min-w-0 flex-1 flex-col @2xl:flex-row">
            <div className="min-w-0 @2xl:flex-2">
              <EventFeed events={stream.events} />
            </div>
            <div className="min-w-0 border-t border-border @2xl:flex-1 @2xl:border-t-0 @2xl:border-l">
              <ActivityPanel rates={stream.rates} counts={stream.counts} />
            </div>
          </div>
        </div>
      </PreviewWindow>
    </div>
  );
}
