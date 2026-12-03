import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Main-Werk | Handwerk & Dienstleistungen im Rhein-Main-Gebiet",
  description:
    "Main-Werk unterstützt Privatkunden und Eigentümer im Rhein-Main-Gebiet mit Hausmeisterservice, Montage, Kleinreparaturen, Grundstückspflege und weiteren Dienstleistungen.",
  metadataBase: new URL("https://dienstleistungen-mainwerk.de"),
  openGraph: {
    title: "Main-Werk | Handwerk & Dienstleistungen",
    description: "Zuverlässige Hilfe rund ums Haus im Rhein-Main-Gebiet.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}<Analytics /></body>
    </html>
  );
}
