import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/data/hero";
import { cn } from "@/lib/utils";
import { CopyCommand } from "./copy-command";
import { SecurityConsole } from "./console/security-console";
import { HeroBackground } from "./hero-background";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-border"
    >
      <HeroBackground />

      <Container className="flex flex-col items-center gap-7 pt-24 text-center sm:pt-28 lg:pt-32">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground sm:text-sm">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-success motion-safe:animate-pulse"
            />
            {hero.badge}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1
            id="hero-heading"
            className="text-4xl leading-[1.2] font-extrabold tracking-tight sm:text-5xl lg:text-7xl"
          >
            {hero.headline.before}
            <br className="hidden sm:block" />{" "}
            <span className="mt-1 inline-block rounded-md bg-primary px-3 whitespace-nowrap text-primary-foreground sm:px-4">
              {hero.headline.highlight}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.description}
          </p>
        </Reveal>

        <Reveal delay={0.24} className="w-full sm:w-auto">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={hero.primaryCta.href}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group/cta h-12 px-6 text-sm font-bold",
              )}
            >
              {hero.primaryCta.label}
              <IconArrowRight className="transition-transform group-hover/cta:translate-x-0.5" />
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-6 text-sm",
              )}
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </Reveal>

        <Reveal
          delay={0.32}
          className="flex max-w-full flex-col items-center gap-3"
        >
          <CopyCommand command={hero.command} />
          <p className="text-xs text-muted-foreground">{hero.note}</p>
        </Reveal>
      </Container>

      <Container className="pt-14 pb-20 lg:pb-28">
        <Reveal delay={0.4} className="mx-auto max-w-6xl">
          <SecurityConsole />
        </Reveal>
      </Container>
    </section>
  );
}
