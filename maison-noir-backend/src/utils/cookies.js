import { env } from "../config/env.js";

const baseOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/"
};

export function setSessionCookies(res, session) {
  const accessMaxAge = Math.max(1, session.expires_in || 3600) * 1000;
  res.cookie(env.ACCESS_COOKIE, session.access_token, { ...baseOptions, maxAge: accessMaxAge });
  res.cookie(env.REFRESH_COOKIE, session.refresh_token, {
    ...baseOptions,
    maxAge: 30 * 24 * 60 * 60 * 1000
  });
}

export function clearSessionCookies(res) {
  res.clearCookie(env.ACCESS_COOKIE, { ...baseOptions, maxAge: 0 });
  res.clearCookie(env.REFRESH_COOKIE, { ...baseOptions, maxAge: 0 });
}
