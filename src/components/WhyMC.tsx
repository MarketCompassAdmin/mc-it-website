const reasons = [
  {
    title: "Marketing-Expertise",
    description: "Wir kombinieren Marketing-Know-how mit technischer Exzellenz. Ihre Lösung ist nicht nur funktional, sondern vermarktet sich selbst.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "Sofort einsatzbereit",
    description: "Mit booking.market-compass.de können Sie sofort starten. Selbstregistrierung, sofort loslegen — ohne komplizierte Onboarding-Prozesse.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Persönlicher Support",
    description: "Ihr persönlicher Ansprechpartner für alle technischen und marketing-relevanten Fragen. Direkt, schnell und unkompliziert.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
];

export default function WhyMC() {
  return (
    <section id="ueber-uns" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Warum Market Compass?</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Wir sind mehr als nur ein IT-Dienstleister. Market Compass verbindet Marketing-Strategie mit technischer Exzellenz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <div key={reason.title} className="mc-admin-card p-8 text-center mc-animate-up" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className={`w-16 h-16 rounded-2xl ${reason.bg} ${reason.color} flex items-center justify-center mx-auto mb-5`}>
                {reason.icon}
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">{reason.title}</h3>
              <p className="text-slate-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
