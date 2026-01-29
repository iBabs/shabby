import About from "@/components/landing/About";
import CTASection from "@/components/landing/CTASection";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import TrustStrip from "@/components/landing/TrustStrip";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustStrip />
      <About />
      <Services />
      <CTASection/>
    </div>
  );
}
