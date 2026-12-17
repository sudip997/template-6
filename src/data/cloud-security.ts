/** Sample data for the Cloud security card's resource map. Edit freely. */

export type CloudSeverity = "critical" | "high" | "medium";

export type CloudIssue = {
  id: string;
  /** Which square in the account's grid is flagged. Counts from 0. */
  square: number;
  severity: CloudSeverity;
  title: string;
  resource: string;
};

export type CloudAccount = {
  id: string;
  /** Short label above the account's squares. */
  label: string;
  /** Full provider name, shown in the issue details. */
  provider: string;
  name: string;
  resources: number;
  /** How many squares fit across the account's grid. */
  columns: number;
  issues: CloudIssue[];
};

export const cloudData = {
  title: "cloud.resources",
  /** Each square stands for this many resources. */
  resourcesPerSquare: 5,
  /** Shown in the issue details until a visitor picks a square. */
  initialIssue: "public-bucket",
  accounts: [
    {
      id: "aws",
      label: "AWS",
      provider: "AWS",
      name: "prod-payments",
      resources: 415,
      columns: 8,
      issues: [
        {
          id: "public-bucket",
          square: 29,
          severity: "critical",
          title: "Public bucket ACL",
          resource: "s3://billing-exports",
        },
        {
          id: "stale-key",
          square: 8,
          severity: "high",
          title: "Access key not rotated, 142 days",
          resource: "iam:user/deploy-bot",
        },
        {
          id: "public-snapshot",
          square: 61,
          severity: "high",
          title: "Database snapshot shared publicly",
          resource: "rds:payments-prod",
        },
      ],
    },
    {
      id: "gcp",
      label: "GCP",
      provider: "Google Cloud",
      name: "analytics-eu",
      resources: 185,
      columns: 4,
      issues: [
        {
          id: "exposed-sa-key",
          square: 14,
          severity: "high",
          title: "Service account key exposed",
          resource: "sa-analytics@eu",
        },
        {
          id: "audit-logging",
          square: 2,
          severity: "medium",
          title: "Audit logging disabled",
          resource: "project/analytics-eu",
        },
        {
          id: "unencrypted-disk",
          square: 9,
          severity: "medium",
          title: "Unencrypted disk",
          resource: "disk/etl-worker-2",
        },
        {
          id: "open-firewall",
          square: 19,
          severity: "medium",
          title: "Firewall allows 0.0.0.0/0 on 8080",
          resource: "fw-etl-ingest",
        },
        {
          id: "bucket-versioning",
          square: 24,
          severity: "medium",
          title: "Bucket versioning off",
          resource: "gs://ml-features",
        },
        {
          id: "stale-service-account",
          square: 31,
          severity: "medium",
          title: "Stale service account",
          resource: "sa-legacy-batch",
        },
        {
          id: "public-ip-vm",
          square: 35,
          severity: "medium",
          title: "Public IP on internal VM",
          resource: "vm/etl-worker-5",
        },
      ],
    },
    {
      id: "azure",
      label: "Azure",
      provider: "Azure",
      name: "staging-core",
      resources: 95,
      columns: 3,
      issues: [
        {
          id: "ssh-open",
          square: 5,
          severity: "high",
          title: "SSH open to the internet",
          resource: "nsg/staging-core-web",
        },
        {
          id: "storage-http",
          square: 13,
          severity: "high",
          title: "Storage account allows HTTP",
          resource: "st-stagingcore",
        },
        {
          id: "disk-encryption",
          square: 0,
          severity: "medium",
          title: "Disk not encrypted",
          resource: "disk/core-api-1",
        },
        {
          id: "diagnostics",
          square: 2,
          severity: "medium",
          title: "Diagnostics disabled",
          resource: "app/core-api",
        },
        {
          id: "soft-delete",
          square: 4,
          severity: "medium",
          title: "Key vault soft delete off",
          resource: "kv-staging-core",
        },
        {
          id: "old-tls",
          square: 7,
          severity: "medium",
          title: "Outdated TLS version",
          resource: "app/core-web",
        },
        {
          id: "admin-mfa",
          square: 9,
          severity: "medium",
          title: "No MFA on admin role",
          resource: "role/staging-admin",
        },
        {
          id: "unused-ip",
          square: 11,
          severity: "medium",
          title: "Unused public IP",
          resource: "pip/core-old",
        },
        {
          id: "owner-tag",
          square: 15,
          severity: "medium",
          title: "Tags missing: owner",
          resource: "rg/staging-core",
        },
        {
          id: "backup-retention",
          square: 16,
          severity: "medium",
          title: "Backup retention 7 days",
          resource: "sql/core-db",
        },
        {
          id: "defender-off",
          square: 17,
          severity: "medium",
          title: "Defender plan off",
          resource: "sub/staging-core",
        },
        {
          id: "registry-admin",
          square: 18,
          severity: "medium",
          title: "Registry admin user on",
          resource: "acr/stagingcore",
        },
      ],
    },
  ] satisfies CloudAccount[],
};

const severityOrder: Record<CloudSeverity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
};

/** Every issue with the account it belongs to, worst first. Drives the Next button. */
export const cloudIssues = cloudData.accounts
  .flatMap((account) => account.issues.map((issue) => ({ ...issue, account })))
  .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

export const totalResources = cloudData.accounts.reduce(
  (sum, account) => sum + account.resources,
  0,
);
