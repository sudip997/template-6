import { siteConfig } from "@/config/site";
import type { LogoId } from "@/data/logo-cloud";

/**
 * All Testimonials and stats copy lives here so buyers can edit it in one place.
 *
 * The customers are fictional. Each `id` reuses a wordmark from the logo cloud
 * (see logo-cloud/logos.tsx), so the rail stays consistent with it. To use real
 * customers, replace the wordmarks there and keep the ids in sync.
 */

export const testimonialsSection = {
  eyebrow: "// customers",
  headline: {
    before: "Security teams ship faster with",
    highlight: `${siteConfig.name}.`,
  },
} as const;

/** How long each customer stays on screen before the next one, in milliseconds. */
export const autoplayMs = 7000;

export type Testimonial = {
  id: LogoId;
  company: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
  /** One measurable outcome, shown beside the quote. */
  result: { value: string; label: string };
};

export const testimonials = [
  {
    id: "northwind",
    company: "Northwind",
    name: "Maya Rodriguez",
    role: "VP Security",
    initials: "MR",
    quote:
      "We cut our mean time to remediate from nine days to two. It opens the pull request with the patch and the context, so engineers just review and merge.",
    result: { value: "9d to 2d", label: "mean time to remediate" },
  },
  {
    id: "parallax",
    company: "Parallax",
    name: "Daniel Kim",
    role: "CISO",
    initials: "DK",
    quote:
      "The cloud heat map found a public storage bucket in our very first scan. It had been exposed for months.",
    result: { value: "1 scan", label: "to find the exposed bucket" },
  },
  {
    id: "vantage",
    company: "Vantage",
    name: "Priya Shah",
    role: "SecOps lead",
    initials: "PS",
    quote:
      "Alert noise dropped by more than half inside a month, because findings arrive ranked by real risk, not by raw count.",
    result: { value: "-54%", label: "alert volume in 30 days" },
  },
  {
    id: "helix",
    company: "Helix",
    name: "Tom Becker",
    role: "Platform engineer",
    initials: "TB",
    quote:
      "The CLI runs in CI in under a minute and fails the build only on what matters. Developers actually leave it switched on.",
    result: { value: "52 sec", label: "median CI scan time" },
  },
  {
    id: "orbitron",
    company: "Orbitron",
    name: "Lena Okafor",
    role: "GRC manager",
    initials: "LO",
    quote:
      "SOC 2 evidence now collects itself. Audit prep went from three weeks of screenshots to a few days of review.",
    result: { value: "3 wk to 4d", label: "audit preparation" },
  },
] satisfies Testimonial[];

export type Stat = {
  id: string;
  value: number;
  /** Digits after the decimal point. */
  decimals: number;
  prefix?: string;
  /** Unit shown after the number in the accent color, e.g. "%" or " min". */
  suffix: string;
  label: string;
};

export const stats = [
  {
    id: "first-finding",
    value: 4,
    decimals: 0,
    suffix: " min",
    label: "median time to first finding",
  },
  {
    id: "remediation",
    value: 62,
    decimals: 0,
    prefix: "-",
    suffix: "%",
    label: "time to remediate",
  },
  {
    id: "fix-prs",
    value: 1.2,
    decimals: 1,
    suffix: "M",
    label: "fix pull requests merged",
  },
  {
    id: "uptime",
    value: 99.99,
    decimals: 2,
    suffix: "%",
    label: "platform uptime, 12 months",
  },
] satisfies Stat[];
