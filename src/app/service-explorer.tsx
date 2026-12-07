"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Check, House, Hammer, Wrench,
  Paintbrush, Layers3, PackageOpen, Sparkles, MapPin
} from "lucide-react";

const services = [
  {
    name: "Hausmeisterservice",
    icon: House,
    category: "Rund um die Immobilie",
    short: "Praktische Unterstützung für Haus und Objekt.",
    intro: "Ein verlässlicher Blick auf Haus und Außenbereiche – passend zum Objekt und zum gemeinsam vereinbarten Umfang.",
    includes: ["Kontrollgänge und Sichtprüfungen nach Absprache", "Kleinere Pflege- und Instandhaltungsarbeiten", "Rückmeldung zu Auffälligkeiten am Objekt"],
    note: "Aufgaben, Häufigkeit und Reaktionszeiten klären wir vorab individuell."
  },
  {
    name: "Montagearbeiten",
    icon: Hammer,
    category: "Aufbauen & montieren",
    short: "Möbelmontage und ausgewählte Aufbauarbeiten.",
    intro: "Möbel und ausgewählte Einrichtungsgegenstände montieren lassen, ohne dich allein durch die Anleitung zu kämpfen.",
    includes: ["Möbelmontage nach Herstellerangaben", "Aufbau vorbereiteter Einrichtungsgegenstände", "Abstimmung zu Wand, Untergrund und Befestigung"],
    note: "Elektro-, Gas- und Wasseranschlüsse sind nicht Teil einer Montageanfrage. Umfang und Machbarkeit prüfen wir vorher."
  },
  {
    name: "Kleinreparaturen",
    icon: Wrench,
    category: "Kleine Dinge angehen",
    short: "Kleinere Reparaturen und einfache Instandhaltung.",
    intro: "Wenn etwas klemmt, locker ist oder nicht mehr richtig schließt, beschreibst du das Problem – wir besprechen den nächsten sinnvollen Schritt.",
    includes: ["Kleine Ausbesserungen im und am Gebäude", "Prüfen und Nachstellen einfacher Beschläge", "Material- und Zeitbedarf gemeinsam klären"],
    note: "Bei sicherheitsrelevanten oder zulassungspflichtigen Arbeiten empfehlen wir einen passenden Fachbetrieb."
  },
  {
    name: "Maler- & Ausbesserungsarbeiten",
    icon: Paintbrush,
    category: "Oberflächen auffrischen",
    short: "Einfache Malerarbeiten und saubere Ausbesserungen.",
    intro: "Kleinere Flächen, Ausbesserungen und einfache Malerarbeiten – sauber umrissen statt mit unklarer Erwartung gestartet.",
    includes: ["Kleinere Wand- und Oberflächenarbeiten", "Ausbessern sichtbarer Gebrauchsspuren nach Prüfung", "Abstimmung zu Farbton, Material und Vorbereitung"],
    note: "Flächengröße, Zustand und gewünschtes Finish beeinflussen Aufwand und Preis; das klären wir vorher."
  },
  {
    name: "Trockenbauarbeiten",
    icon: Layers3,
    category: "Innenräume gestalten",
    short: "Einfache Trockenbau- und Innenausbauarbeiten.",
    intro: "Unterstützung bei überschaubaren Trockenbauarbeiten – mit klarer Abstimmung zu Fläche, Aufbau und gewünschtem Ergebnis.",
    includes: ["Einfache Trockenbauarbeiten nach Absprache", "Vorbereitung und Montage geeigneter Bauteile", "Abstimmung zu Material und Umfang"],
    note: "Die konkrete Ausführung und Machbarkeit prüfen wir vor einer verbindlichen Zusage."
  },
  {
    name: "Entrümpelungen & Haushaltsauflösungen",
    icon: PackageOpen,
    category: "Platz schaffen",
    short: "Räume und Bereiche geordnet freimachen.",
    intro: "Wenn Räume oder Bereiche frei werden sollen, strukturieren wir den Umfang mit dir und besprechen Abtransport und Entsorgung transparent.",
    includes: ["Besichtigung oder genaue Beschreibung des Umfangs", "Sortieren und Tragen nach vereinbartem Plan", "Entsorgungsweg und mögliche Zusatzkosten vorher klären"],
    note: "Keine pauschalen Festpreise ohne Kenntnis der Menge, Zugänge und Entsorgungsart."
  },
  {
    name: "Grabpflege",
    icon: Sparkles,
    category: "Sorgfältig betreut",
    short: "Respektvolle Pflege nach individueller Absprache.",
    intro: "Pflege und Instandhaltung einer Grabstätte mit respektvollem Umgang und einem vorher gemeinsam besprochenen Umfang.",
    includes: ["Saisonale Pflege nach vereinbartem Rhythmus", "Pflanzen und kleinere Pflegearbeiten nach Absprache", "Klärung besonderer Vorgaben des Friedhofs"],
    note: "Leistungsumfang und Häufigkeit richten sich nach deinen Wünschen und den örtlichen Vorgaben."
  }
];

