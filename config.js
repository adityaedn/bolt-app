/*
 * Public configuration for the Bolt website.
 * Never place OAuth client secrets, database service keys, or personal tokens here.
 */
window.BOLT_CONFIG = {
  // Public Google OAuth Web Client ID (safe in client-side JS; uses in-memory token only).
  // Leave blank to stay in interactive preview mode.
  GOOGLE_CLIENT_ID: "",

  // Direct link to your latest Bolt Windows installer (GitHub Releases).
  DOWNLOAD_URL: "https://github.com/adityaedn/bolt-app/releases/latest/download/bolt.exe",

  // Optional custom deep link scheme opened by "Open in Bolt" on clip cards.
  APP_PROTOCOL: "bolt://clip/",
};
