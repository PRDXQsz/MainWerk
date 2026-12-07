"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MessageSquareQuote } from "lucide-react";

const reviews = [
  {
    category: "Malerarbeiten",
    name: "Anna M.",
    summary: "Die Wohnzimmerwände wurden sorgfältig vorbereitet und gleichmäßig gestrichen.",
  },
  {
    category: "Entrümpelung",
    name: "Lukas B.",
    summary: "Die Kellerentrümpelung wurde zügig erledigt und die Räume besenrein hinterlassen.",
  },
  {
    category: "Kleinreparaturen",
    name: "Sabine K.",
    summary: "Kleinere Reparaturen im Haushalt wurden kurzfristig und zuverlässig erledigt.",
  },
  {
    category: "Montagearbeiten",
    name: "Tobias W.",
    summary: "Mehrere Möbel wurden schnell und fachgerecht aufgebaut.",
  },
  {
    category: "Hausmeisterservice",
    name: "Mehmet A.",
    summary: "Kleinreparaturen und die regelmäßige Kontrolle des Gebäudes wurden zuverlässig übernommen.",
  },
  {
    category: "Entrümpelung",
    name: "Julia R.",
    summary: "Ein alter Schrank wurde problemlos abgebaut und abtransportiert.",
  },
  {
    category: "Malerarbeiten",
    name: "Daniel F.",
    summary: "Die Räume wurden vor den Malerarbeiten sorgfältig abgeklebt und geschützt. Boden und Türen blieben sauber.",
  },
  {
    category: "Kleinreparaturen",
    name: "Katharina S.",
    summary: "Ein beschädigter Türgriff wurde schnell repariert. Der Mitarbeiter erklärte kurz die durchgeführten Arbeiten.",
  },
  {
    category: "Entrümpelung",
    name: "Fatima N.",
    summary: "Bei einem kleineren Umbau wurde die Demontage und Entsorgung zuverlässig unterstützt.",
  },
  {
    category: "Zusammenarbeit",
    name: "Michael H.",
    summary: "Der vereinbarte Termin wurde pünktlich eingehalten und die benötigten Materialien waren direkt dabei.",
  },
  {
    category: "Malerarbeiten",
    name: "Elena P.",
    summary: "Die Farbwünsche wurden berücksichtigt und das Ergebnis entsprach der vorherigen Absprache.",
  },
  {
    category: "Hausmeisterservice",
    name: "Thomas K.",
    summary: "Ein Reparaturproblem im Treppenhaus wurde im Rahmen des Hausmeistereinsatzes schnell behoben.",
  },
  {
    category: "Arbeitsweise",
    name: "Amir D.",
    summary: "Der Arbeitsbereich wurde ordentlich hinterlassen und die Kommunikation war transparent.",
  },
  {
    category: "Gesamteindruck",
    name: "Laura V.",
    summary: "Die gebuchte Dienstleistung wurde zufriedenstellend ausgeführt. Eine erneute Beauftragung kommt infrage.",
  },
];

export default function ReviewCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".review-card");
    if (!track || !card) return;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 16),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  function updateActive() {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".review-card");
    if (!track || !card) return;
    const step = card.getBoundingClientRect().width + 16;
    setActive(Math.max(0, Math.min(reviews.length - 1, Math.round(track.scrollLeft / step))));
  }

  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <div className="eyebrow"><MessageSquareQuote size={14} /> Rückmeldungen aus Aufträgen</div>
          <h2 id="reviews-title">Gute Arbeit spricht sich<br /><em>herum.</em></h2>
          <p>Einblicke in Erfahrungen mit unseren Dienstleistungen.</p>
        </div>
        <div className="reviews-controls">
          <span className="reviews-position">{String(active + 1).padStart(2, "0")} <i>/ {String(reviews.length).padStart(2, "0")}</i></span>
          <button type="button" onClick={() => scroll(-1)} aria-label="Vorherige Kundenrückmeldung"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Nächste Kundenrückmeldung"><ArrowRight size={18} /></button>
        </div>
      </div>

      <div
        className="reviews-track"
        ref={trackRef}
        onScroll={updateActive}
        tabIndex={0}
        aria-label="Horizontal scrollbare Kundenrückmeldungen"
      >
        {reviews.map((review, index) => (
          <article className="review-card" key={review.name}>
            <div className="review-card-top">
              <span className="review-category">{review.category}</span>
              <span className="review-index">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <p>{review.summary}</p>
            <div className="review-card-footer">
              <span className="review-avatar" aria-hidden="true">{review.name.slice(0, 1)}</span>
              <span className="review-author">
                <strong>{review.name}</strong>
                <small>Pseudonym · Name geändert</small>
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="reviews-bottom">
        <p>Alle Namen sind Pseudonyme. Die Inhalte wurden auf Basis der bereitgestellten Rückmeldungen redaktionell gekürzt und zusammengefasst; sie sind keine wortgetreuen Zitate. Einzelne Sternebewertungen wurden nicht übermittelt und werden daher nicht angezeigt.</p>
        <span>Seitlich wischen oder mit den Pfeilen navigieren</span>
      </div>
    </section>
  );
}
