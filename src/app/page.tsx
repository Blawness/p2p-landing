import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Calculator } from "@/components/sections/Calculator";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { FAQ } from "@/components/sections/FAQ";
import { LiveChat } from "@/components/shared/LiveChat";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Calculator />
      <Testimonials />
      <Stats />
      <FAQ />
      <LiveChat />
    </>
  );
}
