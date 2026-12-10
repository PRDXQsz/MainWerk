import {NextRequest,NextResponse} from "next/server";
import {adminToken,unauthorized} from "../_auth";

const FROM = "MainWerk <info@dienstleistungen-mainwerk.de>";
const REPLY_TO = "info@dienstleistungen-mainwerk.de";
const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(req: NextRequest) {
  try {
    const token = await adminToken(req);
    if (!token) return unauthorized();

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "E-Mail-Versand ist noch nicht konfiguriert." }, { status: 503 });

    const body = await req.json();
    const to = clean(body.to, 254);
    const subject = clean(body.subject, 200);
    const message = clean(body.message, 10000);
    if (!/^\S+@\S+\.\S+$/.test(to) || !subject || !message) {
      return NextResponse.json({ error: "Bitte Empfänger, Betreff und Nachricht prüfen." }, { status: 400 });
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [to], reply_to: REPLY_TO, subject, text: message }),
      cache: "no-store"
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Resend email failed", response.status, result);
      return NextResponse.json({ error: "E-Mail konnte nicht gesendet werden. Bitte prüfe die Resend-Konfiguration." }, { status: 502 });
    }
    return NextResponse.json({ ok: true, id: result.id });
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
}
