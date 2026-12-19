"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect } from "react";

/** Counts to the new price when billing changes. Jumps straight there under reduced motion. */
export function AnimatedPrice({ value }: { value: number }) {
  const reduceMotion = useReducedMotion();
  const current = useMotionValue(value);
  const text = useTransform(current, (v) => Math.round(v).toString());

  useEffect(() => {
    if (reduceMotion) {
      current.set(value);
      return;
    }
    const controls = animate(current, value, {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [value, reduceMotion, current]);

  return (
    <motion.span aria-hidden="true" className="tabular-nums">
      {text}
    </motion.span>
  );
}
