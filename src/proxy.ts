import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, isNeutralPath, LOCALE_COOKIE, localePath, splitLocale } from "@/i18n/config";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/env";

const isDev = process.env.NODE_ENV === "development";

function contentSecurityPolicy(nonce: string) {
  const supabase = new URL(SUPABASE_URL).origin;
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data: ${supabase}`,
    "font-src 'self'",
    `connect-src 'self' ${supabase}${isDev ? " ws:" : ""}`,
    `frame-src 'self' ${supabase} https://www.rustenburg.gov.za https://rustenburg.gov.za`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(supabase.startsWith("https:") ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

export async function proxy(request: NextRequest) {
  const { locale, path } = splitLocale(request.nextUrl.pathname);
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  // Addresses from before the website had languages keep working: they open in the visitor's language.
  if (!locale && !isNeutralPath(request.nextUrl.pathname)) {
    const target = request.nextUrl.clone();
    target.pathname = localePath(isLocale(saved) ? saved : defaultLocale, request.nextUrl.pathname);
    const redirect = NextResponse.redirect(target, 307);
    redirect.headers.set("cache-control", "private, no-store");
    return redirect;
  }

  const nonce = btoa(crypto.randomUUID());
  const csp = contentSecurityPolicy(nonce);
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("content-security-policy", csp);
  headers.set("x-path", path);

  let response = NextResponse.next({ request: { headers } });

  if (request.nextUrl.pathname.startsWith("/admin")) {
    const supabase = createServerClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (items) => {
          for (const { name, value } of items) request.cookies.set(name, value);
          headers.set("cookie", request.cookies.toString());
          response = NextResponse.next({ request: { headers } });
          for (const { name, value, options } of items) response.cookies.set(name, value, options);
        },
      },
    });
    const { data } = await supabase.auth.getUser();
    // Pages check the role again on the server; this only keeps signed-out visitors away early.
    if (!data.user && request.nextUrl.pathname !== "/admin/login") {
      const login = request.nextUrl.clone();
      login.pathname = "/admin/login";
      login.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
      response = NextResponse.redirect(login);
    }
    response.headers.set("cache-control", "private, no-store");
  }

  // Remembers the language of the page that was opened. Only a visit counts: links that the browser loads ahead may
  // arrive after the visitor has chosen another language, and Next.js hides from this file which requests those are.
  if (locale && locale !== saved && request.headers.get("sec-fetch-mode") === "navigate" && !request.headers.get("sec-purpose")?.includes("prefetch")) {
    response.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 31_536_000, sameSite: "lax", secure: request.nextUrl.protocol === "https:" });
  }

  response.headers.set("content-security-policy", csp);
  return response;
}

export const config = {
  matcher: [{ source: "/((?!_next/static|_next/image|images/|favicon.ico|icon.png|robots.txt|sitemap.xml).*)" }],
};
