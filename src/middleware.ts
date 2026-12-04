import { NextRequest, NextResponse } from "next/server";
const routes: Record<string,string> = {
  "kontakt.dienstleistungen-mainwerk.de": "/kontakt",
  "ueber-uns.dienstleistungen-mainwerk.de": "/ueber-uns",
  "leistungen.dienstleistungen-mainwerk.de": "/leistungen",
  "buchen.dienstleistungen-mainwerk.de": "/buchen",
  "admin.dienstleistungen-mainwerk.de": "/admin",
};
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const base = routes[host];
  if (!base || request.nextUrl.pathname.startsWith("/api/") || request.nextUrl.pathname.startsWith("/_next/") || request.nextUrl.pathname.includes(".")) return NextResponse.next();
  if (request.nextUrl.pathname === "/") {
    const url = request.nextUrl.clone(); url.pathname = base; return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
