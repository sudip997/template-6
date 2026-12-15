"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { navActions } from "@/data/navbar";
import { cn } from "@/lib/utils";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Transparent at the top of the page, blurred once the visitor scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the window grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* The negative margin lets the hero's dot grid continue behind the bar. */}
      <header
        className={cn(
          "sticky top-0 z-50 -mb-16 border-b transition-[background-color,border-color] duration-200",
          open
            ? "border-border bg-background"
            : scrolled
              ? "border-border bg-background/80 backdrop-blur-2xl"
              : "border-transparent",
        )}
      >
        <Container className="grid h-16 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <Logo className="justify-self-start" />

          <DesktopNav />

          <div className="flex items-center gap-1 justify-self-end lg:gap-2">
            <ThemeToggle />
            <Link
              href={navActions.signIn.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "hidden h-11 px-3 text-sm text-muted-foreground hover:text-foreground lg:inline-flex",
              )}
            >
              {navActions.signIn.label}
            </Link>
            <Link
              href={navActions.cta.href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "hidden h-10 px-4 text-[13px] font-bold lg:inline-flex",
              )}
            >
              {navActions.cta.label}
            </Link>
            <Button
              ref={toggleRef}
              variant="outline"
              size="icon-lg"
              className="size-11 lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconX /> : <IconMenu2 />}
            </Button>
          </div>
        </Container>

        <MobileMenu id={menuId} open={open} onNavigate={() => setOpen(false)} />
      </header>
    </>
  );
}
