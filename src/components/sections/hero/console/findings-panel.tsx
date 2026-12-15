import { motion } from "motion/react";
import type { Finding, Severity } from "@/data/hero-console";
import { cn } from "@/lib/utils";
import { PanelTitle } from "./scan-panel";

const severityStyle: Record<Severity, { label: string; className: string }> = {
  critical: { label: "CRITICAL", className: "text-destructive" },
  high: { label: "HIGH", className: "text-warning" },
  medium: { label: "MEDIUM", className: "text-highlight" },
};

export function FindingsPanel({
  findings,
  selectedIndex,
  isFixed,
  onSelect,
  hint,
}: {
  findings: Finding[];
  selectedIndex: number;
  isFixed: (id: string) => boolean;
  onSelect: (index: number) => void;
  hint: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pt-4 sm:px-5 sm:pt-5">
        <PanelTitle>Findings</PanelTitle>
      </div>
      <ul className="grow">
        {findings.map((finding, i) => {
          const fixed = isFixed(finding.id);
          const severity = severityStyle[finding.severity];
          const active = i === selectedIndex;
          return (
            <motion.li
              key={finding.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="border-t border-border"
            >
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(i)}
                className={cn(
                  "flex min-h-16 w-full flex-col items-start gap-1 px-4 py-3 text-left outline-none hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-5",
                  active &&
                    "bg-muted shadow-[inset_0_0_0_1px_var(--highlight)]",
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-bold",
                    fixed ? "text-success" : severity.className,
                  )}
                >
                  {fixed ? "RESOLVED" : severity.label}
                </span>
                <span className="text-[13px] font-medium">{finding.title}</span>
                <span className="text-[11px] text-muted-foreground">
                  {finding.location}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-auto border-t border-border px-4 py-3.5 text-[11px] text-muted-foreground sm:px-5">
        {hint}
      </p>
    </div>
  );
}
