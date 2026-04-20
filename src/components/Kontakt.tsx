import Link from "next/link";

export default function Kontakt() {
  return (
    <section id="kontakt" className="py-20 lg:py-28 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mc-admin-card p-8 lg:p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">Sprechen Sie mit uns</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Schreiben Sie uns eine E-Mail an{" "}
            <a href="mailto:info@market-compass.de" className="text-indigo-600 hover:underline font-medium">
              info@market-compass.de
            </a>{" "}
            oder buchen Sie direkt Ihren Beratungstermin.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:info@market-compass.de"
              className="mc-admin-btn px-6 py-3 rounded-xl font-semibold text-base w-full sm:w-auto"
            >
              E-Mail schreiben
            </a>
            <Link
              href="https://booking.market-compass.de/market-compass/?service=17&location=4&staff=5&show_service=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold border-2 border-indigo-400 text-indigo-500 hover:bg-indigo-50 transition-all text-base w-full sm:w-auto"
            >
              Beratungstermin buchen
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
