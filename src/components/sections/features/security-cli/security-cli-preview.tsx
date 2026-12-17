"use client";

import { IconCheck, IconCopy, IconRefresh } from "@tabler/icons-react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cliData } from "@/data/security-cli";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../preview-window";
import { Terminal, sessionText } from "./terminal";

/**
 * The Security CLI preview: a terminal that types out a command and prints
 * its output. Pick scan, fix or ci to run another, or replay the current one.
 */
export function SecurityCliPreview() {
  const [activeId, setActiveId] = useState<string>(cliData.commands[0].id);
  const [run, setRun] = useState(0);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const started = useInView(ref, { once: true, amount: 0.5 });

  const active =
    cliData.commands.find((c) => c.id === activeId) ?? cliData.commands[0];

  const choose = (id: string) => {
    setActiveId(id);
    setRun((n) => n + 1);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cliData.install);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* Clipboard can be blocked. The command stays selectable. */
    }
  };

  return (
    <PreviewWindow title={cliData.title} className="@container">
      <div ref={ref} className="flex flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
          <div role="group" aria-label="Command" className="flex gap-1.5">
            {cliData.commands.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === activeId}
                onClick={() => choose(c.id)}
                className={cn(
                  "h-7 cursor-pointer rounded-md border px-2.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  c.id === activeId
                    ? "border-foreground text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {c.id}
              </button>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setRun((n) => n + 1)}
            className="size-9"
          >
            <IconRefresh className="size-4" />
            <span className="sr-only">Replay command</span>
          </Button>
        </div>

        <div className="grid flex-1 content-start p-3.5 text-xs leading-6">
          {/* Invisible copies of every session reserve the tallest height, so
              the card doesn't jump when you switch commands. */}
          {cliData.commands.map((c) => (
            <pre
              key={c.id}
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 font-[inherit] break-words whitespace-pre-wrap"
            >
              {sessionText(c)}
              {"\n$ "}
            </pre>
          ))}
          <div className="col-start-1 row-start-1">
            <Terminal key={`${active.id}-${run}`} command={active} started={started} />
          </div>
        </div>

        <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-t border-border pr-1.5 pl-3.5 text-xs">
          <code className="min-w-0 truncate text-muted-foreground">
            {cliData.install}
          </code>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={copy}
            className="size-10 shrink-0"
          >
            {copied ? (
              <IconCheck className="size-4 text-success" />
            ) : (
              <IconCopy className="size-4" />
            )}
            <span className="sr-only" aria-live="polite">
              {copied ? "Copied" : "Copy install command"}
            </span>
          </Button>
        </div>
      </div>
    </PreviewWindow>
  );
}
