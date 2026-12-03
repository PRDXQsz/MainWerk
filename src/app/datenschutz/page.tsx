import Link from "next/link";
export default function Datenschutz() {
  return <main className="legal-page"><Link href="/">← Zurück zu Main-Werk</Link><h1>Datenschutzhinweise</h1>
    <p><strong>Wichtig:</strong> Dies ist ausdrücklich nur ein Platzhalter, keine fertige Datenschutzerklärung. Vor Veröffentlichung müssen die tatsächlichen Verarbeitungen, Dienste, Verantwortlichen und Kontaktangaben geprüft und ergänzt werden.</p>
    <h2>Verantwortlicher</h2><p>[Vollständiger Name / Unternehmensname]<br />[Anschrift]<br />[E-Mail-Adresse]</p>
    <h2>Hosting und Server-Logfiles</h2><p>Hier die konkret eingesetzte Hosting-Infrastruktur und die dabei verarbeiteten Daten, Zwecke und Rechtsgrundlagen aufführen.</p>
    <h2>Kontaktaufnahme</h2><p>Hier erläutern, wie Anfragen per E-Mail oder Telefon verarbeitet und wie lange sie gespeichert werden.</p>
    <h2>Analyse</h2><p>Auf dieser Website ist derzeit keine Nutzungsanalyse aktiviert.</p></main>;
}