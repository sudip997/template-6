"use client";

import { IconRefresh } from "@tabler/icons-react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { consoleData } from "@/data/hero-console";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";
import { FindingsPanel } from "./findings-panel";
import { FixPanel } from "./fix-panel";
import { ScanPanel } from "./scan-panel";
import { useConsoleDemo } from "./use-console-demo";

const tabs = [
  { id: "scan", label: "Scan" },
  { id: "findings", label: "Findings" },
  { id: "fix", label: "Fix" },
] as const;

type Tab = (typeof tabs)[number]["id"];

/**
 * An interactive product preview: a scan runs, findings appear, and the
 * visitor can preview and apply each fix. Below `lg` the three panels become tabs.
 */
export function SecurityConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const demo = useConsoleDemo(inView);
  const [tab, setTab] = useState<Tab>("findings");

  const showOnMobile = (id: Tab) =>
    cn(tab === id ? "block" : "hidden", "lg:block");

  const hint = demo.allResolved
    ? "All findings resolved. Replay to run the scan again."
    : demo.hasFindings
      ? "Select a finding to preview its fix."
      : "Scanning your environment";

  const stats = [
    {
      label: "Security score",
      accent: true,
      value: demo.hasFindings ? (
        <>
          <CountUp value={demo.score} />
          <span className="text-[13px] font-normal text-muted-foreground">
            /100
          </span>
        </>
      ) : (
        "--"
      ),
    },
    {
      label: "Assets watched",
      value: demo.assetsKnown ? consoleData.assets : "--",
    },
    {
      label: "Open findings",
      value: demo.hasFindings ? String(demo.openCount) : "--",
    },
    {
      label: "Compliance checks",
      value: (
        <>
          {demo.compliancePassed}
          <span className="text-[13px] font-normal text-muted-foreground">
            /{consoleData.compliance.total}
          </span>
        </>
      ),
    },
  ];

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Product preview with sample data"
      className="overflow-hidden rounded-xl border border-border bg-card text-left text-card-foreground shadow-2xl shadow-black/10 dark:shadow-black/40"
    >
      <div className="flex h-12 items-center justify-between border-b border-border pr-2 pl-4 text-xs text-muted-foreground sm:pl-5">
        <span className="truncate">
          {consoleData.title}
          <span className="hidden sm:inline">
            <span aria-hidden="true"> · </span>
            {consoleData.note}
          </span>
        </span>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            demo.replay();
            setTab("findings");
          }}
          className="h-11 gap-1.5 px-3 text-xs text-foreground"
        >
          <IconRefresh className="size-3.5" />
          Replay scan
        </Button>
      </div>

      <dl className="grid grid-cols-2 border-b border-border lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-4 sm:px-5 [&:nth-child(-n+2)]:border-b [&:nth-child(-n+2)]:border-border lg:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-border lg:border-r lg:border-border lg:last:border-r-0"
          >
            <dt className="text-[11px] text-muted-foreground">{stat.label}</dt>
            <dd
              className={cn(
                "text-2xl font-extrabold tabular-nums",
                stat.accent && "text-highlight",
              )}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div
        role="group"
        aria-label="Console view"
        className="grid grid-cols-3 border-b border-border lg:hidden"
      >
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "h-11 border-b-2 text-xs outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              tab === id
                ? "border-primary font-bold text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid min-h-80 lg:min-h-[26rem] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,1.3fr)]">
        <div
          className={cn(showOnMobile("scan"), "lg:border-r lg:border-border")}
        >
          <ScanPanel step={demo.step} stageStatus={demo.stageStatus} />
        </div>
        <div
          className={cn(
            showOnMobile("findings"),
            "lg:border-r lg:border-border",
          )}
        >
          <FindingsPanel
            findings={demo.visible}
            selectedIndex={demo.selectedIndex}
            isFixed={demo.isFixed}
            hint={hint}
            onSelect={(i) => {
              demo.select(i);
              setTab("fix");
            }}
          />
        </div>
        <div className={showOnMobile("fix")}>
          <FixPanel
            finding={demo.selected}
            fixed={demo.selected ? demo.isFixed(demo.selected.id) : false}
            onApply={() => demo.selected && demo.apply(demo.selected.id)}
          />
        </div>
      </div>

      <p role="status" className="sr-only">
        {demo.announcement}
      </p>
    </div>
  );
}
