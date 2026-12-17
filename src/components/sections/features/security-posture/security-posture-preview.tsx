import { postureData, type PostureTone } from "@/data/security-posture";
import { cn } from "@/lib/utils";
import { PreviewWindow } from "../preview-window";
import { FindingsChart } from "./findings-chart";
import { ScoreRing } from "./score-ring";

const toneStyles: Record<PostureTone, string> = {
  good: "text-success",
  bad: "text-destructive",
  neutral: "text-muted-foreground",
};

/**
 * The Security posture preview: one score for the whole stack, three
 * headline numbers, and a week of findings detected against resolved.
 */
export function SecurityPosturePreview() {
  const { score, areas, stats } = postureData;

  return (
    <PreviewWindow title={postureData.title} className="@container">
      <div className="flex flex-1 flex-col @xl:flex-row">
        <div className="flex shrink-0 flex-col items-center gap-3 border-b border-border p-4 @xl:w-52 @xl:border-r @xl:border-b-0">
          <ScoreRing
            value={score.value}
            ticks={score.ticks}
            label={score.label}
          />
          <span className="rounded-full border border-success px-2.5 py-0.5 text-[11px] text-success">
            {score.status}
          </span>
          <ul className="mt-1 flex w-full max-w-64 flex-col gap-2.5">
            {areas.map((area) => (
              <li
                key={area.label}
                className="grid grid-cols-[3.25rem_1fr_1.5rem] items-center gap-2 text-[11px] text-muted-foreground"
              >
                <span>{area.label}</span>
                <span
                  role="presentation"
                  className="h-1 overflow-hidden rounded-full bg-border"
                >
                  <span
                    className="block h-full bg-primary"
                    style={{ width: `${area.value}%` }}
                  />
                </span>
                <span className="text-right text-foreground tabular-nums">
                  {area.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3.5">
          <dl className="grid grid-cols-1 gap-2 @2xl:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-md border border-border p-2.5 text-[11px]"
              >
                <dt className="text-muted-foreground">{stat.label}</dt>
                <dd className="mt-1 text-[17px] leading-tight font-bold text-foreground">
                  {stat.value}
                </dd>
                <dd className={cn("mt-0.5", toneStyles[stat.tone])}>
                  {stat.note}
                </dd>
              </div>
            ))}
          </dl>
          <FindingsChart />
        </div>
      </div>
    </PreviewWindow>
  );
}
