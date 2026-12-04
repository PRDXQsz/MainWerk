import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Main-Werk | Handwerk im Rhein-Main-Gebiet",
 description: "Praktische Hilfe rund um Haus, Hof und Grundstück. Persönliche Termin- und Dienstleistungsanfrage im Rhein-Main-Gebiet.",
 metadataBase: new URL("https://dienstleistungen-mainwerk.de"),
 robots: { index: true, follow: true },
};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="de"><body>{children}</body></html>; }
