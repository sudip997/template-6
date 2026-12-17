import { cloudData, type CloudAccount, type CloudSeverity } from "@/data/cloud-security";
import { cn } from "@/lib/utils";

const fill: Record<CloudSeverity, string> = {
  critical: "bg-destructive motion-safe:animate-pulse",
  high: "bg-warning",
  medium: "bg-primary",
};

/**
 * One account's squares, one per few resources. Healthy squares are faint
 * and decorative. Flagged ones are buttons that pick an issue. Only the
 * picked square is a tab stop, so the Next button is the keyboard path.
 */
export function ResourceGroup({
  account,
  selectedId,
  onSelect,
}: {
  account: CloudAccount;
  selectedId: string;
  onSelect: (issueId: string) => void;
}) {
  const squares = account.resources / cloudData.resourcesPerSquare;
  const bySquare = new Map(account.issues.map((issue) => [issue.square, issue]));

  return (
    <div
      role="group"
      aria-label={`${account.provider} ${account.name}, ${account.resources} resources, ${account.issues.length} issues`}
      className="flex flex-col gap-2.5"
    >
      <p className="flex items-baseline gap-1.5 text-[11.5px]" aria-hidden="true">
        <span className="font-bold">{account.label}</span>
        <span className="text-muted-foreground @max-[319px]:hidden">
          {account.resources}
        </span>
      </p>
      <div
        className="grid gap-[3px] @min-[320px]:gap-1"
        style={{ gridTemplateColumns: `repeat(${account.columns}, var(--cell))` }}
      >
        {Array.from({ length: squares }, (_, square) => {
          const issue = bySquare.get(square);

          if (!issue) {
            return (
              <span
                key={square}
                aria-hidden="true"
                className="block size-(--cell) rounded-[3px] bg-border"
              />
            );
          }

          const selected = issue.id === selectedId;

          return (
            <button
              key={square}
              type="button"
              aria-pressed={selected}
              aria-label={`${issue.severity}: ${issue.title}, ${issue.resource}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(issue.id)}
              className={cn(
                "relative block size-(--cell) cursor-pointer rounded-[3px] ring-1 ring-foreground/15 transition-transform ring-inset before:absolute before:-inset-0.5 before:content-[''] hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                fill[issue.severity],
                selected && "outline-2 outline-offset-2 outline-foreground",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
