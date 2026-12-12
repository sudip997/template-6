"use client";

import { IconChevronDown } from "@tabler/icons-react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { motion } from "motion/react";
import NextLink from "next/link";
import { useState } from "react";
import { navLinks, productMenu } from "@/data/navbar";
import { cn } from "@/lib/utils";

const triggerClass =
  "relative inline-flex h-11 items-center gap-1.5 rounded-md bg-transparent px-3 text-sm text-muted-foreground transition-colors outline-none select-none hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring data-popup-open:text-foreground";

/** The yellow bar that slides between links. Shared via layoutId. */
function ActiveBar() {
  return (
    <motion.span
      layoutId="navbar-active-bar"
      aria-hidden="true"
      className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-primary"
      transition={{ type: "spring", stiffness: 500, damping: 40 }}
    />
  );
}

export function DesktopNav() {
  const [value, setValue] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? value;

  const track = (id: string) => ({
    onPointerEnter: () => setHovered(id),
    onFocus: () => setHovered(id),
  });

  return (
    <NavigationMenu.Root
      value={value}
      onValueChange={setValue}
      aria-label="Main"
      className="hidden lg:block"
    >
      <NavigationMenu.List
        className="flex items-center gap-1"
        onPointerLeave={() => setHovered(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHovered(null);
        }}
      >
        <NavigationMenu.Item value="product" {...track("product")}>
          <NavigationMenu.Trigger className={triggerClass}>
            {productMenu.label}
            <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180">
              <IconChevronDown className="size-3.5" stroke={2.4} />
            </NavigationMenu.Icon>
            {active === "product" && <ActiveBar />}
          </NavigationMenu.Trigger>

          <NavigationMenu.Content className="w-[min(40rem,calc(100vw-2rem))] p-2">
            <ul className="grid grid-cols-2 gap-0.5">
              {productMenu.items.map(({ title, description, href, icon: Icon }) => (
                <li key={title}>
                  <NavigationMenu.Link
                    render={<NextLink href={href} />}
                    className="flex items-start gap-3 rounded-lg p-3 outline-none hover:bg-muted focus-visible:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-highlight">
                      <Icon className="size-[18px]" stroke={1.8} />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold">{title}</span>
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        {description}
                      </span>
                    </span>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
            <div className="mt-1.5 flex items-center justify-between gap-4 border-t border-border px-3.5 pt-3 pb-1.5 text-xs text-muted-foreground">
              <span>{productMenu.footer.text}</span>
              <NavigationMenu.Link
                render={<NextLink href={productMenu.footer.cta.href} />}
                className="rounded-sm font-bold whitespace-nowrap text-foreground outline-none hover:underline hover:decoration-primary hover:decoration-2 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {productMenu.footer.cta.label} →
              </NavigationMenu.Link>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        {navLinks.map(({ label, href }) => (
          <NavigationMenu.Item key={label} {...track(label)}>
            <NavigationMenu.Link
              render={<NextLink href={href} />}
              className={cn(triggerClass)}
            >
              {label}
              {active === label && <ActiveBar />}
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={10}
          collisionPadding={16}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-300 ease-out before:absolute before:inset-x-0 before:-top-2.5 before:h-2.5 before:content-[''] data-instant:transition-none"
        >
          <NavigationMenu.Popup className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl border border-border bg-card text-card-foreground shadow-2xl shadow-black/20 outline-none transition-[opacity,transform,width,height,scale] duration-200 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <NavigationMenu.Viewport className="relative h-full w-full overflow-hidden rounded-xl" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
