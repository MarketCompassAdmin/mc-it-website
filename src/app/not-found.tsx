import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mc-admin-bg min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          {/* 404 large heading */}
          <h1 className="text-9xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              404
            </span>
          </h1>

          {/* Error message */}
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Seite nicht gefunden
          </h2>
          <p className="text-slate-600 mb-8">
            Diese Seite konnte leider nicht gefunden werden.
          </p>

          {/* Primary CTA */}
          <div className="mb-6">
            <Link
              href="/"
              className="mc-admin-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-base"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Zurück zur Startseite
            </Link>
          </div>

          {/* Secondary link to booking */}
          <Link
            href="/booking"
            className="text-indigo-600 hover:text-indigo-700 font-medium text-sm inline-flex items-center gap-1 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Oder direkt zum Booking
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
