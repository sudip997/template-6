import { cn } from "@/lib/utils";

/**
 * The window frame shared by every card preview: a thin header bar with a
 * title on the left and a note or action on the right.
 */
export function PreviewWindow({
  title,
  note = "sample data",
  action,
  className,
  children,
}: {
  title: React.ReactNode;
  note?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-background text-left",
        className,
      )}
    >
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border pr-2 pl-3.5 text-xs text-muted-foreground">
        <div className="flex min-w-0 items-center gap-2">{title}</div>
        <div className="flex shrink-0 items-center gap-1">
          {note && <span className="hidden sm:inline">{note}</span>}
          {action}
        </div>
      </div>
      {children}
    </div>
  );
}
