import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Impressum | Market Compass IT",
  description: "Impressum und rechtliche Informationen der Market Compass Pestereva & Bretschneider GbR.",
};

export default function ImpressumPage() {
  return (
    <>
      <Nav />
      <main className="mc-admin-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          {/* Header */}
          <div className="text-center mb-12 mc-animate-up">
            <h1 className="text-4xl font-bold text-slate-900">Impressum</h1>
            <div className="mt-3 h-1 w-16 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto" />
          </div>

          <div className="mc-admin-card p-8 lg:p-12 mc-animate-up">
            {/* Verantwortlicher */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                Angaben gemäß § 5 TMG
              </h2>
              <p className="text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Verantwortlich für die Datenverarbeitung auf dieser Website ist:</strong>
              </p>
              <div className="mt-4 ml-4 space-y-1 text-slate-600">
                <p className="font-semibold text-slate-800">Market Compass Pestereva & Bretschneider GbR</p>
                <p>Adresse: Bodenbacher Straße 81, 01277 Dresden</p>
                <p>Telefon: <a href="tel:+491741982671" className="text-indigo-600 hover:underline">+49 1741982671</a></p>
                <p>E-Mail: <a href="mailto:info@market-compass.de" className="text-indigo-600 hover:underline">info@market-compass.de</a></p>
              </div>
              <div className="mt-4 ml-4">
                <p className="text-slate-600"><strong className="text-slate-800">Vertreten durch die Gesellschafter:</strong></p>
                <ul className="mt-2 space-y-1 text-slate-600 list-disc list-inside ml-4">
                  <li>Yekaterina Pestereva</li>
                  <li>Adrian Bretschneider</li>
                </ul>
              </div>
            </section>

            {/* Haftungsausschluss */}
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-full" />
                Haftungsausschluss
              </h2>

              <div className="space-y-6 text-slate-600 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">1. Haftungsbeschränkung für Inhalte der Website</h3>
                  <p>
                    Der Verantwortliche der vorbezeichneten Website übernimmt keine Haftung auf Aktualität, Richtigkeit und Vollständigkeit der auf dieser Website zur Verfügung gestellten Inhalte. Dies gilt nicht, wenn dem Verantwortlichen vorsätzliches oder grob fahrlässiges Verhalten vorzuwerfen ist.
                  </p>
                  <p className="mt-2">
                    Die Inhalte wurden mit der größtmöglichen Sorgfalt und nach bestem Gewissen erstellt. Dennoch kann die inhaltliche Richtigkeit, insbesondere bei komplexen Themen, nicht gewährleistet werden, sodass der Verantwortliche den Nutzern empfiehlt, bei wichtigen Informationen bei den zuständigen Stellen anzufragen oder rechtliche Beratung in Anspruch zu nehmen.
                  </p>
                  <p className="mt-2">
                    Sofern kostenpflichtige oder kostenlose und frei zugängliche Inhalte oder Dienste auf der Website zur Verfügung gestellt werden, handelt es sich dabei um unverbindliche Invitatio ad offerendum, welche lediglich zur Abgabe eines Angebots durch den Nutzer aufrufen und selbst kein verbindliches Angebot darstellen.
                  </p>
                  <p className="mt-2">
                    Gemäß § 7 ff. DDG ist der Website-Betreiber für fremde Inhalte, die er für einen Nutzer veröffentlicht, außer in den gesetzlich genannten Ausnahmefällen nicht verantwortlich, sofern er keine Kenntnis von der rechtswidrigen Handlung oder der Information hat und ihm im Falle von Schadensersatzansprüchen auch keine Tatsachen oder Umstände bekannt sind, aus denen die rechtswidrige Handlung oder die Information offensichtlich wird, oder er unverzüglich tätig geworden ist, um die Information zu entfernen oder den Zugang zu ihr zu sperren, sobald er diese Kenntnis erlangt hat.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">2. Haftung für ausgehende Links</h3>
                  <p>
                    Der Website-Betreiber verlinkt von seiner Website auf fremde Websites. Durch diese sog. „Hyperlinks" wird der Nutzer direkt auf die fremde Website geleitet. Das Setzen von sog. „Hyperlinks" bedeutet nicht, dass sich der Website-Betreiber die hinter dem Link liegenden Inhalte zu eigen macht.
                  </p>
                  <p className="mt-2">
                    Der Website-Betreiber hat dabei keinerlei Einfluss auf die Informationen der fremden Website. Daher kann keine Haftung für die Aktualität, Richtigkeit und Vollständigkeit der Inhalte der fremden Website übernommen werden. Für die Inhalte ist ausschließlich der jeweilige Anbieter oder Betreiber der verlinkten Website verantwortlich.
                  </p>
                  <p className="mt-2">
                    Der Website-Betreiber versichert jedoch, dass ihm zum Zeitpunkt des Setzens der Verlinkung keinerlei rechtliche Verstöße bekannt waren und er die fremde Website im Rahmen des Zumutbaren geprüft hat. Solange keine konkreten Anhaltspunkte einer Rechtsverletzung vorliegen, ist eine permanente inhaltliche Kontrolle der verlinkten Website für den Website-Betreiber nicht zumutbar. Erhält der Website-Betreiber Kenntnis von der Rechtswidrigkeit der verlinkten Inhalte, wird der entsprechende Link unverzüglich entfernt.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">3. Urheberrechte</h3>
                  <p>
                    Die auf dieser Webseite veröffentlichten Inhalte unterliegen dem deutschen Urheberrecht und Leistungsschutzrecht. Als Urheber i. S. v. § 7 UrhG stehen dem Website-Betreiber die alleinigen und ausschließlichen Verwertungsrechte gemäß §§ 15 ff. UrhG zu. Eine Vervielfältigung oder Verwendung sämtlicher Inhalte der Website in fremden elektronischen oder gedruckten Medien ist ohne vorherige Zustimmung des Website-Betreibers untersagt und wird ggf. verfolgt.
                  </p>
                  <p className="mt-2">
                    Inhalte, die nicht vom Website-Betreiber erstellt wurden, sind als solche gekennzeichnet. Die Urheberrechte Dritter werden beachtet. Sollten Sie dennoch auf eine Urheberrechtsverletzung aufmerksam werden, wird um einen entsprechenden Hinweis an den Website-Betreiber gebeten. Der Website-Betreiber wird derartige Inhalte dann umgehend entfernen.
                  </p>
                </div>
              </div>
            </section>

            {/* Adresse */}
            <section className="mt-8 pt-8 border-t border-slate-200">
              <div className="bg-slate-50 rounded-xl p-6 flex flex-col sm:flex-row gap-6">
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">Market Compass</h3>
                  <p className="text-slate-600 text-sm">Pestereva & Bretschneider GbR</p>
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Bodenbacher Str. 81</p>
                  <p className="text-slate-600 text-sm">01277 Dresden</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
