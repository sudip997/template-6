"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef } from "react";

const GRID_SIZE = 26;

/** A dot of `size` px that fades out over `fade` more px. */
const dots = (
  color: string,
  size: number,
  fade: number,
  halo = "transparent",
) =>
  `radial-gradient(circle, ${color} ${size}px, ${halo} ${size + fade * 0.4}px, transparent ${size + fade}px)`;

const layerBase = {
  backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
} as const;

/**
 * Faint dot grid, plus two layers of slightly brighter dots that are only
 * revealed in a soft circle around the cursor. The cursor position is tracked
 * with motion values, so moving the mouse never re-renders React.
 * Hover effects are skipped for touch input and reduced-motion visitors.
 */
export function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const presence = useSpring(useMotionValue(0), {
    stiffness: 240,
    damping: 32,
  });

  const nearMask = useMotionTemplate`radial-gradient(circle 160px at ${x}px ${y}px, #000 0%, transparent 100%)`;
  const coreMask = useMotionTemplate`radial-gradient(circle 90px at ${x}px ${y}px, #000 0%, transparent 100%)`;

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section || reduceMotion) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
      presence.set(1);
    };
    const onLeave = () => presence.set(0);

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion, x, y, presence]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      {/* Resting grid: clear at the edges, quieter behind the headline. */}
      <div
        className="absolute inset-0"
        style={{
          ...layerBase,
          backgroundImage: dots("var(--dot-grid)", 1.2, 0.6),
          maskImage:
            "radial-gradient(ellipse 75% 60% at 50% 30%, transparent 35%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 60% at 50% 30%, transparent 35%, #000 100%)",
        }}
      />

      {!reduceMotion && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              ...layerBase,
              opacity: presence,
              backgroundImage: dots("var(--dot-near)", 1.6, 1),
              maskImage: nearMask,
              WebkitMaskImage: nearMask,
            }}
          />
          <motion.div
            className="absolute inset-0"
            style={{
              ...layerBase,
              opacity: presence,
              backgroundImage: dots(
                "var(--dot-core)",
                2,
                2.6,
                "var(--dot-halo)",
              ),
              maskImage: coreMask,
              WebkitMaskImage: coreMask,
            }}
          />
        </>
      )}

      {/* Blends the grid into whatever section follows. */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
