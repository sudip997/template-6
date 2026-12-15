import { cn } from "@/lib/utils";

const WIDTH = 220;
const HEIGHT = 44;
const PAD = 4;

/** A small area chart drawn with plain SVG, so no chart library is needed. */
export function Sparkline({
  values,
  label,
  className,
}: {
  values: number[];
  label: string;
  className?: string;
}) {
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;

  const line = values
    .map((value, i) => {
      const x = (i / (values.length - 1)) * WIDTH;
      const y = PAD + (1 - (value - min) / span) * (HEIGHT - PAD * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={cn("h-14 w-full overflow-visible", className)}
    >
      <polygon
        points={`${line} ${WIDTH},${HEIGHT} 0,${HEIGHT}`}
        className="fill-primary/20"
      />
      <polyline
        points={line}
        fill="none"
        strokeWidth={1.5}
        strokeLinejoin="round"
        className="stroke-foreground [vector-effect:non-scaling-stroke]"
      />
    </svg>
  );
}
