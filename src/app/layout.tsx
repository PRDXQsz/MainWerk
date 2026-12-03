import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Main-Werk | Handwerk im Rhein-Main-Gebiet",
  description: "Praktische Hilfe rund um Haus, Hof und Grundstück. Main-Werk im Rhein-Main-Gebiet: persönlich anfragen und gemeinsam einen passenden Termin abstimmen.",
  metadataBase: new URL("https://dienstleistungen-mainwerk.de"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Main-Werk | Handwerk im Rhein-Main-Gebiet",
    description: "Praktische Hilfe rund um Haus, Hof und Grundstück – persönlich abgestimmt.",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/mainwerk-logo.svg", width: 1200, height: 400, alt: "Main-Werk – Handwerk im Rhein-Main-Gebiet" }]
  }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>;
}