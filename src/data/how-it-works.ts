import {
  IconBrandAws,
  IconBrandGithub,
  IconCloud,
  IconCode,
  IconPackage,
  IconServer2,
  type Icon,
} from "@tabler/icons-react";
import { siteConfig } from "@/config/site";

/** All How it works copy and sample data live here so buyers can edit it in one place. */

export const howItWorksSection = {
  eyebrow: "// how it works",
  headline: {
    before: "From first connect to merged fix in",
    highlight: "three steps.",
  },
  description: `${siteConfig.name} needs no agents and no pipeline rewrite. Connect a repo or a cloud account and the first ranked findings arrive in minutes.`,
} as const;

export type StepId = "connect" | "scan" | "fix";

export const steps = [
  {
    id: "connect",
    number: "01",
    title: "Connect",
    description:
      "Link your repos and cloud accounts with read-only access. Setup takes about two minutes.",
  },
  {
    id: "scan",
    number: "02",
    title: "Scan",
    description:
      "Code, dependencies and cloud config are checked continuously and ranked by real risk.",
  },
  {
    id: "fix",
    number: "03",
    title: "Fix",
    description:
      "Get a ready pull request with the patch and the context. Review it, merge it, done.",
  },
] satisfies { id: StepId; number: string; title: string; description: string }[];

/** Step 1 preview. The last source can be connected from the preview. */
export const connectData = {
  title: "connections",
  note: "read-only access",
  sources: [
    {
      id: "github",
      icon: IconBrandGithub,
      name: "GitHub",
      detail: "acme · 14 repositories",
      connected: true,
    },
    {
      id: "aws",
      icon: IconBrandAws,
      name: "AWS",
      detail: "prod · 3 regions",
      connected: true,
    },
    {
      id: "gcp",
      icon: IconCloud,
      name: "Google Cloud",
      detail: "staging · 2 projects",
      connected: false,
    },
  ] satisfies {
    id: string;
    icon: Icon;
    name: string;
    detail: string;
    connected: boolean;
  }[],
  footer: "Revoke access at any time.",
} as const;

/** Step 2 preview. Each track fills to 100% in turn. */
export const scanData = {
  title: "scan.run",
  tracks: [
    { id: "code", icon: IconCode, label: "Code", detail: "1,284 files" },
    {
      id: "deps",
      icon: IconPackage,
      label: "Dependencies",
      detail: "312 packages",
    },
    {
      id: "cloud",
      icon: IconServer2,
      label: "Cloud config",
      detail: "86 resources",
    },
  ] satisfies { id: string; icon: Icon; label: string; detail: string }[],
  /** Findings shown once every track is complete. */
  findings: [
    { severity: "critical", count: 2 },
    { severity: "high", count: 7 },
    { severity: "medium", count: 12 },
  ] as const,
  summary: "21 findings ranked by exploitability",
} as const;

/** Step 3 preview: the pull request Lockbyte opens. */
export const fixData = {
  title: "pull-request",
  pr: {
    number: 482,
    title: "fix: bump lodash to 4.17.21",
    branch: "lockbyte/fix-lodash",
    file: "package.json",
  },
  diff: [
    { kind: "context", line: 14, text: '"dependencies": {' },
    { kind: "removed", line: 15, text: '  "lodash": "4.17.15",' },
    { kind: "added", line: 15, text: '  "lodash": "4.17.21",' },
    { kind: "context", line: 16, text: '  "express": "4.19.2"' },
  ] satisfies {
    kind: "context" | "removed" | "added";
    line: number;
    text: string;
  }[],
  checks: ["Tests passed", "No new findings", "CVE-2021-23337 resolved"],
  merge: { label: "Merge", done: "Merged · finding resolved" },
} as const;
