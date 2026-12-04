import { NextRequest, NextResponse } from "next/server";
const routes: Record<string,string> = {
  "kontakt.dienstleistungen-mainwerk.de": "/kontakt",
  "ueber-uns.dienstleistungen-mainwerk.de": "/ueber-uns",
  "leistungen.dienstleistungen-mainwerk.de": "/leistungen",
  "buchen.dienstleistungen-mainwerk.de": "/buchen",
  "buchungen.dienstleistungen-mainwerk.de": "/buchen",
  "admin.dienstleistungen-mainwerk.de": "/admin",
};
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const pathname = request.nextUrl.pathname;
  if ((host === "dienstleistungen-mainwerk.de" || host === "www.dienstleistungen-mainwerk.de") && pathname === "/buchungen") {
    const url = request.nextUrl.clone(); url.pathname = "/buchen"; return NextResponse.redirect(url, 308);
  }
  const base = routes[host];
  if (!base || pathname.startsWith("/api/") || pathname.startsWith("/_next/") || pathname.includes(".")) return NextResponse.next();
  if (pathname === "/") { const url = request.nextUrl.clone(); url.pathname = base; return NextResponse.rewrite(url); }
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
