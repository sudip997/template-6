import { IconShieldCheck } from "@tabler/icons-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Placeholder logo: swap the mark and name for your own brand. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground"
      >
        <IconShieldCheck className="size-4" stroke={2.4} />
      </span>
      <span className="text-[17px] font-extrabold tracking-tight">
        {siteConfig.name}
      </span>
    </Link>
  );
}
