import { NextResponse, type NextRequest } from "next/server";

const locales = ["es", "en"];
const defaultLocale = "es";

// Elige el idioma según el navegador del visitante (encabezado Accept-Language).
function getLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  return preferred.find((lang) => locales.includes(lang)) ?? defaultLocale;
}

// Si la URL no tiene idioma (por ejemplo "/"), redirige a /es o /en.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // No pasa por acá para archivos internos de Next.js ni archivos con extensión (imágenes, favicon).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
