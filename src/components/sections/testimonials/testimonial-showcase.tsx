"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { autoplayMs, type Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/utils";

/**
 * Editorial testimonial viewer: a rail of customers and one large quote.
 *
 * Behaves like a set of tabs. It advances on its own while it is on screen and
 * pauses on hover and keyboard focus. With reduced motion it never advances by
 * itself. All quotes sit in one grid cell, so the stage is always as tall as
 * the longest quote and nothing jumps when the quote changes.
 */
export function TestimonialShowcase({
  items,
  marks,
}: {
  items: Testimonial[];
  /** One logo per item, rendered on the server so the fonts stay out of this bundle. */
  marks: React.ReactNode[];
}) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);
  const progress = useMotionValue(0);
  const visible = useInView(rootRef, { amount: 0.4 });
  const held = hovered || focused;

  // One timer per customer. It fills the progress bar, then moves on.
  useEffect(() => {
    progress.set(0);
    if (reduceMotion) return;
    const controls = animate(progress, 1, {
      duration: autoplayMs / 1000,
      ease: "linear",
      onComplete: () => setActive((i) => (i + 1) % items.length),
    });
    controlsRef.current = controls;
    return () => controls.stop();
  }, [active, reduceMotion, progress, items.length]);

  // Hold the timer while the visitor is reading or the section is off screen.
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (held || !visible) controls.pause();
    else controls.play();
  }, [held, visible, active, reduceMotion]);

  // When the rail scrolls sideways (mobile), keep the active customer in view.
  useEffect(() => {
    const rail = railRef.current;
    const tab = tabRefs.current[active];
    if (!rail || !tab || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({
      left: tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active, reduceMotion]);

  function select(index: number, moveFocus = false) {
    setActive(index);
    if (moveFocus) tabRefs.current[index]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = items.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = active === last ? 0 : active + 1;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = active === 0 ? last : active - 1;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = last;
    }
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  }

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      className="grid gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-[15rem_minmax(0,1fr)]"
    >
      <div
        ref={railRef}
        role="tablist"
        aria-label="Customer stories"
        onKeyDown={onKeyDown}
        className="relative flex gap-px overflow-x-auto bg-border [scrollbar-width:none] lg:flex-col lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`testimonial-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`testimonial-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "relative flex min-w-36 shrink-0 cursor-pointer flex-col items-start justify-center gap-1.5 px-4 py-4 text-left transition-colors outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring lg:min-w-0 lg:flex-1 lg:px-5 lg:py-5",
                "before:absolute before:inset-x-0 before:top-0 before:h-0.5 lg:before:inset-y-0 lg:before:right-auto lg:before:h-auto lg:before:w-0.5",
                selected
                  ? "bg-card text-foreground before:bg-primary"
                  : "bg-background text-muted-foreground hover:text-foreground",
              )}
            >
              {marks[i]}
              <span className="hidden text-[11px] lg:block">{item.name}</span>
              {selected && !reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  style={{ scaleX: progress }}
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-highlight"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid bg-background p-6 sm:p-8 lg:p-10">
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <motion.div
              key={item.id}
              id={`testimonial-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`testimonial-tab-${item.id}`}
              aria-hidden={!selected}
              inert={!selected}
              tabIndex={selected ? 0 : -1}
              initial={false}
              animate={{ opacity: selected ? 1 : 0, y: selected ? 0 : 8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "col-start-1 row-start-1 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                !selected && "pointer-events-none",
              )}
            >
              <figure className="flex h-full flex-col justify-between gap-8 lg:gap-10">
                <div className="flex flex-col gap-3">
                  <span
                    aria-hidden="true"
                    className="h-6 text-5xl leading-[0.8] font-bold text-highlight select-none"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="text-lg leading-relaxed tracking-tight sm:text-xl lg:text-2xl lg:leading-[1.5]">
                    <p>{item.quote}</p>
                  </blockquote>
                </div>

                <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-[11px] font-medium"
                    >
                      {item.initials}
                    </span>
                    <span className="flex flex-col leading-snug">
                      <span className="text-sm font-bold">{item.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {item.role}, {item.company}
                      </span>
                    </span>
                  </div>
                  <div className="rounded-lg border border-border bg-card px-4 py-2.5">
                    <p className="text-xl leading-tight font-bold text-highlight">
                      {item.result.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {item.result.label}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
