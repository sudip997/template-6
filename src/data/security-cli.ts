/** Sample terminal sessions for the Security CLI card. Edit freely. */

export type CliTone = "dim" | "good" | "bad" | "critical" | "high" | "medium";

/** One line of output, as a list of [text, tone] pieces. */
export type CliLine = readonly (readonly [text: string, tone?: CliTone])[];

export type CliCommand = {
  id: "scan" | "fix" | "ci";
  /** What the person types after the prompt. */
  command: string;
  output: readonly CliLine[];
};

const blank: CliLine = [[""]];

export const cliData = {
  title: "zsh · ~/acme-api",
  install: "npm i -g @lockbyte/cli",
  commands: [
    {
      id: "scan",
      command: "lockbyte scan ./api",
      output: [
        [["✓ ", "good"], ["412 assets discovered"]],
        [["✓ ", "good"], ["6,240 checks run "], ["41s", "dim"]],
        blank,
        [["CRIT ", "critical"], ["hardcoded AWS key"]],
        [["     src/config/aws.ts:14", "dim"]],
        [["HIGH ", "high"], ["lodash 4.17.15"]],
        [["     CVE-2021-23337", "dim"]],
        [["MED  ", "medium"], ["CORS origin set to *"]],
        blank,
        [["3 findings · 1 critical", "dim"]],
      ],
    },
    {
      id: "fix",
      command: "lockbyte fix --pr",
      output: [
        [["✓ ", "good"], ["moved AWS key to env"]],
        [["✓ ", "good"], ["upgraded lodash to 4.17.21"]],
        [["! ", "high"], ["CORS needs your review"]],
        blank,
        [["✓ ", "good"], ["opened PR #482 "], ["2 fixes", "dim"]],
        [["  github.com/acme/api/pull/482", "dim"]],
      ],
    },
    {
      id: "ci",
      command: "lockbyte ci --fail-on critical",
      output: [
        [["✓ ", "good"], ["checked 18 changed files"]],
        [["✗ ", "bad"], ["1 critical finding"]],
        [["  hardcoded AWS key", "dim"]],
        [["  src/config/aws.ts:14", "dim"]],
        blank,
        [["build blocked ", "bad"], ["exit code 1", "dim"]],
      ],
    },
  ] satisfies CliCommand[],
} as const;
