/** Sample data for the hero's interactive scan console. Edit freely. */

export type Severity = "critical" | "high" | "medium";

export type Finding = {
  id: string;
  severity: Severity;
  title: string;
  location: string;
  file: string;
  before: string;
  after: string;
  why: string;
  impact: string;
  /** Security score points gained when the fix is applied. */
  points: number;
};

export const consoleData = {
  title: "lockbyte / production",
  note: "sample data",
  baseScore: 68,
  assets: "1,284",
  compliance: { passed: 41, total: 44 },
  /** The scan steps. A step finishes every ~450ms once the console is in view. */
  stages: [
    { name: "Cloud accounts", result: "3 connected" },
    { name: "Asset inventory", result: "1,284 mapped" },
    { name: "IAM and network rules", result: "checked" },
    { name: "Dependencies", result: "212 scanned" },
    { name: "Code and secrets", result: "scanned" },
  ],
  findings: [
    {
      id: "public-bucket",
      severity: "critical",
      title: "Storage bucket is public",
      location: "s3://billing-exports",
      file: "infra/storage.tf",
      before: 'acl = "public-read"',
      after: 'acl = "private"',
      why: "Anyone with the URL can read invoice exports.",
      impact: "1 bucket, 14,200 objects",
      points: 14,
    },
    {
      id: "open-ssh",
      severity: "high",
      title: "SSH open to the internet",
      location: "sg-web-prod",
      file: "infra/network.tf",
      before: 'cidr_blocks = ["0.0.0.0/0"]',
      after: "cidr_blocks = [var.vpn_cidr]",
      why: "Limit SSH access to your VPN range.",
      impact: "1 security group, 6 instances",
      points: 8,
    },
    {
      id: "vulnerable-dependency",
      severity: "medium",
      title: "Vulnerable dependency",
      location: "api/package.json",
      file: "api/package.json",
      before: '"parser-lib": "2.1.0"',
      after: '"parser-lib": "2.1.4"',
      why: "The patched release closes a request-smuggling flaw.",
      impact: "1 service",
      points: 4,
    },
  ] satisfies Finding[],
};
