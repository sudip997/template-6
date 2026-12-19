import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { logoMarks } from "@/components/sections/logo-cloud/logos";
import { testimonials, testimonialsSection } from "@/data/testimonials";
import { StatsStrip } from "./stats-strip";
import { TestimonialShowcase } from "./testimonial-showcase";

export function Testimonials() {
  const { eyebrow, headline } = testimonialsSection;

  // Logos come from the logo cloud and are rendered here, on the server.
  const marks = testimonials.map((t) => (
    <span key={t.id} role="img" aria-label={t.company} className="inline-flex">
      {logoMarks[t.id]}
    </span>
  ));

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <Container className="flex flex-col gap-10 py-20 sm:gap-12 sm:py-24 lg:py-28">
        <Reveal
          inView
          className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center"
        >
          <span className="text-xs font-medium text-highlight">{eyebrow}</span>
          <h2
            id="testimonials-heading"
            className="text-3xl leading-[1.2] font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            {headline.before}{" "}
            <span className="text-highlight">{headline.highlight}</span>
          </h2>
        </Reveal>

        <Reveal inView delay={0.08}>
          <TestimonialShowcase items={testimonials} marks={marks} />
        </Reveal>

        <Reveal inView>
          <StatsStrip />
        </Reveal>
      </Container>
    </section>
  );
}
