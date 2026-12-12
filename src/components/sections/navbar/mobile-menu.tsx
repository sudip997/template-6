"use client";

import { IconChevronDown } from "@tabler/icons-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { navActions, navLinks, productMenu } from "@/data/navbar";
import { cn } from "@/lib/utils";

const rowClass =
  "flex min-h-12 w-full items-center justify-between rounded-md text-left text-[15px] outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring";

/** The menu panel shown below `lg`. The toggle button lives in the navbar. */
export function MobileMenu({
  id,
  open,
  onNavigate,
}: {
  id: string;
  open: boolean;
  onNavigate: () => void;
}) {
  const [productOpen, setProductOpen] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-border bg-background shadow-2xl shadow-black/20 lg:hidden"
        >
          <Container className="pt-1 pb-5">
            <nav aria-label="Mobile">
              <button
                type="button"
                className={rowClass}
                aria-expanded={productOpen}
                aria-controls={`${id}-product`}
                onClick={() => setProductOpen((v) => !v)}
              >
                {productMenu.label}
                <IconChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 transition-transform duration-200",
                    productOpen && "rotate-180",
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {productOpen && (
                  <motion.ul
                    id={`${id}-product`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="mb-2 overflow-hidden rounded-lg border border-border bg-card"
                  >
                    <li className="p-1">
                      <ul>
                        {productMenu.items.map(({ title, href, icon: Icon }) => (
                          <li key={title}>
                            <Link
                              href={href}
                              onClick={onNavigate}
                              className="flex min-h-12 items-center gap-3 rounded-md px-2 py-1.5 outline-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                            >
                              <span
                                aria-hidden="true"
                                className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-highlight"
                              >
                                <Icon className="size-4" stroke={1.8} />
                              </span>
                              <span className="text-[13px] font-bold">{title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  </motion.ul>
                )}
              </AnimatePresence>

              {navLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={onNavigate}
                  className={cn(rowClass, "border-t border-border")}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                href={navActions.signIn.href}
                onClick={onNavigate}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 text-sm",
                )}
              >
                {navActions.signIn.label}
              </Link>
              <Link
                href={navActions.cta.href}
                onClick={onNavigate}
                className={cn(buttonVariants({ size: "lg" }), "h-12 text-sm font-bold")}
              >
                {navActions.cta.label}
              </Link>
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
