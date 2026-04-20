import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyMC from "@/components/WhyMC";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Kontakt from "@/components/Kontakt";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <WhyMC />
        <Kontakt />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
