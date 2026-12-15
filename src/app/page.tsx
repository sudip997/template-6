import { Features } from "@/components/sections/features/features";
import { Hero } from "@/components/sections/hero/hero";
import { Navbar } from "@/components/sections/navbar/navbar";

export default function Home() {
  // Sections are added here one at a time.
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Features />
      </main>
    </>
  );
}
