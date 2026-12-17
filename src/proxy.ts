import { hasLocale } from "next-intl";
import createMiddleware from "next-intl/middleware";
import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { LOCALE_COOKIE_NAME, routing } from "./i18n/routing";

/** Nonces and security headers cover dynamic pages and APIs; next-intl handles locale routes. */
const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  // Production rewrites can decode route parameters again. Validate both
  // forms before a literal percent reaches Next's dynamic route matcher.
  try { decodeURI(decodeURI(pathname)); } catch {
    return NextResponse.json({ message: "Malformed URL." }, { status: 400 });
  }

  const root = pathname === "/";
  const localized = /^\/(?:fr-CA|en-CA|cases)(?:\/|$)/.test(pathname);
  const savedLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  const pathLocale = routing.locales.find(value => pathname === `/${value}` || pathname.startsWith(`/${value}/`));
  const locale = pathLocale ?? ((root || localized) && hasLocale(routing.locales, savedLocale)
    ? savedLocale
    : routing.defaultLocale);
  const nonce = randomBytes(16).toString("base64");
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'", // Existing React style attributes need this; script execution requires a nonce.
    "img-src 'self' data: blob:", "font-src 'self'", "connect-src 'self'",
    "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
  ].join("; ");
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-aequitas-locale", locale);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);
  // Localized routes honor explicit URLs and choices saved by next-intl.
  if (localized) requestHeaders.delete("accept-language");
  // Rewrite the landing page so the public root continues to return 200.
  const response = root
    ? NextResponse.rewrite(new URL(`/${locale}${request.nextUrl.search}`, request.url), { request: { headers: requestHeaders } })
    : localized
      ? localize(new NextRequest(request, { headers: requestHeaders }))
      : NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Cache-Control", "private, no-store");
  if (/^\/(?:fr-CA|en-CA)\/auth\/recover\//.test(pathname)) response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|favicon.ico).*)"],
};
