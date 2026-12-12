"use client";

import { motion } from "motion/react";

type RevealProps = React.ComponentProps<typeof motion.div> & {
  /** Delay in seconds before the entrance starts. */
  delay?: number;
};

/** Fades and lifts its children in on load. Respects reduced motion via MotionProvider. */
export function Reveal({ delay = 0, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
