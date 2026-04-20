import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market Compass | IT-Dienstleistungen für Unternehmen",
  description: "Moderne Webseiten, Prozessautomatisierung, KI-Lösungen und IT-Beratung für Ihr Unternehmen. Market Compass — Ihr Partner für digitale Transformation.",
  keywords: "IT-Dienstleistungen, Webseiten, Prozessautomatisierung, KI, künstliche Intelligenz, Beratung, Market Compass",
  openGraph: {
    title: "Market Compass | IT-Dienstleistungen",
    description: "Moderne Webseiten, Prozessautomatisierung, KI-Lösungen und IT-Beratung für Unternehmen.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="mc-admin-bg antialiased">
        {children}
      </body>
    </html>
  );
}
