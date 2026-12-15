import { PreviewWindow } from "./preview-window";

const bars = ["w-11/12", "w-7/12", "w-9/12", "w-5/12"];

/** Stands in for a card's preview until that preview is built. */
export function PreviewPlaceholder({ title }: { title: string }) {
  return (
    <PreviewWindow
      title={<span className="truncate">{title}</span>}
      note="layout only"
      className="min-h-36"
    >
      <div aria-hidden="true" className="flex flex-col gap-3 p-4">
        {bars.map((width) => (
          <div key={width} className={`h-2 rounded-full bg-border ${width}`} />
        ))}
      </div>
    </PreviewWindow>
  );
}
