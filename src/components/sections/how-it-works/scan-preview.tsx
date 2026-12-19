"use client";

import { IconRefresh } from "@tabler/icons-react";
import { useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/sections/hero/console/count-up";
import { Button } from "@/components/ui/button";
import { scanData } from "@/data/how-it-works";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../features/preview-window";
import { SeverityBadge } from "../features/severity-badge";

const STAGGER_MS = 450;

/**
 * Step 2 preview: three scan tracks that fill one after another, then the
 * ranked findings. Rescan replays it.
 */
export function ScanPreview() {
  const { tracks, findings, summary } = scanData;
  const ref = useRef<HTMLDivElement>(null);
  const started = useInView(ref, { once: true, amount: 0.4 });
  const [done, setDone] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!started) return;
    const timers = tracks.map((_, i) =>
      setTimeout(() => setDone(i + 1), 250 + i * STAGGER_MS),
    );
    return () => timers.forEach(clearTimeout);
  }, [started, run, tracks]);

  const rescan = useCallback(() => {
    setDone(0);
    setRun((n) => n + 1);
  }, []);
  const complete = done === tracks.length;

  return (
    <PreviewWindow
      title={<span className="truncate">{scanData.title}</span>}
      note=""
      className="min-h-72"
      action={
        <Button
          variant="ghost"
          size="xs"
          onClick={rescan}
          aria-label="Replay scan"
          className="text-muted-foreground"
        >
          <IconRefresh aria-hidden="true" />
          Rescan
        </Button>
      }
    >
      <div ref={ref} className="flex flex-1 flex-col">
        <ul className="flex flex-col gap-4 border-b border-border p-3.5">
          {tracks.map((track, i) => {
            const Icon = track.icon;
            const filled = done > i;

            return (
              <li key={track.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3 text-[12px]">
                  <span className="flex min-w-0 items-center gap-2 font-medium">
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground"
                      stroke={1.75}
                    />
                    <span className="truncate">{track.label}</span>
                    <span className="hidden truncate font-normal text-muted-foreground sm:inline">
                      {track.detail}
                    </span>
                  </span>
                  <span className="text-[11px] text-muted-foreground tabular-nums">
                    <CountUp value={filled ? 100 : 0} />%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`${track.label} scan`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={filled ? 100 : 0}
                  className="h-1.5 overflow-hidden rounded-full bg-secondary"
                >
                  <div
                    className={cn(
                      "h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none",
                      filled ? "w-full" : "w-0",
                    )}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        <div
          aria-live="polite"
          className={cn(
            "mt-auto flex flex-col gap-3 p-3.5 transition-opacity duration-300 motion-reduce:transition-none",
            complete ? "opacity-100" : "opacity-0",
          )}
        >
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {findings.map((finding) => (
              <li
                key={finding.severity}
                className="flex items-center gap-2 text-[12px] tabular-nums"
              >
                <SeverityBadge severity={finding.severity} />
                {finding.count}
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-muted-foreground">{summary}</p>
        </div>
      </div>
    </PreviewWindow>
  );
}
