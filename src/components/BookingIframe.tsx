"use client";

import { useState, useEffect } from "react";

interface BookingIframeProps {
  active: boolean;
}

export default function BookingIframe({ active }: BookingIframeProps) {
  const [cookiesAccepted, setCookiesAccepted] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("mc_cookies_accepted");
    setCookiesAccepted(accepted === "true");
  }, []);

  if (!cookiesAccepted) {
    return (
      <div className="mc-admin-card p-12 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Cookie-Einwilligung erforderlich</h3>
        <p className="text-slate-600 max-w-md mx-auto">
          Um das Buchungssystem zu nutzen, akzeptieren Sie bitte unsere Cookies.
          Klicken Sie dazu auf den Cookie-Banner am unteren Bildschirmrand.
        </p>
      </div>
    );
  }

  return (
    <div className="mc-admin-card overflow-hidden">
      <div className="mc-booking-iframe-wrapper">
        <iframe
          src="https://booking.market-compass.de/market-compass?iframe=1"
          style={{ width: "100%", height: "100%", border: "none" }}
          title="MC Booking — Terminbuchung"
          allow="accelerometer; camera; encrypted-media; geolocation; gyroscope; microphone; midi"
          sandbox="allow-forms allow-modals allow-popups allow-same-origin allow-scripts"
          loading="lazy"
        />
      </div>
    </div>
  );
}
