import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0c0a1e] border-t border-indigo-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <span className="text-white font-bold text-xl">Market Compass</span>
            <p className="text-slate-500 text-sm mt-1">IT & Marketing aus einer Hand</p>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/impressum" className="text-slate-400 hover:text-white transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="text-slate-400 hover:text-white transition-colors">Datenschutz</Link>
            <Link href="https://booking.market-compass.de" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">Booking</Link>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-indigo-900/30 text-center">
          <p className="text-slate-500 text-sm">
            © {year} Market Compass. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
