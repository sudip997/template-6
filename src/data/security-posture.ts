/** Sample data for the Security posture card. Edit freely. */

export type PostureTone = "good" | "bad" | "neutral";

export const postureData = {
  title: "posture.overview",
  score: {
    value: 87,
    label: "Security score",
    status: "Healthy",
    /** The ring is drawn as this many ticks. */
    ticks: 40,
  },
  /** Scores out of 100 for each area. */
  areas: [
    { label: "Cloud", value: 91 },
    { label: "Code", value: 84 },
    { label: "Identity", value: 79 },
  ],
  stats: [
    { label: "Open findings", value: "38", note: "−12% vs last week", tone: "good" },
    { label: "Mean time to fix", value: "2.4 days", note: "−18%", tone: "good" },
    { label: "Critical open", value: "1", note: "1 past SLA", tone: "bad" },
  ] satisfies {
    label: string;
    value: string;
    note: string;
    tone: PostureTone;
  }[],
  week: {
    title: "Findings · this week",
    initialDay: "Fri",
    days: [
      { day: "Mon", detected: 38, resolved: 41 },
      { day: "Tue", detected: 52, resolved: 58 },
      { day: "Wed", detected: 29, resolved: 33 },
      { day: "Thu", detected: 44, resolved: 47 },
      { day: "Fri", detected: 61, resolved: 74 },
      { day: "Sat", detected: 18, resolved: 22 },
      { day: "Sun", detected: 9, resolved: 12 },
    ],
  },
} as const;
