"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import type { Stat } from "@/data/testimonials";

/**
 * A stat that counts up once when it scrolls into view. Screen readers get the
 * final value straight away; the counting digits are hidden from them.
 */
export function StatValue({ stat }: { stat: Stat }) {
  const { value, decimals, prefix = "", suffix } = stat;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const text = useTransform(motionValue, (v) => v.toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      motionValue.set(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, motionValue]);

  return (
    <span ref={ref} className="text-3xl leading-none font-bold tracking-tight sm:text-4xl">
      <span className="sr-only">
        {prefix}
        {value.toFixed(decimals)}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        <motion.span>{text}</motion.span>
        <span className="text-lg font-medium text-highlight sm:text-xl">
          {suffix}
        </span>
      </span>
    </span>
  );
}
