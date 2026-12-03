import {
  ArrowRight, Check, Clock3, Hammer, House, Leaf, Mail, MapPin,
  PaintRoller, PackageOpen, Snowflake, Sparkles, Wrench
} from "lucide-react";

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
  { number: "01", title: "Anfrage senden", text: "Beschreibe kurz dein Vorhaben und nenne uns den Ort und deinen gewünschten Zeitraum." },
  { number: "02", title: "Abstimmung erhalten", text: "Wir besprechen den Umfang, offene Fragen und einen passenden Termin." },
  { number: "03", title: "Aufgabe erledigen", text: "Nach gemeinsamer Abstimmung kümmern wir uns zuverlässig um den vereinbarten Auftrag." },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="container nav" aria-label="Hauptnavigation">
          <a className="brand" href="#" aria-label="Main-Werk Startseite">
            <span className="brand-mark">M</span>
            <span>MAIN<span>-WERK</span></span>
          </a>
          <div className="nav-links">
            <a href="#leistungen">Leistungen</a>
            <a href="#ueber-uns">Über Main-Werk</a>
            <a href="#ablauf">Ablauf</a>
            <a className="btn nav-cta" href="#kontakt">Anfrage stellen <ArrowRight size={15}/></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">Handwerk & Dienstleistungen · Rhein-Main</div>
              <h1>Gute Arbeit.<br/><em>Ein gutes Gefühl.</em></h1>
              <p className="hero-copy">
                Main-Werk ist dein Ansprechpartner für praktische Arbeiten rund ums Haus.
                Von Montage und Kleinreparaturen bis zur Grundstückspflege – persönlich,
                unkompliziert und zuverlässig.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#kontakt">Projekt anfragen <ArrowRight size={16}/></a>
                <a className="btn btn-light" href="#leistungen">Leistungen ansehen</a>
              </div>
              <div className="hero-note"><Check size={16}/> <span><strong>Persönlich & direkt</strong> – von der Anfrage bis zur Abstimmung.</span></div>
            </div>
            <div className="hero-art" aria-label="Abstrakte Architekturillustration">
              <div className="art-card">
                <div className="building"><i/><i/><i/><i/><i/></div>
                <div className="art-caption">MAIN-WERK · RHEIN-MAIN</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="leistungen">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">Was wir übernehmen</div>
              <h2>Vielseitige Hilfe für Haus, Hof und Grundstück.</h2>
              <p>Entdecke unsere Leistungsbereiche. Der konkrete Umfang wird immer individuell abgestimmt.</p>
            </div>
            <div className="service-grid">
              {services.map(({icon: Icon,title,text}) => (
                <article className="service-card" key={title}>
                  <div className="service-icon"><Icon size={21}/></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-band" id="ueber-uns">
          <div className="container about-grid">
            <div>
              <div className="eyebrow">Main-Werk im Rhein-Main-Gebiet</div>
              <h2>Ein Ansprechpartner für viele praktische Aufgaben.</h2>
              <p>
                Ob einzelne Montage, eine Kleinreparatur oder regelmäßige Pflegearbeiten:
                Main-Werk bündelt unterschiedliche Dienstleistungen rund um Immobilien
                und Außenbereiche. Wir legen Wert auf klare Absprachen, saubere Arbeit
                und einen direkten Kontakt.
              </p>
            </div>
            <div className="about-points">
              <div className="about-point"><span>01 / Direkt</span>Persönliche Kommunikation</div>
              <div className="about-point"><span>02 / Klar</span>Transparente Abstimmung</div>
              <div className="about-point"><span>03 / Flexibel</span>Einzelne oder wiederkehrende Aufgaben</div>
              <div className="about-point"><span>04 / Regional</span>Im Rhein-Main-Gebiet unterwegs</div>
            </div>
          </div>
        </section>

        <section className="section" id="ablauf">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">Einfach & unkompliziert</div>
              <h2>So kommt dein Auftrag ins Rollen.</h2>
              <p>Kurze Wege und klare Absprachen – vom ersten Kontakt bis zur Umsetzung.</p>
            </div>
            <div className="process-grid">
              {steps.map((step) => (
                <article className="process-card" key={step.number}>
                  <div className="process-number">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="kontakt">
          <div className="container">
            <div className="contact-panel">
              <div>
                <div className="eyebrow">Lass uns sprechen</div>
                <h2>Was steht bei dir an?</h2>
                <p>Schick uns ein paar Eckdaten zu deinem Vorhaben. Wir melden uns zur weiteren Abstimmung.</p>
                <p><MapPin size={15} style={{verticalAlign:"middle",marginRight:7}}/> Rhein-Main-Gebiet</p>
              </div>
              <a className="btn" href="mailto:info@dienstleistungen-mainwerk.de?subject=Anfrage%20an%20Main-Werk">
                <Mail size={16}/> E-Mail schreiben <ArrowRight size={16}/>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#"><span className="brand-mark">M</span><span>MAIN<span>-WERK</span></span></a>
          <span>© {new Date().getFullYear()} Main-Werk. Alle Rechte vorbehalten.</span>
          <div className="footer-links"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a></div>
        </div>
      </footer>
    </>
  );
}
