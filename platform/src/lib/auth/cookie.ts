// Shared by the proxy (which must stay light) and the session module.
const secure = process.env.NODE_ENV === "production";

/** `__Host-` cookies are only ever sent over HTTPS to this exact host. */
export const SESSION_COOKIE = secure ? "__Host-pm_session" : "pm_session";

export const SESSION_DAYS = 14;

export const sessionCookieOptions = {
  httpOnly: true,
  secure,
  sameSite: "lax",
  path: "/",
  maxAge: SESSION_DAYS * 24 * 60 * 60,
} as const;
