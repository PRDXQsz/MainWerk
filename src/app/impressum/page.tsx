import Link from "next/link";

export default function Impressum() {
  return (
    <main style={{maxWidth:760,margin:"80px auto",padding:"0 24px",lineHeight:1.8}}>
      <Link href="/">← Zurück zu Main-Werk</Link>
      <h1>Impressum</h1>
      <p><strong>Hinweis:</strong> Diese Seite ist ein Platzhalter und muss vor Veröffentlichung vollständig mit den tatsächlichen Unternehmensangaben ergänzt werden.</p>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>[Vollständiger Name / Unternehmensname]<br/>[Straße und Hausnummer]<br/>[PLZ und Ort]<br/>Deutschland</p>
      <h2>Kontakt</h2>
      <p>E-Mail: [Geschäftliche E-Mail-Adresse]<br/>Telefon: [Telefonnummer]</p>
      <h2>Umsatzsteuer</h2>
      <p>[Umsatzsteuer-Identifikationsnummer, falls vorhanden; andernfalls Abschnitt prüfen und anpassen.]</p>
      <h2>Verantwortlich für den Inhalt</h2>
      <p>[Name und Anschrift, sofern erforderlich]</p>
    </main>
  );
}
