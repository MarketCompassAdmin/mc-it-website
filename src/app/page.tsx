import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyMC from "@/components/WhyMC";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Kontakt from "@/components/Kontakt";
import BookingIframe from "@/components/BookingIframe";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <WhyMC />
        <section id="booking" className="py-20 lg:py-28 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Jetzt Termin ausmachen</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                W&auml;hlen Sie einen freien Termin und buchen Sie direkt online.
              </p>
            </div>
            <BookingIframe active={true} />
            <div className="mt-6 text-center">
              <a
                href="https://booking.market-compass.de/market-compass"
                target="_blank"
                rel="noopener noreferrer"
                className="mc-admin-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
              >
                Termin in neuem Fenster &ouml;ffnen
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <Kontakt />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
