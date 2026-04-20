"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show if not already accepted
    const accepted = localStorage.getItem("mc_cookies_accepted");
    if (accepted !== "true") {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("mc_cookies_accepted", "true");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("mc_cookies_accepted", "false");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="mc-cookie-banner" role="dialog" aria-label="Cookie-Einstellungen">
      <div className="mc-cookie-content">
        <div className="mc-cookie-icon">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="mc-cookie-text">
          <strong>🍪 Cookies</strong>
          <p>
            Wir verwenden Cookies, um die Nutzererfahrung zu verbessern und Marketingmaßnahmen zu unterstützen.
           {" "}
            <a href="/datenschutz" className="underline hover:text-indigo-400 transition-colors">
              Mehr erfahren
            </a>
          </p>
        </div>
        <div className="mc-cookie-actions">
          <button onClick={handleAccept} className="mc-cookie-accept">
            Akzeptieren
          </button>
          <button onClick={handleDecline} className="mc-cookie-decline">
            Ablehnen
          </button>
        </div>
      </div>
    </div>
  );
}
