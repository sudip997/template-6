"use client";

import {
  IconCircleCheck,
  IconGitMerge,
  IconGitPullRequest,
} from "@tabler/icons-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { fixData } from "@/data/how-it-works";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../features/preview-window";

const diffStyles = {
  context: "text-muted-foreground",
  removed: "bg-destructive/10 text-destructive",
  added: "bg-success/10 text-success",
} as const;

const marks = { context: " ", removed: "-", added: "+" } as const;

/**
 * Step 3 preview: the pull request Lockbyte opens, with the diff, the checks
 * that ran and a working Merge button.
 */
export function FixPreview() {
  const { pr, diff, checks, merge } = fixData;
  const [merged, setMerged] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const shown = inView || reduceMotion;

  return (
    <PreviewWindow
      title={
        <span className="flex min-w-0 items-center gap-2">
          <IconGitPullRequest
            aria-hidden="true"
            className={cn(
              "size-4 shrink-0",
              merged ? "text-highlight" : "text-success",
            )}
          />
          <span className="truncate">
            {fixData.title} #{pr.number}
          </span>
        </span>
      }
      note={pr.branch}
      className="min-h-72"
    >
      <div ref={ref} className="flex flex-1 flex-col">
        <div className="flex flex-col gap-1 border-b border-border px-3.5 py-3">
          <p className="truncate text-[13px] leading-snug font-medium">
            {pr.title}
          </p>
          <p className="truncate text-[11px] leading-snug text-muted-foreground">
            {pr.file}
          </p>
        </div>

        <pre
          aria-label="Code change"
          className="overflow-x-auto border-b border-border py-2 text-[11.5px] leading-[1.7]"
        >
          {diff.map((row, i) => (
            <motion.code
              key={`${row.kind}-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: shown ? 1 : 0 }}
              transition={{ duration: 0.25, delay: 0.1 + i * 0.12 }}
              className={cn(
                "block px-3.5 whitespace-pre",
                diffStyles[row.kind],
              )}
            >
              <span aria-hidden="true" className="mr-3 inline-block w-5 text-right opacity-60">
                {row.line}
              </span>
              <span aria-hidden="true">{marks[row.kind]} </span>
              <span className="sr-only">{row.kind}: </span>
              {row.text}
            </motion.code>
          ))}
        </pre>

        <ul className="flex flex-col gap-1.5 px-3.5 py-3">
          {checks.map((check, i) => (
            <motion.li
              key={check}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: shown ? 1 : 0, x: shown ? 0 : -6 }}
              transition={{ duration: 0.25, delay: 0.7 + i * 0.15 }}
              className="flex items-center gap-2 text-[11.5px] text-muted-foreground"
            >
              <IconCircleCheck
                aria-hidden="true"
                className="size-3.5 shrink-0 text-success"
              />
              {check}
            </motion.li>
          ))}
        </ul>

        <div className="mt-auto flex h-12 items-center justify-between gap-3 border-t border-border px-3.5">
          <p
            aria-live="polite"
            className={cn(
              "flex items-center gap-1.5 text-[11px]",
              merged ? "text-success" : "text-muted-foreground",
            )}
          >
            {merged ? (
              <>
                <IconGitMerge aria-hidden="true" className="size-3.5" />
                {merge.done}
              </>
            ) : (
              "Ready to merge"
            )}
          </p>
          {!merged && (
            <Button size="xs" onClick={() => setMerged(true)}>
              <IconGitMerge aria-hidden="true" />
              {merge.label}
            </Button>
          )}
        </div>
      </div>
    </PreviewWindow>
  );
}
