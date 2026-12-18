import {
  IconBellRinging,
  IconBrandAws,
  IconBrandAzure,
  IconBrandGithub,
  IconBrandGitlab,
  IconBrandSlack,
  IconBrandTeams,
  IconTicket,
  type Icon,
} from "@tabler/icons-react";

/** Sample data for the Integrations card. Edit freely. */

export const integrationsData = {
  title: "integrations.connected",
  /** The finding that gets routed. */
  finding: { severity: "critical", title: "hardcoded AWS key" },
  /** Where the finding goes. Each one can be switched off in the preview. */
  routes: [
    {
      id: "slack",
      icon: IconBrandSlack,
      name: "#sec-alerts",
      done: "message sent · 2s ago",
    },
    {
      id: "jira",
      icon: IconTicket,
      name: "Jira · SEC-1042",
      done: "ticket created · synced",
    },
    {
      id: "github",
      icon: IconBrandGithub,
      name: "GitHub · PR 482",
      done: "review comment posted",
    },
    {
      id: "pagerduty",
      icon: IconBellRinging,
      name: "PagerDuty",
      done: "on-call paged · acked",
    },
  ] satisfies { id: string; icon: Icon; name: string; done: string }[],
  /** The tool grid. `connected` tools get a green dot. */
  tools: [
    { name: "GitHub", icon: IconBrandGithub, connected: true },
    { name: "GitLab", icon: IconBrandGitlab, connected: true },
    { name: "Slack", icon: IconBrandSlack, connected: true },
    { name: "Microsoft Teams", icon: IconBrandTeams, connected: false },
    { name: "Jira", icon: IconTicket, connected: true },
    { name: "Azure", icon: IconBrandAzure, connected: false },
    { name: "AWS", icon: IconBrandAws, connected: true },
  ] satisfies { name: string; icon: Icon; connected: boolean }[],
  moreCount: 40,
} as const;
