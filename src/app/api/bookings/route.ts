import { NextRequest, NextResponse } from "next/server";

const services = [
  "Hausmeisterservice",
  "Montagearbeiten",
  "Kleinreparaturen",
  "Maler- & Ausbesserungsarbeiten",
  "Trockenbauarbeiten",
  "Entrümpelungen & Haushaltsauflösungen",
  "Sonstige Anfrage",
];
const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const FROM = "MainWerk <info@dienstleistungen-mainwerk.de>";
const REPLY_TO = "info@dienstleistungen-mainwerk.de";
const MAINWERK_INBOX =
  process.env.MAINWERK_NOTIFICATION_EMAIL || "info@dienstleistungen-mainwerk.de";

async function sendEmail(apiKey: string, to: string, subject: string, message: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: [to],
      reply_to: REPLY_TO,
      subject,
      text: message,
    }),
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error("Resend failed: " + response.status + " " + JSON.stringify(result));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (text(body.website, 200)) return NextResponse.json({ ok: true });
    if (body.consent !== "yes") {
      return NextResponse.json({ error: "Bitte bestätige die Datenschutzhinweise." }, { status: 400 });
    }

    const name = text(body.name, 100);
    const email = text(body.email, 254);
    const phone = text(body.phone, 40);
    const service = text(body.service, 100);
    const location = text(body.location, 120);
    const message = text(body.message, 3000);
    const date = text(body.preferred_date, 10);
    const time = text(body.preferred_time, 5);

    if (name.length < 2 || !/^\\S+@\\S+\\.\\S+$/.test(email) ||
        !services.includes(service) || message.length < 10) {
      return NextResponse.json({ error: "Bitte prüfe deine Angaben." }, { status: 400 });
    }
    if ((date && !/^\\d{4}-\\d{2}-\\d{2}$/.test(date)) ||
        (time && !/^\\d{2}:\\d{2}$/.test(time))) {
      return NextResponse.json({ error: "Bitte prüfe Wunschtag und Uhrzeit." }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) {
      return NextResponse.json({
        error: "Das Anfrageformular wird gerade eingerichtet. Bitte nutze vorübergehend die Kontaktseite.",
      }, { status: 503 });
    }

    const saved = await fetch(url + "/rest/v1/booking_requests", {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || null,
        service,
        location: location || null,
        preferred_date: date || null,
        preferred_time: time || null,
        message,
        status: "pending",
      }),
    });

    if (!saved.ok) {
      console.error("booking insert failed", saved.status, await saved.text());
      return NextResponse.json({
        error: "Deine Anfrage konnte gerade nicht gespeichert werden. Bitte versuche es später erneut.",
      }, { status: 502 });
    }

    // The request is already safely stored. Email failures must not make the customer
    // submit the form again and accidentally create a duplicate booking.
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is missing; booking emails were not sent.");
      return NextResponse.json({ ok: true, emailSent: false }, { status: 201 });
    }

    const details = [
      "Neue Anfrage über die MainWerk-Website",
      "",
      "Name: " + name,
      "E-Mail: " + email,
      "Telefon: " + (phone || "Nicht angegeben"),
      "Leistung: " + service,
      "Einsatzort: " + (location || "Nicht angegeben"),
      "Wunschtermin: " + (date || "Nicht angegeben"),
      "Wunschzeit: " + (time || "Nicht angegeben"),
      "",
      "Nachricht:",
      message,
    ].join("\\n");

    const customerMessage = [
      "Hallo " + name + ",",
      "",
      "vielen Dank für deine Anfrage bei MainWerk!",
      "Wir haben deine Nachricht erhalten und melden uns zeitnah bei dir, um alles Weitere zu besprechen.",
      "",
      "Deine Anfrage:",
      "Leistung: " + service,
      "Einsatzort: " + (location || "Nicht angegeben"),
      "Wunschtermin: " + (date || "Nicht angegeben"),
      "Wunschzeit: " + (time || "Nicht angegeben"),
      "",
      "Viele Grüße",
      "Dein MainWerk-Team",
      "info@dienstleistungen-mainwerk.de",
    ].join("\\n");

    const results = await Promise.allSettled([
      sendEmail(apiKey, email, "Wir haben deine Anfrage erhalten – MainWerk", customerMessage),
      sendEmail(apiKey, MAINWERK_INBOX, "Neue Anfrage über die Website – " + name, details),
    ]);
    results.forEach((result, index) => {
      if (result.status === "rejected") {
        console.error(index === 0 ? "Customer confirmation email failed" : "MainWerk notification email failed", result.reason);
      }
    });

    return NextResponse.json({
      ok: true,
      emailSent: results.every((result) => result.status === "fulfilled"),
    }, { status: 201 });
  } catch (error) {
    console.error("booking request failed", error);
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
}
