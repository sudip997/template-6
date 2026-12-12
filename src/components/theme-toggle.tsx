"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Light/dark switch. The icon is chosen with CSS (the `dark` class on <html>),
 * so server and client markup match and there is no hydration flash.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon-lg"
      className={cn("relative size-11", className)}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <IconSun className="absolute size-[18px] scale-0 -rotate-90 transition-transform duration-200 dark:scale-100 dark:rotate-0" />
      <IconMoon className="absolute size-[18px] scale-100 rotate-0 transition-transform duration-200 dark:scale-0 dark:rotate-90" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
