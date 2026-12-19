import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { pricingSection } from "@/data/pricing";
import { PricingPlans } from "./pricing-plans";
import { TrustRow } from "./trust-row";

export function Pricing() {
  const { eyebrow, headline, description } = pricingSection;

  return (
    <section id="pricing" aria-labelledby="pricing-heading">
      <Container className="flex flex-col gap-10 py-20 sm:gap-12 sm:py-24 lg:py-28">
        <Reveal
          inView
          className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
        >
          <span className="text-xs font-medium text-highlight">{eyebrow}</span>
          <h2
            id="pricing-heading"
            className="text-3xl leading-[1.2] font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            {headline.before}{" "}
            <span className="text-highlight">{headline.highlight}</span>
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[14.5px]">
            {description}
          </p>
        </Reveal>

        <PricingPlans />

        <Reveal inView>
          <TrustRow />
        </Reveal>
      </Container>
    </section>
  );
}
