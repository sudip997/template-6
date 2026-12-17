"use client";

import { useEffect, useState } from "react";
import type { CliCommand, CliLine, CliTone } from "@/data/security-cli";

const toneStyles: Record<CliTone, string> = {
  dim: "text-muted-foreground",
  good: "text-success",
  bad: "text-destructive",
  critical: "text-destructive",
  high: "text-warning",
  medium: "text-highlight",
};

function Line({ line }: { line: CliLine }) {
  return (
    <div className="min-h-6 break-words whitespace-pre-wrap">
      {line.map(([text, tone], i) => (
        <span key={i} className={tone ? toneStyles[tone] : undefined}>
          {text}
        </span>
      ))}
    </div>
  );
}

function Prompt({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-6 break-words whitespace-pre-wrap">
      <span className="text-highlight">$ </span>
      {children}
    </div>
  );
}

/** Plain text of a command's whole session, for screen readers. */
export function sessionText(command: CliCommand) {
  return [
    `$ ${command.command}`,
    ...command.output.map((line) => line.map(([text]) => text).join("")),
  ].join("\n");
}

/**
 * Types the command, then prints its output line by line. Mount it with a new
 * key to replay. With reduced motion, or before it scrolls into view, it
 * shows the finished session instead.
 */
export function Terminal({
  command,
  started,
}: {
  command: CliCommand;
  started: boolean;
}) {
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);
  const total = command.output.length;

  useEffect(() => {
    if (!started) return;

    let timer: ReturnType<typeof setTimeout>;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      timer = setTimeout(() => {
        setTyped(command.command.length);
        setShown(total);
      }, 0);
      return () => clearTimeout(timer);
    }

    let chars = 0;
    let lines = 0;
    const printNext = () => {
      lines += 1;
      setShown(lines);
      if (lines < total) timer = setTimeout(printNext, 130);
    };
    const typeNext = () => {
      chars += 1;
      setTyped(chars);
      timer =
        chars < command.command.length
          ? setTimeout(typeNext, 30)
          : setTimeout(printNext, 380);
    };
    timer = setTimeout(typeNext, 250);

    return () => clearTimeout(timer);
  }, [started, command, total]);

  const typing = typed < command.command.length;
  const done = shown >= total;

  return (
    <>
      <div aria-hidden="true">
        <Prompt>
          {command.command.slice(0, typed)}
          {typing && <Cursor />}
        </Prompt>
        {command.output.slice(0, shown).map((line, i) => (
          <Line key={i} line={line} />
        ))}
        {done && (
          <Prompt>
            <Cursor />
          </Prompt>
        )}
      </div>
      <pre className="sr-only">{sessionText(command)}</pre>
    </>
  );
}

function Cursor() {
  return (
    <span className="inline-block h-3.5 w-1.75 translate-y-0.5 bg-primary motion-safe:animate-pulse" />
  );
}
