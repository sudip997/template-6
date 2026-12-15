import { siteConfig } from "@/config/site";

/** Sample data for the Threat monitoring card's live preview. Edit freely. */

export type ThreatSeverity = "critical" | "high" | "medium" | "info";
export type CountedSeverity = Exclude<ThreatSeverity, "info">;
export type ThreatStatus = "blocked" | "open" | "resolved";

export type ThreatEvent = {
  id: string;
  severity: ThreatSeverity;
  title: string;
  source: string;
  status: ThreatStatus;
};

/** An event already on screen when the card first renders. */
export type TimedThreatEvent = ThreatEvent & { time: string };

/** An event that arrives later. `gap` is the seconds since the previous event. */
export type StreamedThreatEvent = ThreatEvent & { gap: number };

const initialEvents: TimedThreatEvent[] = [
  {
    id: "credential-stuffing",
    time: "14:02:11",
    severity: "critical",
    title: "Credential stuffing on /api/login",
    source: "412 attempts · 198.51.100.24",
    status: "blocked",
  },
  {
    id: "iam-key",
    time: "14:01:58",
    severity: "high",
    title: "IAM key created outside CI",
    source: "iam:user/deploy-bot · us-east-1",
    status: "open",
  },
  {
    id: "new-asn",
    time: "14:01:43",
    severity: "medium",
    title: "Outbound traffic to a new ASN",
    source: "web-prod-3 · 14 MB sent",
    status: "open",
  },
  {
    id: "privilege-escalation",
    time: "14:01:20",
    severity: "high",
    title: "Privilege escalation attempt",
    source: "k8s · payments namespace",
    status: "blocked",
  },
  {
    id: "rate-limit",
    time: "14:00:52",
    severity: "info",
    title: "Rate limit rule applied",
    source: "edge-waf · automatic",
    status: "resolved",
  },
];

/** New events arrive from this list in order, then it loops. */
const stream: StreamedThreatEvent[] = [
  {
    id: "sql-injection",
    gap: 6,
    severity: "critical",
    title: "SQL injection attempt on /api/search",
    source: "orders-api · 198.51.100.77",
    status: "blocked",
  },
  {
    id: "bucket-acl",
    gap: 9,
    severity: "high",
    title: "Public ACL set on storage bucket",
    source: "s3://billing-exports · prod",
    status: "open",
  },
  {
    id: "login-location",
    gap: 7,
    severity: "medium",
    title: "Sign-in from an unusual location",
    source: "j.rivera · Lagos, NG",
    status: "open",
  },
  {
    id: "waf-rule",
    gap: 8,
    severity: "info",
    title: "WAF rule updated",
    source: "edge-waf · automatic",
    status: "resolved",
  },
  {
    id: "root-container",
    gap: 5,
    severity: "high",
    title: "Container running as root",
    source: "pod/payments-worker-7f9",
    status: "open",
  },
  {
    id: "exposed-key",
    gap: 11,
    severity: "critical",
    title: "API key exposed in public repo",
    source: "acme/web · .env.production",
    status: "open",
  },
  {
    id: "port-scan",
    gap: 6,
    severity: "medium",
    title: "Port scan from a single host",
    source: "203.0.113.9 · 1,024 ports",
    status: "blocked",
  },
  {
    id: "cert-renewed",
    gap: 9,
    severity: "info",
    title: "Certificate renewed",
    source: "api.acme.dev · automatic",
    status: "resolved",
  },
];

export const threatData = {
  title: `${siteConfig.name.toLowerCase()} / events`,
  rateLabel: "Events / min",
  incidents: 3,
  /** How often a new event arrives while the card is live. */
  tickMs: 3200,
  initialEvents,
  stream,
  rates: {
    /** Events per minute over the last hour. The last value is shown. */
    initial: [
      1136, 1150, 1142, 1166, 1158, 1178, 1171, 1149, 1188, 1196, 1182, 1205,
      1192, 1214, 1199, 1186, 1222, 1208, 1230, 1198, 1219, 1241, 1236, 1204,
    ],
    /** Next values, one per new event, looping. */
    stream: [1217, 1233, 1209, 1246, 1228, 1252, 1224, 1239, 1215, 1231],
  },
  /** Detections in the last 24 hours. New events add to these. */
  counts: { critical: 3, high: 17, medium: 62 } satisfies Record<
    CountedSeverity,
    number
  >,
};
