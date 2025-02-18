export const COOKIE_CONFIG = {
  maxAge: 60 * 60 * 24 * 7, // 1 week // Need to check the value
  path: "/",
  domain: process.env.NEXT_PUBLIC_APP_DOMAIN ?? "localhost",
  httpOnly: true,
  secure: true,
};
