import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Market Compass IT",
  description: "Datenschutzerklärung der Market Compass Pestereva & Bretschneider GbR — Informationen zur Verarbeitung Ihrer personenbezogenen Daten.",
};

export default function DatenschutzPage() {
  return (
    <>
      <Nav />
      <main className="mc-admin-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          {/* Header */}
          <div className="text-center mb-12 mc-animate-up">
            <h1 className="text-4xl font-bold text-slate-900">Datenschutzerklärung</h1>
            <div className="mt-3 h-1 w-16 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto" />
          </div>

          <div className="mc-admin-card p-8 lg:p-12 mc-animate-up">
            {/* §1 Verantwortlicher */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                1. Verantwortlicher für die Datenverarbeitung
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Verantwortlich für die Datenverarbeitung auf dieser Website ist:
              </p>
              <div className="mt-4 ml-4 space-y-1 text-slate-600">
                <p className="font-semibold text-slate-800">Market Compass Pestereva & Bretschneider GbR</p>
                <p>Adresse: Bodenbacher Straße 81, 01277 Dresden</p>
                <p>Telefon: <a href="tel:+491741982671" className="text-indigo-600 hover:underline">+49 1741982671</a></p>
                <p>E-Mail: <a href="mailto:info@market-compass.de" className="text-indigo-600 hover:underline">info@market-compass.de</a></p>
              </div>
            </section>

            {/* §2 Erhebung personenbezogener Daten */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                2. Erhebung und Speicherung personenbezogener Daten
              </h2>
              <p className="text-slate-600 mb-3">
                Im Rahmen der Nutzung unserer Website werden automatisch bestimmte personenbezogene Daten erfasst, um die Funktionsfähigkeit der Website sicherzustellen und unser Angebot stetig zu verbessern. Dazu gehören:
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-1 ml-4">
                <li>IP-Adresse (anonymisiert)</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>Besuchte Seiten und verweilte Dauer auf der Website</li>
                <li>Browsertyp und Betriebssystem</li>
                <li>Referrer-URL (die Seite, von der Sie auf unsere Website gelangt sind)</li>
              </ul>
              <p className="text-slate-600 mt-4">
                <strong className="text-slate-800">Zweck:</strong> Gewährleistung eines fehlerfreien Verbindungsaufbaus, Optimierung der Ladezeiten, Analyse der Nutzung, Sicherheit der Systeme.
              </p>
              <p className="text-slate-600 mt-2">
                <strong className="text-slate-800">Rechtsgrundlage:</strong> Verarbeitung auf Grundlage unseres berechtigten Interesses gemäß Art. 6 Abs. 1 lit. f DSGVO.
              </p>
            </section>

            {/* §3 Rechtsgrundlage */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                3. Rechtsgrundlage der Verarbeitung
              </h2>
              <p className="text-slate-600 mb-3">Die Verarbeitung Ihrer personenbezogenen Daten erfolgt ausschließlich auf der Grundlage der folgenden Rechtsgrundlagen:</p>
              <ul className="space-y-2 ml-4">
                <li className="text-slate-600"><strong className="text-slate-800">Art. 6 Abs. 1 lit. f DSGVO</strong> — berechtigtes Interesse</li>
                <li className="text-slate-600"><strong className="text-slate-800">Art. 6 Abs. 1 lit. a DSGVO</strong> — Ihre ausdrückliche Einwilligung (z. B. bei Analyse-Tools oder Cookies)</li>
              </ul>
            </section>

            {/* §4 Weitergabe */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                4. Weitergabe von Daten an Dritte
              </h2>
              <p className="text-slate-600 mb-3">
                Personenbezogene Daten werden nur an Dritte weitergegeben, wenn dies gesetzlich erforderlich ist oder Sie ausdrücklich Ihre Einwilligung erteilt haben. Dies betrifft insbesondere:
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-1 ml-4">
                <li>Webhosting-Dienstleister: Zur Bereitstellung der Website</li>
                <li>Analyse-Tools (z. B. Google Analytics 4): Zur Analyse und Optimierung der Website</li>
                <li>Zahlungsdienstleister: Bei Zahlungen im Rahmen unserer Dienstleistungen</li>
                <li>Marketing-Partner: Zur Durchführung von Marketingkampagnen</li>
              </ul>
              <p className="text-slate-600 mt-3">
                Wir stellen sicher, dass die Dritten ebenfalls die datenschutzrechtlichen Vorgaben gemäß der DSGVO einhalten.
              </p>
            </section>

            {/* §5 Cookies */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                5. Cookies und Tracking-Technologien
              </h2>
              <p className="text-slate-600 mb-3">
                Unsere Website verwendet Cookies, um die Nutzererfahrung zu verbessern, den Service zu optimieren und Marketingmaßnahmen zu unterstützen. Wir setzen sowohl technisch notwendige als auch nicht notwendige Cookies ein.
              </p>
              <div className="space-y-3 mt-4 ml-4">
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="font-semibold text-slate-800 text-sm">Technisch notwendige Cookies</p>
                  <p className="text-slate-600 text-sm mt-1">Erforderlich für die grundlegenden Funktionen der Website. Können nicht deaktiviert werden.</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="font-semibold text-slate-800 text-sm">Nicht notwendige Cookies</p>
                  <p className="text-slate-600 text-sm mt-1">Analyse des Nutzerverhaltens und Verbesserung unserer Angebote. Werden nur mit Ihrer Einwilligung gesetzt.</p>
                </div>
              </div>
              <p className="text-slate-600 mt-4">
                <strong className="text-slate-800">Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO für nicht-notwendige Cookies.
              </p>
              <p className="text-slate-600 mt-2">
                Sie können Ihre Cookie-Einstellungen jederzeit anpassen, indem Sie die Cookie-Einstellungen auf unserer Website aufrufen.
              </p>
            </section>

            {/* §6 Newsletter */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                6. Newsletter & Marketing-E-Mails
              </h2>
              <p className="text-slate-600">
                Wenn Sie unseren Newsletter abonnieren oder in den Empfang von Marketing-E-Mails einwilligen, verarbeiten wir Ihre E-Mail-Adresse ausschließlich für den Versand von Informationen zu unseren Dienstleistungen, Angeboten und Neuigkeiten. Ihre Daten werden niemals an Dritte weitergegeben, es sei denn, dies ist für die Bereitstellung der Dienstleistung notwendig.
              </p>
              <p className="text-slate-600 mt-3">
                Sie können Ihre Einwilligung zum Newsletter-Empfang jederzeit widerrufen.
              </p>
            </section>

            {/* §7 Rechte */}
            <section className="mt-8 pt-8 border-t border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                Ihre Rechte
              </h2>
              <p className="text-slate-600 mb-3">
                Sie haben jederzeit das Recht:
              </p>
              <ul className="list-disc list-inside text-slate-600 space-y-1 ml-4">
                <li>Auskunft über Ihre gespeicherten Daten zu erhalten (Art. 15 DSGVO)</li>
                <li>Der Verarbeitung zu widersprechen (Art. 21 DSGVO)</li>
                <li>Die Löschung Ihrer Daten zu verlangen (Art. 17 DSGVO)</li>
                <li>Die Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)</li>
                <li>Die Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO)</li>
                <li>Ihre Einwilligung jederzeit zu widerrufen</li>
              </ul>
              <p className="text-slate-600 mt-4">
                Bitte wenden Sie sich dazu an: <a href="mailto:info@market-compass.de" className="text-indigo-600 hover:underline">info@market-compass.de</a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
