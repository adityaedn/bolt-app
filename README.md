# Bolt Website

Minimal interactive 3D website for **Bolt** (*"As fast as a lightning bolt, as lightweight as a nutbolt."*).

## Features
- **3D Solar System centerpiece:** Only the sculpted lightning bolt at the center, orbited by all 8 procedurally textured planets (Mercury, Venus, Earth + Moon, Mars, asteroid belt, Jupiter + Great Red Spot, Saturn + Cassini rings, Uranus + tilted ring, Neptune).
- **Playful Thunderbolt flow:** Click the center lightning bolt to launch a branching thunderbolt through every planet and reveal **Download Bolt**. Click **Download Bolt** to trigger the download and fire a reverse thunderbolt that restores every planet.
- **Planet Themes:** Click any planet to switch the whole website to that planet's palette; use the `<Planet> · Reset` pill in the top bar to return to **Matte Black**.
- **My Clips & Backup Info:** Supports Google Sign-In (`drive.file` scope, in-memory token only) plus username & passcode sign-in flow, with the "Watch inside Bolt" gate and standalone `/backup.html`, `/privacy.html`, and `/terms.html` pages.
- **Security headers:** Includes `_headers` for Cloudflare Pages (strict CSP, HSTS, `nosniff`, `DENY` framing, `Referrer-Policy`, `Permissions-Policy`).

## Deploy to Cloudflare Pages (Free, HTTPS, 24/7)
1. Push the contents of `website/` to a GitHub repository (or upload directly in Cloudflare Pages → **Direct Upload**).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages**, connect the repo or drag-and-drop the `website/` folder.
3. No build command needed — set output directory to `/`.
4. You get a free permanent `https://<your-project>.pages.dev` URL with automatic HTTPS.

## Connect Real Google Sign-In & Download Link
Open `config.js` and fill in:
- `GOOGLE_CLIENT_ID`: Your Google Cloud OAuth **Web Application** Client ID (add your `https://<your-project>.pages.dev` origin under Authorized JavaScript Origins and request `openid email profile https://www.googleapis.com/auth/drive.file`).
- `DOWNLOAD_URL`: Your direct GitHub Releases URL for `BoltSetup.exe` (full installer with bundled FFmpeg).
- `MONETIZED_DOWNLOAD_URL`: Optional redirect link (leave blank for direct download).

> Note: Google Sign-In connects directly to each user's Google Drive with zero backend. Cross-device username + passcode accounts require a separate auth backend (such as Supabase Auth) if you want those logins synced across devices.
