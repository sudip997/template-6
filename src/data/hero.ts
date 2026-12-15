/** All hero copy lives here so buyers can edit it in one place. */
export const hero = {
  badge: "Monitoring cloud, code and runtime",
  headline: {
    before: "Find the breach before",
    highlight: "it finds you.",
  },
  description:
    "Lockbyte scans your cloud and code, ranks what is actually exploitable, and shows the exact change that fixes it.",
  primaryCta: { label: "Start free scan", href: "#" },
  secondaryCta: { label: "Book a demo", href: "#" },
  command: "npx lockbyte scan --cloud",
  note: "Free for 14 days. No credit card required.",
} as const;
