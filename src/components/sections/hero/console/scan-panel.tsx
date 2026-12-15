import { IconCheck } from "@tabler/icons-react";
import { consoleData } from "@/data/hero-console";
import { cn } from "@/lib/utils";
import type { StageStatus } from "./use-console-demo";

export function PanelTitle({
  children,
  aside,
}: {
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between pb-3 text-xs">
      <h3 className="font-bold text-muted-foreground uppercase">{children}</h3>
      {aside && <span className="text-muted-foreground">{aside}</span>}
    </div>
  );
}

export function ScanPanel({
  step,
  stageStatus,
}: {
  step: number;
  stageStatus: (index: number) => StageStatus;
}) {
  const { stages } = consoleData;

  return (
    <div className="p-4 sm:p-5">
      <PanelTitle
        aside={`${Math.min(step, stages.length)}/${stages.length} checks`}
      >
        Scan
      </PanelTitle>
      <ul>
        {stages.map((stage, i) => {
          const status = stageStatus(i);
          return (
            <li
              key={stage.name}
              className="flex items-center gap-3 border-t border-border py-2.5 text-xs"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border",
                  status === "done" && "border-success text-success",
                  status === "running" &&
                    "border-2 border-highlight motion-safe:animate-pulse",
                  status === "queued" && "border-border",
                )}
              >
                {status === "done" && (
                  <IconCheck className="size-3" stroke={3} />
                )}
              </span>
              <span className="grow">{stage.name}</span>
              <span className="text-muted-foreground">
                {status === "done"
                  ? stage.result
                  : status === "running"
                    ? "scanning"
                    : "queued"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
