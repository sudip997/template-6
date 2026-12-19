import { Features } from "@/components/sections/features/features";
import { Hero } from "@/components/sections/hero/hero";
import { HowItWorks } from "@/components/sections/how-it-works/how-it-works";
import { LogoCloud } from "@/components/sections/logo-cloud/logo-cloud";
import { Navbar } from "@/components/sections/navbar/navbar";
import { Pricing } from "@/components/sections/pricing/pricing";
import { Testimonials } from "@/components/sections/testimonials/testimonials";

export default function Home() {
  // Sections are added here one at a time.
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <LogoCloud />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
      </main>
    </>
  );
}
