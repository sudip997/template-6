import { IconCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import type { Finding } from "@/data/hero-console";
import { PanelTitle } from "./scan-panel";

export function FixPanel({
  finding,
  fixed,
  onApply,
}: {
  finding: Finding | null;
  fixed: boolean;
  onApply: () => void;
}) {
  return (
    <div className="flex h-full flex-col gap-3 p-4 text-xs sm:p-5">
      <PanelTitle>Fix preview</PanelTitle>

      {finding ? (
        <>
          <p className="text-muted-foreground">{finding.file}</p>
          <div className="overflow-hidden rounded-md border border-border leading-8">
            <p className="bg-destructive/10 px-3 break-all text-destructive">
              <span aria-hidden="true">- </span>
              <span className="sr-only">Removed: </span>
              {finding.before}
            </p>
            <p className="bg-success/10 px-3 break-all text-success">
              <span aria-hidden="true">+ </span>
              <span className="sr-only">Added: </span>
              {finding.after}
            </p>
          </div>
          <p className="leading-relaxed text-muted-foreground">{finding.why}</p>
          <dl className="flex items-center justify-between gap-4 border-y border-border py-2.5">
            <dt className="text-muted-foreground">Affected</dt>
            <dd className="text-right">{finding.impact}</dd>
          </dl>
          <Button
            type="button"
            variant={fixed ? "outline" : "default"}
            disabled={fixed}
            onClick={onApply}
            className="mt-auto h-11 text-[13px] font-bold disabled:opacity-100"
          >
            {fixed ? (
              <>
                <IconCheck className="text-success" stroke={2.6} />
                <span className="text-success">Fix applied</span>
              </>
            ) : (
              "Apply fix"
            )}
          </Button>
        </>
      ) : (
        <p className="leading-relaxed text-muted-foreground">
          Waiting for the scan to report findings.
        </p>
      )}
    </div>
  );
}
