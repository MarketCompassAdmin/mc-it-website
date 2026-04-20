"use client";

import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#leistungen", label: "Leistungen" },
    { href: "#ueber-uns", label: "Über Uns" },
    { href: "https://booking.market-compass.de", label: "Booking", external: true },
    { href: "#kontakt", label: "Kontakt" },
  ];

  return (
    <header className="mc-admin-header sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-white font-bold text-xl tracking-tight">Market Compass</span>
            <span className="bg-indigo-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">IT</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm">
            {links.map(({ href, label, external }) => (
              <Link
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="px-3.5 py-1.5 rounded-lg font-medium transition-all duration-200 text-slate-300 hover:text-white hover:bg-white/10"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="https://booking.market-compass.de/market-compass"
              target="_blank"
              rel="noopener noreferrer"
              className="mc-admin-btn px-5 py-2 rounded-xl font-semibold text-sm"
            >
              Termin ausmachen
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-1">
              {links.map(({ href, label, external }) => (
                <Link
                  key={href}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="px-3.5 py-2 rounded-lg font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="https://booking.market-compass.de/market-compass"
                target="_blank"
                rel="noopener noreferrer"
                className="mc-admin-btn mt-2 text-center px-5 py-2 rounded-xl font-semibold text-sm"
                onClick={() => setMobileOpen(false)}
              >
                Termin ausmachen
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
