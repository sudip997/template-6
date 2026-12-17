import {
  IconActivity,
  IconBug,
  IconClipboardCheck,
  IconCloudLock,
  IconPlug,
  IconShieldCheck,
  type Icon,
} from "@tabler/icons-react";
import { siteConfig } from "@/config/site";

/** All features section copy lives here so buyers can edit it in one place. */

export const featuresSection = {
  eyebrow: "// platform",
  headline: {
    before: "One platform for code, cloud and",
    highlight: "runtime.",
  },
  description: `${siteConfig.name} watches your cloud, code and runtime in one place, so every finding arrives ranked and with the fix attached.`,
} as const;

/** Each id doubles as the anchor the navbar's Product menu links to. */
export type FeatureId =
  | "threat-monitoring"
  | "vulnerability-detection"
  | "cloud-security"
  | "security-posture"
  | "compliance"
  | "integrations";

export type Feature = {
  id: FeatureId;
  icon: Icon;
  tag: string;
  title: string;
  description: string;
  /** Label shown in the header bar of the card's preview window. */
  previewTitle: string;
};

export const features = [
  {
    id: "threat-monitoring",
    icon: IconActivity,
    tag: "Real-time",
    title: "Threat monitoring",
    description:
      "Live detection across your whole stack. Every event is correlated and ranked before it reaches you.",
    previewTitle: `${siteConfig.name.toLowerCase()} / events`,
  },
  {
    id: "vulnerability-detection",
    icon: IconBug,
    tag: "Code and deps",
    title: "Vulnerability detection",
    description:
      "Find exploitable flaws in code and dependencies, ranked by real-world risk.",
    previewTitle: "findings.list",
  },
  {
    id: "cloud-security",
    icon: IconCloudLock,
    tag: "AWS · GCP · Azure",
    title: "Cloud security",
    description:
      "Catch risky settings across every account before they become incidents.",
    previewTitle: "cloud.resources",
  },
  {
    id: "security-posture",
    icon: IconShieldCheck,
    tag: "Score · Trends · SLAs",
    title: "Security posture",
    description:
      "One score for your whole stack, with the trends behind it, so you can see whether risk is shrinking week over week.",
    previewTitle: "posture.overview",
  },
  {
    id: "compliance",
    icon: IconClipboardCheck,
    tag: "SOC 2 · ISO 27001 · GDPR",
    title: "Compliance",
    description:
      "Continuous control checks and audit-ready evidence, collected as you ship.",
    previewTitle: "compliance.controls",
  },
  {
    id: "integrations",
    icon: IconPlug,
    tag: "GitHub · Slack · Jira",
    title: "Integrations",
    description:
      "Send findings to the tools your team already works in, and keep tickets in sync.",
    previewTitle: "integrations.connected",
  },
] satisfies Feature[];
