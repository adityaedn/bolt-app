/*
 * Public configuration for the Bolt website.
 * Never place OAuth client secrets, database service keys, or personal tokens here.
 */
window.BOLT_CONFIG = {
  // Public Google OAuth Web Client ID (safe in client-side JS; uses in-memory token only).
  GOOGLE_CLIENT_ID: "1031986460485-t097qgvah49kdrkratrq23nc7vsa55lv.apps.googleusercontent.com",

  // Public Bolt Vault Worker URL (holds zero secrets in browser JS).
  VAULT_API_URL: "https://bolt-oauth.shadowexion.workers.dev",

  // Direct link to your latest Bolt Windows installer (GitHub Releases).
  DOWNLOAD_URL: "https://github.com/adityaedn/bolt-app/releases/latest/download/BoltSetup.exe",

  // Optional future download redirect URL (leave blank for direct download).
  MONETIZED_DOWNLOAD_URL: "",

  // Optional custom deep link scheme opened by "Open in Bolt" on clip cards.
  APP_PROTOCOL: "bolt://clip/",
};
