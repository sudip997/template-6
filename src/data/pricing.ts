import { siteConfig } from "@/config/site";

/** All Pricing copy, plans and prices live here so buyers can edit them in one place. */

export const pricingSection = {
  eyebrow: "// pricing",
  headline: {
    before: "Pricing that scales with your",
    highlight: "attack surface.",
  },
  description:
    "Start free with three repositories. Upgrade when you need continuous scanning, auto-fix pull requests and compliance reports.",
} as const;

export type Billing = "monthly" | "yearly";

/** Percentage taken off the monthly price when billed yearly. Shown on the toggle. */
export const yearlyDiscount = 20;

export type PlanId = "developer" | "team" | "business" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  /** Monthly price per billing period in USD. `null` shows "Custom". */
  price: { monthly: number; yearly: number } | null;
  /** Shown under the price when there is no billed-yearly total to show. */
  note: string;
  /** Key limits, shown as monospace key/value rows. */
  specs: { label: string; value: string }[];
  /** Line above the feature list. */
  lead: string;
  features: string[];
  cta: { label: string; href: string };
  /** Highlights the card as the recommended plan. */
  featured?: boolean;
  /** Optional copyable command shown above the features. */
  command?: string;
};

export const plans: Plan[] = [
  {
    id: "developer",
    name: "Developer",
    tagline: "For solo builders and side projects.",
    price: { monthly: 0, yearly: 0 },
    note: "Free forever",
    specs: [
      { label: "repositories", value: "3" },
      { label: "cloud accounts", value: "1" },
      { label: "scans", value: "daily" },
      { label: "history", value: "7 days" },
    ],
    lead: "Includes:",
    features: [
      "Vulnerability detection",
      "Dependency scanning",
      "Security CLI",
      "Community support",
    ],
    cta: { label: "Start free", href: "#" },
    command: "npx lockbyte scan",
  },
  {
    id: "team",
    name: "Team",
    tagline: "For product teams shipping weekly.",
    price: { monthly: 49, yearly: 39 },
    note: "Billed monthly",
    specs: [
      { label: "repositories", value: "25" },
      { label: "cloud accounts", value: "3" },
      { label: "scans", value: "continuous" },
      { label: "history", value: "90 days" },
    ],
    lead: "Everything in Developer, plus:",
    features: [
      "Auto-fix pull requests",
      "Slack and Jira integrations",
      "Compliance reports",
      "Priority email support",
    ],
    cta: { label: "Start 14-day trial", href: "#" },
    featured: true,
  },
  {
    id: "business",
    name: "Business",
    tagline: "For growing orgs with audit needs.",
    price: { monthly: 199, yearly: 159 },
    note: "Billed monthly",
    specs: [
      { label: "repositories", value: "unlimited" },
      { label: "cloud accounts", value: "15" },
      { label: "scans", value: "continuous" },
      { label: "history", value: "1 year" },
    ],
    lead: "Everything in Team, plus:",
    features: [
      "SSO and SAML",
      "Audit logs",
      "Custom policies",
      "Dedicated Slack channel",
    ],
    cta: { label: "Start 14-day trial", href: "#" },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For regulated and large-scale teams.",
    price: null,
    note: "Annual contract",
    specs: [
      { label: "repositories", value: "unlimited" },
      { label: "cloud accounts", value: "unlimited" },
      { label: "scans", value: "continuous" },
      { label: "history", value: "custom" },
    ],
    lead: "Everything in Business, plus:",
    features: [
      "SCIM provisioning",
      "Private deployment option",
      "99.99% uptime SLA",
      "Dedicated security engineer",
    ],
    cta: { label: "Talk to sales", href: "#" },
  },
];

export const trust = {
  points: ["14-day trial", "No credit card", "Cancel anytime"],
  badges: ["SOC 2 Type II", "ISO 27001", "GDPR"],
  label: `${siteConfig.name} compliance and trial terms`,
} as const;
