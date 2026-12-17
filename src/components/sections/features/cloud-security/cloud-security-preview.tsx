"use client";

import { IconChevronRight } from "@tabler/icons-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  cloudData,
  cloudIssues,
  totalResources,
  type CloudSeverity,
} from "@/data/cloud-security";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../preview-window";
import { SeverityBadge } from "../severity-badge";
import { ResourceGroup } from "./resource-group";

const legend: { severity: CloudSeverity; label: string; swatch: string }[] = [
  { severity: "critical", label: "Critical", swatch: "bg-destructive" },
  { severity: "high", label: "High", swatch: "bg-warning" },
  { severity: "medium", label: "Medium", swatch: "bg-primary" },
];

const number = new Intl.NumberFormat("en-US");

/**
 * The Cloud security preview: a map of every resource, one square per few,
 * grouped by account. Flagged squares light up in their severity color, and
 * picking one shows its issue below. Next steps through them worst first.
 */
export function CloudSecurityPreview() {
  const [selectedId, setSelectedId] = useState(cloudData.initialIssue);

  const selected =
    cloudIssues.find((issue) => issue.id === selectedId) ?? cloudIssues[0];

  const next = () => {
    const index = cloudIssues.findIndex((issue) => issue.id === selected.id);
    setSelectedId(cloudIssues[(index + 1) % cloudIssues.length].id);
  };

  return (
    <PreviewWindow
      title={<span className="truncate">{cloudData.title}</span>}
      className="@container"
    >
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border px-3.5">
        <p className="text-xs">
          <span className="font-extrabold tabular-nums">
            {number.format(totalResources)}
          </span>{" "}
          <span className="text-muted-foreground">resources</span>
        </p>
        <ul className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
          {legend.map((item) => (
            <li key={item.severity} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn("size-2 rounded-xs", item.swatch)}
              />
              <span className="@max-[319px]:sr-only">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1 p-3.5 [--cell:10px] @min-[320px]:[--cell:14px]">
        <div className="flex flex-wrap items-start gap-x-3 gap-y-4 @min-[320px]:gap-x-4">
          {cloudData.accounts.map((account) => (
            <ResourceGroup
              key={account.id}
              account={account}
              selectedId={selected.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>
        <p className="mt-3.5 text-[11px] leading-normal text-muted-foreground">
          1 square = {cloudData.resourcesPerSquare} resources. Select a colored
          square to see the issue.
        </p>
      </div>

      <div className="flex h-22 shrink-0 items-center gap-3 border-t border-border pr-1.5 pl-3.5">
        <div
          aria-live="polite"
          className="flex min-w-0 flex-1 flex-col justify-center gap-1.5"
        >
          <div className="flex min-w-0 items-start gap-2">
            <SeverityBadge severity={selected.severity} />
            <p className="line-clamp-2 text-[13px] leading-snug font-medium">
              {selected.title}
            </p>
          </div>
          <p className="line-clamp-2 text-[11.5px] leading-snug text-muted-foreground">
            {selected.resource} · {selected.account.provider} ·{" "}
            {selected.account.name}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={next}
          className="size-11 shrink-0"
        >
          <IconChevronRight className="size-4" />
          <span className="sr-only">Next issue</span>
        </Button>
      </div>
    </PreviewWindow>
  );
}
