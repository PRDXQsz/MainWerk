import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Clock3, Hammer, House, Leaf, MapPin, PaintRoller, PackageOpen, Snowflake, Sparkles, Wrench } from "lucide-react";
import InquiryForm from "./inquiry-form";

const services = [
  { icon: House, title: "Hausmeisterservice", text: "Zuverlässige Unterstützung rund um Haus, Hof und Immobilie – flexibel nach Bedarf." },
  { icon: Hammer, title: "Montagearbeiten", text: "Möbelmontage und praktische Montagearbeiten für private und gewerbliche Räume." },
  { icon: Wrench, title: "Kleinreparaturen", text: "Kleinere Reparaturen und einfache Instandhaltungsarbeiten im und am Gebäude." },
  { icon: PaintRoller, title: "Maler- & Ausbesserungsarbeiten", text: "Einfache Malerarbeiten und Ausbesserungen für ein gepflegtes Erscheinungsbild." },
  { icon: Leaf, title: "Garten- & Grundstückspflege", text: "Pflege von Außenflächen, Grundstücken und Grünbereichen nach Absprache." },
  { icon: Snowflake, title: "Winterdienst", text: "Saisonale Unterstützung, damit Wege und Außenbereiche gepflegt und sicher bleiben." },
  { icon: PackageOpen, title: "Entrümpelungen", text: "Hilfe bei Entrümpelungen und Haushaltsauflösungen – ordentlich und zuverlässig." },
  { icon: Sparkles, title: "Grabpflege", text: "Sorgfältige Pflege und Instandhaltung von Grabstätten nach individueller Absprache." },
  { icon: Clock3, title: "Weitere Dienstleistungen", text: "Du hast eine konkrete Aufgabe? Frag einfach an – wir klären gemeinsam, was möglich ist." },
];
const steps = [
  ["01", "Erzähl uns davon", "Wähl eine Leistung aus und beschreib kurz, was ansteht und wo."],
  ["02", "Wir stimmen uns ab", "Wir klären den Umfang, offene Fragen und einen passenden Zeitraum."],
  ["03", "Termin gemeinsam festlegen", "Eine Buchung ist erst nach unserer persönlichen Bestätigung verbindlich."],
];

