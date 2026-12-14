import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/cookie";

/**
 * Optimistic gate: without a session cookie, go straight to the sign-in page. The real check
 * (is the session valid, is the person still active) happens next to the data, in requireUser().
 * Paths here exclude the base path (/tre-g-jat); cloning nextUrl keeps it in the redirect.
 */
export function proxy(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();
  const { pathname, search } = request.nextUrl;
  const login = request.nextUrl.clone();
  login.pathname = "/login";
  login.search = "";
  if (pathname !== "/") login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

export const config = {
  // Matchers sit under the base path; "/" is listed on its own because the base path itself has no trailing slash.
  matcher: ["/", "/((?!login|api/cron|_next/static|_next/image|icon.svg|favicon.ico|robots.txt).*)"],
};