export default function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const item = services[active];
  const ActiveIcon = item.icon;

  return (
    <section className="explorer-section">
      <div className="explorer-top">
        <div>
          <div className="eyebrow">Entdecke die Möglichkeiten</div>
          <h2>Welche Aufgabe<br /><em>steht bei dir an?</em></h2>
        </div>
        <p>Wähle einen Leistungsbereich aus. Du erhältst einen kurzen Überblick und kannst direkt eine unverbindliche Anfrage starten.</p>
      </div>

      <div className="service-choice-grid" aria-label="Leistungsbereich auswählen">
        {services.map((service, index) => {
          const Icon = service.icon;
          const selected = index === active;
          return (
            <button
              type="button"
              key={service.name}
              className={"service-choice" + (selected ? " is-active" : "")}
              onClick={() => setActive(index)}
              aria-pressed={selected}
            >
              <span className="service-choice-top">
                <span className="service-choice-index">{String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                <span className="service-choice-icon"><Icon size={22} strokeWidth={1.7} /></span>
              </span>
              <span className="service-choice-name">{service.name}</span>
              <span className="service-choice-short">{service.short}</span>
              <span className="service-choice-bottom">
                <span>{selected ? "Ausgewählt" : "Details ansehen"}</span>
                <ArrowUpRight size={17} />
              </span>
            </button>
          );
        })}
      </div>

      <article className="service-feature" aria-live="polite">
        <div className="service-feature-main">
          <div className="service-feature-topline">
            <span className="eyebrow">Leistung {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
            <span className="service-feature-category">{item.category}</span>
          </div>
          <div className="service-feature-icon"><ActiveIcon size={28} strokeWidth={1.6} /></div>
          <h3>{item.name}</h3>
          <p>{item.intro}</p>
          <div className="service-feature-location"><MapPin size={15} /> Rhein-Main-Gebiet</div>
          <a className="button" href={"https://dienstleistungen-mainwerk.de/buchen?leistung=" + encodeURIComponent(item.name)}>
            Diese Leistung anfragen <ArrowRight size={17} />
          </a>
        </div>
        <div className="service-feature-details">
          <div className="eyebrow">Gemeinsam abgestimmt</div>
          <h4>Was wir vorab klären</h4>
          <ul>
            {item.includes.map((point) => <li key={point}><Check size={16} />{point}</li>)}
          </ul>
          <p className="service-feature-note">{item.note}</p>
        </div>
      </article>

      <div className="service-process">
        <div><span>01</span><h3>Du beschreibst die Aufgabe</h3><p>Erzähl uns, was gemacht werden soll, wo die Arbeit anfällt und was dir wichtig ist.</p></div>
        <div><span>02</span><h3>Wir klären den Rahmen</h3><p>Wir besprechen Rückfragen, Material, Aufwand und ob die Aufgabe zu unserem Angebot passt.</p></div>
        <div><span>03</span><h3>Du erhältst eine klare Rückmeldung</h3><p>Erst nach Abstimmung bestätigst du den Auftrag. Eine Anfrage allein ist noch kein verbindlicher Termin.</p></div>
      </div>

      <div className="service-faq">
        <div className="eyebrow">Gut zu wissen</div>
        <h2>Erst fragen.<br /><em>Dann klar vereinbaren.</em></h2>
        <details><summary>Kann ich mehrere Leistungen zusammen anfragen?</summary><p>Ja. Beschreibe im Anfrageformular alle Aufgaben. Wir melden uns, um Umfang und Reihenfolge gemeinsam zu klären.</p></details>
        <details><summary>Ist der Termin nach dem Absenden schon fest?</summary><p>Nein. Du sendest zunächst eine unverbindliche Anfrage. Main-Werk meldet sich persönlich; erst mit der gemeinsamen Bestätigung steht der Termin.</p></details>
        <details><summary>Was kostet eine Leistung?</summary><p>Der Preis hängt von Aufgabe, Umfang, Ort, Material und Zugänglichkeit ab. Wir klären die relevanten Punkte vor einer verbindlichen Beauftragung.</p></details>
      </div>
    </section>
  );
}
