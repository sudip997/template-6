"use client";

import {
  IconCheck,
  IconLoader2,
  IconLock,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { connectData } from "@/data/how-it-works";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../features/preview-window";

type Status = "idle" | "connecting" | "connected";

/**
 * Step 1 preview: the accounts a team links. The unconnected source has a
 * working Connect button that goes through a short connecting state.
 */
export function ConnectPreview() {
  const { sources, footer } = connectData;
  const [status, setStatus] = useState<Record<string, Status>>(() =>
    Object.fromEntries(
      sources.map((s) => [s.id, s.connected ? "connected" : "idle"]),
    ),
  );
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const connect = (id: string) => {
    setStatus((s) => ({ ...s, [id]: "connecting" }));
    timers.current.push(
      setTimeout(() => setStatus((s) => ({ ...s, [id]: "connected" })), 1100),
    );
  };

  const connectedCount = Object.values(status).filter(
    (s) => s === "connected",
  ).length;

  return (
    <PreviewWindow
      title={<span className="truncate">{connectData.title}</span>}
      note={connectData.note}
      className="min-h-72"
    >
      <ul className="flex flex-col">
        {sources.map((source) => {
          const Icon = source.icon;
          const current = status[source.id];

          return (
            <li
              key={source.id}
              className="flex h-16 items-center gap-3 border-b border-border px-3.5"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary"
              >
                <Icon className="size-[18px]" stroke={1.75} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] leading-snug font-medium">
                  {source.name}
                </p>
                <p className="truncate text-[11px] leading-snug text-muted-foreground">
                  {source.detail}
                </p>
              </div>

              {current === "idle" ? (
                <Button
                  size="xs"
                  onClick={() => connect(source.id)}
                  aria-label={`Connect ${source.name}`}
                >
                  Connect
                </Button>
              ) : (
                <span
                  aria-live="polite"
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 text-[11px]",
                    current === "connected"
                      ? "text-success"
                      : "text-muted-foreground",
                  )}
                >
                  {current === "connected" ? (
                    <IconCheck className="size-3.5" stroke={2.25} />
                  ) : (
                    <IconLoader2 className="size-3.5 motion-safe:animate-spin" />
                  )}
                  {current === "connected" ? "connected" : "connecting"}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex h-11 items-center justify-between gap-3 px-3.5 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <IconLock aria-hidden="true" className="size-3.5" />
          {footer}
        </span>
        <span className="tabular-nums">
          {connectedCount}/{sources.length}
        </span>
      </div>
    </PreviewWindow>
  );
}
