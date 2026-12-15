"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { consoleData } from "@/data/hero-console";

const { stages, findings, baseScore, compliance } = consoleData;
const STEP_MS = 450;
/** Findings start appearing once the earlier stages are done. */
const FIRST_FINDING_STEP = stages.length - findings.length + 1;

export type StageStatus = "done" | "running" | "queued";

/**
 * State for the demo: a timed scan, a selected finding, and applied fixes.
 * The scan only starts once `active` is true (the console is on screen) and
 * jumps straight to the finished state for reduced-motion visitors.
 */
export function useConsoleDemo(active: boolean) {
  const reduceMotion = useReducedMotion();
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(0);
  const [fixed, setFixed] = useState<string[]>([]);

  useEffect(() => {
    if (!active) return;
    if (reduceMotion) {
      const t = setTimeout(() => setStep(stages.length), 0);
      return () => clearTimeout(t);
    }
    const timers = stages.map((_, i) =>
      setTimeout(() => setStep(i + 1), (i + 1) * STEP_MS),
    );
    return () => timers.forEach(clearTimeout);
  }, [active, run, reduceMotion]);

  const visibleCount = Math.max(
    0,
    Math.min(findings.length, step - FIRST_FINDING_STEP + 1),
  );
  const visible = findings.slice(0, visibleCount);
  const scanDone = step >= stages.length;
  const gained = findings
    .filter((f) => fixed.includes(f.id))
    .reduce((sum, f) => sum + f.points, 0);
  const openCount = visibleCount - fixed.length;

  let announcement = "";
  if (fixed.length > 0) {
    announcement =
      openCount === 0
        ? "Fix applied. All findings resolved."
        : `Fix applied. ${openCount} ${openCount === 1 ? "finding" : "findings"} remaining.`;
  } else if (scanDone) {
    announcement = `Scan complete. ${findings.length} exploitable findings.`;
  }

  return {
    step,
    stageStatus: (i: number): StageStatus =>
      step > i ? "done" : step === i ? "running" : "queued",
    visible,
    selected: visible[selected] ?? null,
    selectedIndex: selected,
    select: setSelected,
    isFixed: (id: string) => fixed.includes(id),
    apply: (id: string) =>
      setFixed((current) =>
        current.includes(id) ? current : [...current, id],
      ),
    replay: () => {
      setStep(0);
      setSelected(0);
      setFixed([]);
      setRun((r) => r + 1);
    },
    scanDone,
    allResolved: visibleCount > 0 && openCount === 0,
    hasFindings: visibleCount > 0,
    score: baseScore + gained,
    openCount,
    assetsKnown: step >= 2,
    compliancePassed: compliance.passed + Math.min(fixed.length, 3),
    announcement,
  };
}
