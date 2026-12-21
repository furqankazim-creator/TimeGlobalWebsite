// Same-origin requests work with Vite's proxy locally and the host proxy in production.
// Guard against accidentally baking a localhost VITE_API_URL into a production bundle.
const rawApiUrl = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");
const isLocalhostUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawApiUrl);
const isRunningLocally =
  typeof window !== "undefined" &&
  /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);

export const API_BASE =
  import.meta.env.PROD && isLocalhostUrl && !isRunningLocally ? "" : rawApiUrl;
