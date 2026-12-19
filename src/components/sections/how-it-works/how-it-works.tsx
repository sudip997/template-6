import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { howItWorksSection, steps, type StepId } from "@/data/how-it-works";
import { ConnectPreview } from "./connect-preview";
import { FixPreview } from "./fix-preview";
import { ScanPreview } from "./scan-preview";
import { StepCard } from "./step-card";

const previews: Record<StepId, React.ReactNode> = {
  connect: <ConnectPreview />,
  scan: <ScanPreview />,
  fix: <FixPreview />,
};

/**
 * Three steps in one bordered container. The 1px gap over a border-colored
 * background draws the dividers, so they stay single at any column count.
 */
export function HowItWorks() {
  const { eyebrow, headline, description } = howItWorksSection;

  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading">
      <Container className="flex flex-col gap-12 py-20 sm:gap-14 sm:py-24 lg:py-28">
        <Reveal
          inView
          className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
        >
          <span className="text-xs font-medium text-highlight">{eyebrow}</span>
          <h2
            id="how-it-works-heading"
            className="text-3xl leading-[1.2] font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            {headline.before}{" "}
            <span className="text-highlight">{headline.highlight}</span>
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[14.5px]">
            {description}
          </p>
        </Reveal>

        <Reveal inView delay={0.08}>
          <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.id} className="flex bg-background">
                <StepCard step={step} isLast={i === steps.length - 1}>
                  {previews[step.id]}
                </StepCard>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
