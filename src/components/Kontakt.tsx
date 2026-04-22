'use client';

import Link from 'next/link';
import { useState, FormEvent } from 'react';

export default function Kontakt() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    firma: '',
    nachricht: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    nachricht: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {
      name: '',
      email: '',
      nachricht: '',
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Bitte geben Sie Ihren Namen ein.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Bitte geben Sie Ihre E-Mail-Adresse ein.';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
      isValid = false;
    }

    if (!formData.nachricht.trim()) {
      newErrors.nachricht = 'Bitte geben Sie Ihre Nachricht ein.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const subject = encodeURIComponent(`Kontaktanfrage von ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nE-Mail: ${formData.email}\nFirma: ${formData.firma || 'Nicht angegeben'}\n\nNachricht:\n${formData.nachricht}`
    );

    window.location.href = `mailto:info@market-compass.de?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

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
            Füllen Sie das Formular aus oder kontaktieren Sie uns direkt.
          </p>

          {isSubmitted ? (
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-green-700 font-medium">
                Ihr Standard-E-Mail-Client wurde geöffnet. Senden Sie die E-Mail ab, um Ihre Anfrage zu übermitteln.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 text-left">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400 bg-red-50' : 'border-slate-300'} focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all`}
                  placeholder="Max Mustermann"
                />
                {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  E-Mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400 bg-red-50' : 'border-slate-300'} focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all`}
                  placeholder="ihre@email.de"
                />
                {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="firma" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Firma <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  id="firma"
                  name="firma"
                  value={formData.firma}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  placeholder="Ihre Firma GmbH"
                />
              </div>

              <div>
                <label htmlFor="nachricht" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Nachricht *
                </label>
                <textarea
                  id="nachricht"
                  name="nachricht"
                  rows={5}
                  value={formData.nachricht}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.nachricht ? 'border-red-400 bg-red-50' : 'border-slate-300'} focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none`}
                  placeholder="Wie können wir Ihnen helfen?"
                />
                {errors.nachricht && <p className="mt-1.5 text-sm text-red-600">{errors.nachricht}</p>}
              </div>

              <button
                type="submit"
                className="mc-admin-btn w-full py-3.5 rounded-xl font-semibold text-base"
              >
                Nachricht senden
              </button>
            </form>
          )}

          <div className="mt-8 pt-8 border-t border-slate-200">
            <p className="text-slate-600 mb-4">oder kontaktieren Sie uns direkt:</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
      </div>
    </section>
  );
}
