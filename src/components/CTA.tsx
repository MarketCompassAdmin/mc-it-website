import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mc-admin-header rounded-2xl px-8 py-16 lg:px-16 lg:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Bereit, Ihr Projekt zu starten?</h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Vereinbaren Sie jetzt eine kostenlose Beratung und wir zeigen Ihnen, wie wir Ihr Unternehmen digitalisieren.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#kontakt"
              className="mc-admin-btn px-8 py-3.5 rounded-xl font-semibold text-base w-full sm:w-auto"
            >
              Beratung anfragen
            </Link>
            <Link
              href="https://booking.market-compass.de/market-compass"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold border-2 border-indigo-400 text-indigo-300 hover:bg-white/10 transition-all text-base w-full sm:w-auto"
            >
              Booking testen
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
