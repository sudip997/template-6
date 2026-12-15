"use client";

import { motion } from "motion/react";

type RevealProps = React.ComponentProps<typeof motion.div> & {
  /** Delay in seconds before the entrance starts. */
  delay?: number;
  /** Wait until the element scrolls into view instead of animating on load. */
  inView?: boolean;
};

/** Fades and lifts its children in. Respects reduced motion via MotionProvider. */
export function Reveal({ delay = 0, inView = false, ...props }: RevealProps) {
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      {...(inView
        ? { whileInView: visible, viewport: { once: true, amount: 0.15 } }
        : { animate: visible })}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