export default function Home() {
  return <>
    <header className="site-header"><nav className="container nav" aria-label="Hauptnavigation">
      <a className="brand-logo" href="#start" aria-label="Main-Werk Startseite"><Image src="/mainwerk-logo.svg" alt="Main-Werk – Handwerk im Rhein-Main-Gebiet" width={1200} height={400} priority /></a>
      <div className="nav-links"><a href="#leistungen">Leistungen</a><a href="#ablauf">So läuft’s</a><a href="#ueber-uns">Über uns</a><a className="btn nav-cta" href="#anfrage">Termin anfragen <ArrowRight size={15} aria-hidden="true" /></a></div>
    </nav></header>
    <main id="start">
      <section className="hero"><div className="container hero-grid">
        <div className="hero-copy-block"><div className="eyebrow"><span className="eyebrow-dot" /> Handwerk & Dienstleistungen · Rhein-Main</div>
          <h1>Rund ums Haus.<br /><em>Mit Hand und Verstand.</em></h1>
          <p className="hero-copy">Ein Ansprechpartner für praktische Arbeiten rund um Haus, Hof und Grundstück. Persönlich anfragen, gemeinsam planen, sauber erledigen lassen.</p>
          <div className="hero-actions"><a className="btn" href="#anfrage">Termin anfragen <ArrowRight size={16} aria-hidden="true" /></a><a className="text-link" href="#leistungen">Leistungen entdecken <ArrowDown size={15} aria-hidden="true" /></a></div>
          <div className="hero-note"><Check size={16} aria-hidden="true" /> Persönliche Abstimmung statt unklarer Versprechen.</div>
        </div>
        <div className="hero-brand-card"><Image src="/mainwerk-logo.svg" alt="Main-Werk Wortbildmarke mit Rhein-Main-Skyline und Brücke" width={1200} height={400} priority /><div className="hero-card-caption"><span>MAIN-WERK</span><span>IM RHEIN-MAIN-GEBIET</span></div></div>
      </div><div className="hero-bottom container"><span>Praktische Hilfe. Klare Absprachen.</span><a href="#leistungen" aria-label="Zu unseren Leistungen"><ArrowDown size={17} /></a></div></section>

      <section className="section services-section" id="leistungen"><div className="container">
        <div className="section-topline"><span className="eyebrow">Was wir übernehmen</span><span className="section-index">01 — LEISTUNGEN</span></div>
        <div className="section-heading section-heading-split"><h2>Vielseitige Hilfe für<br /><em>Haus, Hof und Grundstück.</em></h2><p>Ob einzelne Aufgabe oder wiederkehrende Unterstützung: Der konkrete Umfang wird immer gemeinsam abgestimmt.</p></div>
        <div className="service-grid">{services.map(({ icon: Icon, title, text }, index) => <article className="service-card" key={title}>
          <div className="service-card-top"><div className="service-icon"><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></div><span className="service-number">{String(index + 1).padStart(2, "0")}</span></div>
          <h3>{title}</h3><p>{text}</p><a className="service-link" href={"/?leistung=" + encodeURIComponent(title) + "#anfrage"} aria-label={title + " anfragen"}><span>Leistung anfragen</span><ArrowRight size={15} aria-hidden="true" /></a>
        </article>)}</div>
      </div></section>

      <section className="about-band" id="ueber-uns"><div className="container about-grid"><div className="about-main">
        <div className="eyebrow">Main-Werk · Rhein-Main</div><h2>Ein gutes Ergebnis beginnt mit <em>einem klaren Gespräch.</em></h2>
        <p>Manche Aufgaben brauchen eine helfende Hand, andere einen verlässlichen Ansprechpartner. Main-Werk bündelt praktische Dienstleistungen rund um Immobilien und Außenbereiche – mit persönlichem Kontakt und klarer Abstimmung.</p>
        <a className="btn btn-outline" href="#anfrage">Lass uns sprechen <ArrowRight size={16} aria-hidden="true" /></a>
      </div><div className="about-side"><div className="about-mark" aria-hidden="true">MW<span> / RHEIN-MAIN</span></div><div className="about-points">
        <div className="about-point"><span>01 / Persönlich</span><strong>Direkte Kommunikation</strong></div><div className="about-point"><span>02 / Verlässlich</span><strong>Klare Absprachen</strong></div>
        <div className="about-point"><span>03 / Flexibel</span><strong>Einzelne oder wiederkehrende Aufgaben</strong></div><div className="about-point"><span>04 / Regional</span><strong>Im Rhein-Main-Gebiet unterwegs</strong></div>
      </div></div></div></section>

      <section className="section process-section" id="ablauf"><div className="container">
        <div className="section-topline"><span className="eyebrow">Einfach & unkompliziert</span><span className="section-index">02 — ABLAUF</span></div>
        <div className="section-heading"><h2>Von der ersten Nachricht<br />bis zum <em>gemeinsamen Termin.</em></h2><p>Stell eine unverbindliche Terminanfrage. Eine Buchung ist erst nach persönlicher Rückmeldung verbindlich.</p></div>
        <div className="process-grid">{steps.map(([number, title, text]) => <article className="process-card" key={number}><div className="process-number">{number}</div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>

      <section className="inquiry-section" id="anfrage"><div className="container inquiry-grid"><div className="inquiry-intro">
        <div className="eyebrow">Der erste Schritt</div><h2>Was steht bei dir <em>an?</em></h2><p>Schick uns ein paar Eckdaten. Wir melden uns, um den Umfang und einen passenden Zeitraum abzustimmen.</p>
        <div className="inquiry-details"><div><MapPin size={17} aria-hidden="true" /><span>Rhein-Main-Gebiet</span></div><div><Clock3 size={17} aria-hidden="true" /><span>Unverbindliche Terminanfrage</span></div></div>
        <div className="inquiry-logo"><Image src="/mainwerk-logo.svg" alt="" width={1200} height={400} /></div>
      </div><InquiryForm services={services.map(({ title }) => title)} /></div></section>
      <section className="closing-note"><div className="container closing-inner"><span className="eyebrow">Main-Werk</span><p>Eine gute Arbeit fängt mit einem guten Gespräch an.</p><a href="#start" aria-label="Zurück nach oben"><ArrowRight size={18} /></a></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><a className="footer-logo" href="#start"><Image src="/mainwerk-logo.svg" alt="Main-Werk Startseite" width={1200} height={400} /></a><span>© {new Date().getFullYear()} Main-Werk</span><div className="footer-links"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="mailto:info@dienstleistungen-mainwerk.de">E-Mail</a></div></div></footer>
  </>;
}