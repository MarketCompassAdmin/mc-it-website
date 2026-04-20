import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookingIframe from "@/components/BookingIframe";

export const metadata: Metadata = {
  title: "MC Booking | Online-Terminbuchung von Market Compass",
  description: "Professionelle Online-Terminbuchung für Ihr Business. Einfache Selbstregistrierung, sofort loslegen — powered by Market Compass.",
};

const pakete = [
  {
    name: "Free",
    priceMonthly: "Gratis",
    priceYearly: "Gratis",
    tagline: "Starte kostenlos durch!",
    description: "Ideal für Einzelunternehmer und kleine Teams, die erste Schritte in der Online-Terminbuchung gehen möchten.",
    highlight: false,
    features: [
      { text: "Affiliate-Programm: Bewerben und Belohnungen verdienen", included: true },
      { text: "Standorte: Mehrere Dienstleistungsstandorte verwalten", included: true },
      { text: "Terminanfragen empfangen: Buchungen problemlos annehmen", included: true },
      { text: "Terminmodul: Termine organisieren und nachverfolgen", included: true },
      { text: "Dienstleistungsmodul: Dienstleistungen erstellen und verwalten", included: true },
      { text: "Mitarbeitermodul: Teammitglieder zuweisen und verwalten", included: true },
      { text: "E-Mail-Benachrichtigungen", included: false },
      { text: "Anzahlungsfunktion", included: false },
    ],
    cta: "Kostenlos starten",
    ctaHref: "https://booking.market-compass.de/market-compass",
  },
  {
    name: "Basic",
    priceMonthly: "€18",
    priceYearly: "€200",
    tagline: "Mehr Möglichkeiten für dein Business!",
    description: "Steigere deine Effizienz und professionalisiere deine Online-Terminbuchung.",
    highlight: true,
    features: [
      { text: "Alle Funktionen des Free Plans", included: true },
      { text: "Eigenes Logo im Booking-Panel: Ihre Marke im Kundenbereich", included: true },
      { text: "Dashboard: Überblick über Buchungen und Leistungen in Echtzeit", included: true },
      { text: "Appearance-Modul: Erscheinungsbild Ihrer Plattform anpassen", included: true },
      { text: "E-Mail-Workflow-Integration: Automatisierte E-Mail-Benachrichtigungen", included: true },
      { text: "Kundenmodul: Effiziente Verwaltung von Kundeninformationen", included: true },
      { text: "Integrationen: Zoom, Google Calendar, Outlook Calendar", included: true },
      { text: "Geschäftszeiten & Feiertage: Flexible Öffnungszeiten", included: true },
      { text: "Anzahlungsfunktion", included: false },
    ],
    cta: "Basic buchen",
    ctaHref: "https://booking.market-compass.de/market-compass",
  },
  {
    name: "All-Inkl.",
    priceMonthly: "€35",
    priceYearly: "€375",
    tagline: "Das Komplettpaket für maximale Performance!",
    description: "Die ultimative Lösung für Ihr Businesswachstum — lässt keine Wünsche offen.",
    highlight: true,
    badge: "Beliebteste Wahl",
    features: [
      { text: "Alle Funktionen des Basic Plans", included: true },
      { text: "Anpassbares Buchungs-Widget & Formulare: Eigenes Logo, erweiterte Feldtypen", included: true },
      { text: "Kundenbereich: Portal zur Verwaltung von Terminen und Daten", included: true },
      { text: "Umfassende Integrationen: Zapier, Mailchimp und mehr", included: true },
      { text: "Zahlungsoptionen & Anzahlungen: Vielfältige Zahlungsmethoden", included: true },
      { text: "Professionelle Rechnungen", included: true },
      { text: "Umsatzsteigerungstools: Pakete, Gutscheine, Zusatzleistungen", included: true },
      { text: "Reporting & Analysen: Detaillierte Berichte und Steuerverwaltung", included: true },
      { text: "Wiederkehrende Termine & Mehrfachbuchungen", included: true },
    ],
    cta: "All-Inkl. buchen",
    ctaHref: "https://booking.market-compass.de/market-compass",
  },
];

export default function BookingPage() {
  return (
    <>
      <Nav />
      <main className="mc-admin-bg">
        {/* Hero */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99, 102, 241, 0.1) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-full px-4 py-1.5 mb-8 mc-animate-up">
              <span className="text-indigo-700 text-sm font-medium">Online-Terminbuchung</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mc-animate-up" style={{ animationDelay: "0.1s" }}>
              Terminbuchung{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
                neu definiert
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mc-animate-up" style={{ animationDelay: "0.2s" }}>
              Professionelle Online-Terminbuchung für Ihr Business — ohne komplizierte Einrichtung.
              Sofort selbstregistrieren und loslegen.
            </p>
            <div className="mt-10 mc-animate-up" style={{ animationDelay: "0.3s" }}>
              <a
                href="#pakete"
                className="mc-admin-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base"
              >
                Pakete ansehen
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Booking Iframe — conditional on cookie */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Jetzt Termin buchen</h2>
              <p className="mt-2 text-slate-600 text-sm">Wählen Sie einen freien Termin und buchen Sie direkt.</p>
            </div>
            <BookingIframe active={true} />
          </div>
        </section>

        {/* Pakete */}
        <section id="pakete" className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Wählen Sie Ihr Paket</h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                Flexible Pakete für jeden Bedarf — von kostenlos bis zum umfassenden All-Inklusive-Paket.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pakete.map((paket, i) => (
                <div
                  key={paket.name}
                  className={`mc-admin-stat relative flex flex-col ${paket.highlight ? "ring-2 ring-indigo-400" : ""}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {paket.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                        {paket.badge}
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900">{paket.name}</h3>
                    <p className="text-sm text-indigo-600 font-medium mt-1">{paket.tagline}</p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-slate-900">{paket.priceMonthly}</span>
                      {paket.priceMonthly !== "Gratis" && (
                        <span className="text-slate-500 text-sm">/ Monat</span>
                      )}
                    </div>
                    {paket.priceYearly !== "Gratis" && (
                      <p className="text-sm text-slate-500 mt-1">{paket.priceYearly} / Jahr</p>
                    )}
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                    {paket.description}
                  </p>

                  <ul className="space-y-2.5 mb-8 flex-1">
                    {paket.features.map((feature) => (
                      <li key={feature.text} className="flex items-start gap-2.5 text-sm">
                        {feature.included ? (
                          <svg className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                        <span className={feature.included ? "text-slate-700" : "text-slate-400"}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={paket.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full text-center font-semibold text-sm py-3 rounded-xl transition-all ${
                      paket.highlight
                        ? "mc-admin-btn py-3.5"
                        : "border-2 border-indigo-300 text-indigo-500 hover:bg-indigo-50"
                    }`}
                  >
                    {paket.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mc-admin-header rounded-2xl px-8 py-16 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Bereit durchzustarten?</h2>
              <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
                Wählen Sie Ihr Paket und starten Sie in wenigen Minuten mit der Online-Terminbuchung.
              </p>
              <div className="mt-10">
                <a
                  href="https://booking.market-compass.de/market-compass/?service=17&location=4&staff=5&show_service=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mc-admin-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-base"
                >
                  Jetzt starten
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
