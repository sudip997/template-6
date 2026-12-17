import {
  IconActivity,
  IconBug,
  IconClipboardCheck,
  IconCloudLock,
  IconPlug,
  IconShieldCheck,
  type Icon,
} from "@tabler/icons-react";

/** All navbar content lives here so buyers can edit it in one place. */

export type ProductItem = {
  title: string;
  description: string;
  href: string;
  icon: Icon;
};

export const productMenu = {
  label: "Product",
  items: [
    {
      title: "Threat monitoring",
      description: "Live detection across your whole stack.",
      href: "#threat-monitoring",
      icon: IconActivity,
    },
    {
      title: "Vulnerability detection",
      description: "Find exploitable flaws in code and dependencies.",
      href: "#vulnerability-detection",
      icon: IconBug,
    },
    {
      title: "Cloud security",
      description: "Catch risky settings across AWS, GCP and Azure.",
      href: "#cloud-security",
      icon: IconCloudLock,
    },
    {
      title: "Security posture",
      description: "One score and the weekly trend behind it.",
      href: "#security-posture",
      icon: IconShieldCheck,
    },
    {
      title: "Compliance",
      description: "Continuous SOC 2, ISO 27001 and GDPR checks.",
      href: "#compliance",
      icon: IconClipboardCheck,
    },
    {
      title: "Integrations",
      description: "GitHub, Slack, Jira and more.",
      href: "#integrations",
      icon: IconPlug,
    },
  ] satisfies ProductItem[],
  footer: {
    text: "One platform for code, cloud and runtime.",
    cta: { label: "See all features", href: "#features" },
  },
};

export const navLinks = [
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
] as const;

export const navActions = {
  signIn: { label: "Sign in", href: "#" },
  cta: { label: "Start free scan", href: "#" },
} as const;
