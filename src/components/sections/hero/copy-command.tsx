"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the command stays selectable.
    }
  }

  return (
    <div className="flex max-w-full items-center rounded-md border border-border bg-card pl-4 text-sm text-muted-foreground">
      <code className="min-w-0 truncate">
        <span aria-hidden="true" className="mr-2 text-highlight select-none">
          $
        </span>
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon-lg"
        className="ml-1 size-11 shrink-0 text-muted-foreground hover:text-foreground"
        onClick={copy}
        aria-label={copied ? "Command copied" : "Copy install command"}
      >
        {copied ? (
          <IconCheck className="text-success" />
        ) : (
          <IconCopy />
        )}
      </Button>
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
