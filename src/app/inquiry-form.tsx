"use client";
import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

type Props = { services: string[] };
export default function InquiryForm({ services }: Props) {
  const [selectedService, setSelectedService] = useState("");
  const [prepared, setPrepared] = useState(false);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("leistung");
    if (requested && services.includes(requested)) setSelectedService(requested);
  }, [services]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const details = [
      "Leistung: " + values.get("service"),
      "Name: " + values.get("name"),
      "E-Mail: " + values.get("email"),
      "Telefon: " + (values.get("phone") || "nicht angegeben"),
      "Wunschzeitraum: " + (values.get("timeframe") || "nicht angegeben"),
      "",
      "Beschreibung:",
      String(values.get("message") || "")
    ].join("\n");
    window.location.href = "mailto:info@dienstleistungen-mainwerk.de?subject=" + encodeURIComponent("Terminanfrage: " + values.get("service")) + "&body=" + encodeURIComponent(details);
    setPrepared(true);
  }
  return <form className="inquiry-form" onSubmit={submit}>
    <div className="form-heading"><span>Schreib uns kurz</span><span className="required-note">* Pflichtfeld</span></div>
    <label className="field-label" htmlFor="service">Wobei können wir helfen? <b>*</b></label>
    <select id="service" name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required><option value="" disabled>Leistung auswählen</option>{services.map((service) => <option key={service} value={service}>{service}</option>)}</select>
    <div className="form-row"><div><label className="field-label" htmlFor="name">Dein Name <b>*</b></label><input id="name" name="name" autoComplete="name" placeholder="Vor- und Nachname" required /></div><div><label className="field-label" htmlFor="email">Deine E-Mail <b>*</b></label><input id="email" name="email" type="email" autoComplete="email" placeholder="name@beispiel.de" required /></div></div>
    <div className="form-row"><div><label className="field-label" htmlFor="phone">Telefon (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Für Rückfragen" /></div><div><label className="field-label" htmlFor="timeframe">Wunschzeitraum</label><input id="timeframe" name="timeframe" placeholder="z. B. im Laufe des Monats" /></div></div>
    <label className="field-label" htmlFor="message">Was ist zu tun? <b>*</b></label><textarea id="message" name="message" rows={4} placeholder="Ein paar Sätze zum Vorhaben und zum Ort reichen fürs Erste." required />
    <button className="btn form-submit" type="submit">E-Mail-Anfrage vorbereiten <ArrowRight size={16} aria-hidden="true" /></button>
    {prepared && <p className="form-status" role="status"><Check size={16} aria-hidden="true" /> Der Entwurf sollte sich in deinem E-Mail-Programm öffnen. Bitte sende ihn dort ab. Der Termin ist erst nach unserer Rückmeldung bestätigt.</p>}
    <p className="form-footnote">Deine Angaben werden nicht über diese Website übertragen. Die Anfrage wird in deinem E-Mail-Programm vorbereitet.</p>
  </form>;
}