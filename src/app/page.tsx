import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import SiteShell from "./site-shell";
import PromiseCarousel from "./promise-carousel";
import ReviewCarousel from "./review-carousel";

const services = [
  "Hausmeisterservice",
  "Kleinreparaturen",
  "Montagearbeiten",
  "Maler- & Ausbesserungsarbeiten",
  "Trockenbauarbeiten",
  "Entrümpelungen & Haushaltsauflösungen",
];

export default function Home() {
  return (
    <SiteShell active="start">
      <section className="hero-wrap">
        <div className="hero-glass">
          <div className="eyebrow"><span className="status-dot" /> MAIN-WERK · RHEIN-MAIN</div>
          <h1>Deine Immobilie.<br /><em>In guten Händen.</em></h1>
          <p>Praktische Hilfe rund um Haus, Hof und Grundstück – persönlich abgestimmt und mit klarem Blick fürs Wesentliche.</p>
          <div className="hero-cta">
            <a className="button" href="https://dienstleistungen-mainwerk.de/buchen">Termin anfragen <ArrowRight size={17} /></a>
            <a className="quiet-link" href="https://dienstleistungen-mainwerk.de/leistungen">Leistungen ansehen <ArrowUpRight size={16} /></a>
          </div>
          <div className="trust-row"><Check size={16} /> Persönlich · Regional · Verlässlich</div>
        </div>

        <div className="hero-orbit">
          <div className="orbit-logo">
            <img src="/mainwerk-logo.svg" alt="Main-Werk Logo mit Rhein-Main Skyline" />
          </div>
          <div className="float-chip"><Sparkles size={16} /> Ein Ansprechpartner, viele helfende Hände</div>
        </div>
      </section>

      <section className="intro-block">
        <div className="eyebrow">Praktische Unterstützung</div>
        <h2>Wenn’s gemacht werden muss,<br /><em>packen wir’s an.</em></h2>
        <p>Main-Werk unterstützt dich bei Arbeiten rund um deine Immobilie. Du sagst, was ansteht – wir klären gemeinsam, was passt und wann es möglich ist.</p>
      </section>

      <section className="home-services">
        <div className="section-title">
          <div>
            <div className="eyebrow">Das können wir übernehmen</div>
            <h2>Rund ums Haus.<br />Rundum praktisch.</h2>
          </div>
          <a className="circle-arrow" href="https://dienstleistungen-mainwerk.de/leistungen" aria-label="Alle Leistungen ansehen"><ArrowUpRight /></a>
        </div>
        <div className="pill-grid">
          {services.map((service, index) => (
            <a href="https://dienstleistungen-mainwerk.de/leistungen" className="service-pill" key={service}>
              <span>{String(index + 1).padStart(2, "0")}</span>{service}<ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </section>

      <PromiseCarousel />
      <ReviewCarousel />

      <section className="booking-banner">
        <div>
          <div className="eyebrow">Der erste Schritt</div>
          <h2>Erzähl uns, was<br />bei dir <em>ansteht.</em></h2>
        </div>
        <a className="button light" href="https://dienstleistungen-mainwerk.de/buchen">Anfrage starten <ArrowRight size={17} /></a>
      </section>
    </SiteShell>
  );
}
