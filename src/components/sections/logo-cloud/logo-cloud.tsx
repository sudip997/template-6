import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { logoCloud } from "@/data/logo-cloud";
import { logoMarks } from "./logos";

/**
 * Social proof strip: one bordered container with hairline dividers.
 * The 1px gap over a border-colored background draws the dividers, so they
 * never double up at 6, 3 or 2 columns.
 */
export function LogoCloud() {
  const { eyebrow, headline, description, logos } = logoCloud;

  return (
    <section aria-labelledby="logo-cloud-heading">
      <Container className="flex flex-col items-center gap-8 pb-4 text-center sm:gap-10">
        <Reveal inView className="flex flex-col items-center gap-3">
          <span className="text-xs font-medium text-highlight">{eyebrow}</span>
          <h2
            id="logo-cloud-heading"
            className="text-xl leading-[1.3] font-extrabold tracking-tight sm:text-2xl"
          >
            {headline.before}{" "}
            <span className="text-highlight">{headline.highlight}</span>{" "}
            {headline.after}
          </h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </Reveal>

        <ul className="grid w-full grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo, i) => (
            <li key={logo.id} className="flex bg-card">
              <Reveal
                inView
                delay={i * 0.06}
                className="group/logo flex min-h-20 flex-1 items-center justify-center px-3 py-6 text-muted-foreground transition-colors duration-200 hover:text-foreground sm:min-h-24"
              >
                <span role="img" aria-label={logo.name} className="inline-flex">
                  {logoMarks[logo.id]}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
