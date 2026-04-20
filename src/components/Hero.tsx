import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Radial overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99, 102, 241, 0.08) 0%, transparent 70%)"
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-full px-4 py-1.5 mb-8 mc-animate-up">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-indigo-700 text-sm font-medium">IT & Marketing aus einer Hand</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mc-animate-up" style={{ animationDelay: "0.1s" }}>
          IT-Lösungen, die Ihr{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
            Unternehmen voranbringen
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mc-animate-up" style={{ animationDelay: "0.2s" }}>
          Webseiten, Prozessautomatisierung, KI-Integration und IT-Beratung — alles aus einer Hand.
          Schnell, zuverlässig und auf Ihre Bedürfnisse zugeschnitten.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 mc-animate-up" style={{ animationDelay: "0.3s" }}>
          <Link
            href="https://booking.market-compass.de/market-compass/?service=17&location=4&staff=5&show_service=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mc-admin-btn px-8 py-3.5 rounded-xl font-semibold text-base w-full sm:w-auto"
          >
            Kostenlose Beratung
          </Link>
        </div>
      </div>
    </section>
  );
}
