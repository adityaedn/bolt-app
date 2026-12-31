(() => {
  "use strict";

  const CFG = window.BOLT_CONFIG || {
    GOOGLE_CLIENT_ID: "",
    DOWNLOAD_URL: "",
    APP_PROTOCOL: "bolt://clip/",
  };

  // ===========================================================================
  // Themes: Default Matte Black + 8 Planet Worlds
  // ===========================================================================
  const THEMES = {
    default: {
      name: "Matte Black",
      isDark: true,
      bg: "radial-gradient(circle at 50% 44%, #1a1816 0%, #0e0e10 52%, #08080a 100%)",
      flatBg: "#0c0c0e",
      surface: "rgba(22, 22, 25, 0.84)",
      surfaceSolid: "#17171a",
      fg: "#faf4ea",
      muted: "#9a928a",
      border: "rgba(250, 244, 234, 0.11)",
      accent: "#faf4ea",
      accentFg: "#111011",
      swatch: "#17171a",
      badgeDrive: "#d6b48c",
      orbitLine: "rgba(250, 244, 234, 0.11)",
      ghostLine: "rgba(250, 244, 234, 0.07)",
      asteroidCol: "rgba(218, 204, 186, 0.36)",
      boltFront: "#fff5e3",
      boltSide: "#d6994b",
      boltBack: "#7d5a34",
      boltGlowInner: "rgba(255, 214, 146, 0.45)",
      boltGlowOuter: "rgba(255, 152, 92, 0.14)",
      boltRim: [255, 242, 214],
      arcCore: "#fffdf6",
      arcGlow: "#ffcf70",
      restoreArcCore: "#f0fff8",
      restoreArcGlow: "#f5dec0",
      shadow: "0 24px 60px -28px rgba(0,0,0,0.72), 0 1px 0 rgba(255,255,255,0.06) inset",
      ambient: 0.24,
      starCol: "rgba(250, 242, 228, 0.55)",
      modalBg: "rgba(6, 6, 8, 0.62)",
    },
    mercury: {
      name: "Mercury",
      isDark: true,
      bg: "radial-gradient(circle at 50% 44%, #33302d 0%, #201e1c 54%, #141312 100%)",
      flatBg: "#1c1b19",
      surface: "rgba(42, 40, 37, 0.86)",
      surfaceSolid: "#2b2926",
      fg: "#f2eee8",
      muted: "#b2aba1",
      border: "rgba(242, 238, 232, 0.13)",
      accent: "#d6cfc4",
      accentFg: "#1b1917",
      swatch: "#b8b2a8",
      badgeDrive: "#8f897f",
      orbitLine: "rgba(220, 212, 200, 0.15)",
      ghostLine: "rgba(220, 212, 200, 0.08)",
      asteroidCol: "rgba(205, 198, 188, 0.42)",
      boltFront: "#ede8e0",
      boltSide: "#8c867e",
      boltBack: "#47433f",
      boltGlowInner: "rgba(226, 218, 206, 0.40)",
      boltGlowOuter: "rgba(176, 168, 158, 0.14)",
      boltRim: [242, 238, 232],
      arcCore: "#ffffff",
      arcGlow: "#d8d0c4",
      restoreArcCore: "#ffffff",
      restoreArcGlow: "#9de8cb",
      shadow: "0 24px 60px -28px rgba(0,0,0,0.70), 0 1px 0 rgba(255,255,255,0.06) inset",
      ambient: 0.30,
      starCol: "rgba(235, 228, 218, 0.48)",
      modalBg: "rgba(16, 15, 14, 0.60)",
    },
    venus: {
      name: "Venus",
      isDark: false,
      bg: "radial-gradient(circle at 50% 44%, #fffdf8 0%, #faf1df 48%, #ebd2ab 100%)",
      flatBg: "#f6ebd7",
      surface: "rgba(255, 251, 243, 0.88)",
      surfaceSolid: "#fffbf3",
      fg: "#281d13",
      muted: "#785e42",
      border: "rgba(40, 29, 19, 0.10)",
      accent: "#c98830",
      accentFg: "#fffaf0",
      swatch: "#e8c488",
      badgeDrive: "#b87624",
      orbitLine: "rgba(128, 86, 36, 0.17)",
      ghostLine: "rgba(128, 86, 36, 0.08)",
      asteroidCol: "rgba(138, 98, 52, 0.36)",
      boltFront: "#281d13",
      boltSide: "#d6973e",
      boltBack: "#543c24",
      boltGlowInner: "rgba(255, 206, 118, 0.48)",
      boltGlowOuter: "rgba(232, 168, 76, 0.18)",
      boltRim: [255, 232, 182],
      arcCore: "#fff9e8",
      arcGlow: "#e09226",
      restoreArcCore: "#f0fff8",
      restoreArcGlow: "#259f77",
      shadow: "0 24px 60px -28px rgba(48,34,24,0.22), 0 1px 0 rgba(255,255,255,0.9) inset",
      ambient: 0.44,
      starCol: "rgba(168, 116, 52, 0.22)",
      modalBg: "rgba(46, 32, 18, 0.34)",
    },
    earth: {
      name: "Earth",
      isDark: true,
      bg: "radial-gradient(circle at 50% 44%, #154063 0%, #0d263d 54%, #071626 100%)",
      flatBg: "#0b2236",
      surface: "rgba(19, 49, 74, 0.86)",
      surfaceSolid: "#14334d",
      fg: "#eff8fc",
      muted: "#99bfd4",
      border: "rgba(180, 228, 250, 0.15)",
      accent: "#3ac495",
      accentFg: "#052118",
      swatch: "#3c99dc",
      badgeDrive: "#3ac495",
      orbitLine: "rgba(130, 204, 244, 0.16)",
      ghostLine: "rgba(130, 204, 244, 0.08)",
      asteroidCol: "rgba(162, 214, 242, 0.34)",
      boltFront: "#e6f7ff",
      boltSide: "#3aa6dc",
      boltBack: "#1c5374",
      boltGlowInner: "rgba(116, 206, 255, 0.42)",
      boltGlowOuter: "rgba(58, 196, 149, 0.18)",
      boltRim: [190, 236, 255],
      arcCore: "#f0fbff",
      arcGlow: "#57ccff",
      restoreArcCore: "#effff8",
      restoreArcGlow: "#3ac495",
      shadow: "0 24px 60px -28px rgba(0,0,0,0.68), 0 1px 0 rgba(255,255,255,0.06) inset",
      ambient: 0.30,
      starCol: "rgba(210, 238, 255, 0.52)",
      modalBg: "rgba(5, 16, 28, 0.60)",
    },
    mars: {
      name: "Mars",
      isDark: true,
      bg: "radial-gradient(circle at 50% 44%, #592618 0%, #31140d 54%, #1a0b07 100%)",
      flatBg: "#2b120b",
      surface: "rgba(66, 29, 20, 0.86)",
      surfaceSolid: "#441f15",
      fg: "#fcefe4",
      muted: "#cfa38b",
      border: "rgba(255, 208, 180, 0.15)",
      accent: "#ec7446",
      accentFg: "#240b04",
      swatch: "#d95d39",
      badgeDrive: "#ec7446",
      orbitLine: "rgba(242, 162, 122, 0.16)",
      ghostLine: "rgba(242, 162, 122, 0.08)",
      asteroidCol: "rgba(228, 148, 112, 0.36)",
      boltFront: "#ffe6d4",
      boltSide: "#d9623b",
      boltBack: "#662818",
      boltGlowInner: "rgba(255, 144, 92, 0.44)",
      boltGlowOuter: "rgba(217, 93, 57, 0.18)",
      boltRim: [255, 210, 178],
      arcCore: "#fff5ec",
      arcGlow: "#ff8c57",
      restoreArcCore: "#fffbf0",
      restoreArcGlow: "#ffd166",
      shadow: "0 24px 60px -28px rgba(0,0,0,0.68), 0 1px 0 rgba(255,255,255,0.06) inset",
      ambient: 0.28,
      starCol: "rgba(255, 224, 198, 0.46)",
      modalBg: "rgba(22, 9, 6, 0.62)",
    },
    jupiter: {
      name: "Jupiter",
      isDark: false,
      bg: "radial-gradient(circle at 50% 44%, #fcf6ee 0%, #f1e0cc 48%, #d9b694 100%)",
      flatBg: "#eedcc7",
      surface: "rgba(253, 247, 238, 0.88)",
      surfaceSolid: "#fdf7ee",
      fg: "#2c1910",
      muted: "#7a523c",
      border: "rgba(44, 25, 16, 0.11)",
      accent: "#c85337",
      accentFg: "#fff7f0",
      swatch: "#c87248",
      badgeDrive: "#c85337",
      orbitLine: "rgba(128, 72, 42, 0.16)",
      ghostLine: "rgba(128, 72, 42, 0.08)",
      asteroidCol: "rgba(138, 86, 54, 0.36)",
      boltFront: "#382014",
      boltSide: "#c85d3c",
      boltBack: "#5e3120",
      boltGlowInner: "rgba(232, 138, 86, 0.42)",
      boltGlowOuter: "rgba(200, 83, 55, 0.16)",
      boltRim: [255, 222, 188],
      arcCore: "#fff9f0",
      arcGlow: "#d96438",
      restoreArcCore: "#f0fff8",
      restoreArcGlow: "#259f77",
      shadow: "0 24px 60px -28px rgba(48,34,24,0.22), 0 1px 0 rgba(255,255,255,0.9) inset",
      ambient: 0.46,
      starCol: "rgba(148, 88, 52, 0.20)",
      modalBg: "rgba(44, 24, 14, 0.36)",
    },
    saturn: {
      name: "Saturn",
      isDark: true,
      bg: "radial-gradient(circle at 50% 44%, #382e1d 0%, #201a11 54%, #120e09 100%)",
      flatBg: "#1d170f",
      surface: "rgba(46, 38, 25, 0.86)",
      surfaceSolid: "#302719",
      fg: "#fbf3e0",
      muted: "#c5b48e",
      border: "rgba(242, 214, 148, 0.16)",
      accent: "#e6c37a",
      accentFg: "#1f180b",
      swatch: "#e0bd74",
      badgeDrive: "#c9a152",
      orbitLine: "rgba(238, 206, 138, 0.17)",
      ghostLine: "rgba(238, 206, 138, 0.08)",
      asteroidCol: "rgba(232, 204, 144, 0.40)",
      boltFront: "#fff4d6",
      boltSide: "#c9a152",
      boltBack: "#634d24",
      boltGlowInner: "rgba(246, 212, 136, 0.46)",
      boltGlowOuter: "rgba(218, 178, 92, 0.18)",
      boltRim: [255, 238, 194],
      arcCore: "#fffdf4",
      arcGlow: "#f2c86b",
      restoreArcCore: "#f0fff8",
      restoreArcGlow: "#5cd6a5",
      shadow: "0 24px 60px -28px rgba(0,0,0,0.68), 0 1px 0 rgba(255,255,255,0.06) inset",
      ambient: 0.30,
      starCol: "rgba(255, 238, 196, 0.50)",
      modalBg: "rgba(14, 11, 6, 0.62)",
    },
    uranus: {
      name: "Uranus",
      isDark: false,
      bg: "radial-gradient(circle at 50% 44%, #f4fcfc 0%, #dff2f3 50%, #bae0e4 100%)",
      flatBg: "#daf0f1",
      surface: "rgba(246, 253, 253, 0.88)",
      surfaceSolid: "#f6fdfd",
      fg: "#102d33",
      muted: "#456f78",
      border: "rgba(16, 45, 51, 0.10)",
      accent: "#1896a3",
      accentFg: "#f4fcfd",
      swatch: "#7ed5db",
      badgeDrive: "#1896a3",
      orbitLine: "rgba(24, 128, 138, 0.16)",
      ghostLine: "rgba(24, 128, 138, 0.08)",
      asteroidCol: "rgba(42, 136, 146, 0.34)",
      boltFront: "#123840",
      boltSide: "#2cb2bf",
      boltBack: "#215962",
      boltGlowInner: "rgba(126, 226, 232, 0.48)",
      boltGlowOuter: "rgba(24, 150, 163, 0.16)",
      boltRim: [212, 250, 252],
      arcCore: "#f0ffff",
      arcGlow: "#18a8b5",
      restoreArcCore: "#f0fff8",
      restoreArcGlow: "#259f77",
      shadow: "0 24px 60px -28px rgba(18,54,60,0.22), 0 1px 0 rgba(255,255,255,0.9) inset",
      ambient: 0.46,
      starCol: "rgba(28, 124, 134, 0.20)",
      modalBg: "rgba(12, 36, 42, 0.34)",
    },
    neptune: {
      name: "Neptune",
      isDark: true,
      bg: "radial-gradient(circle at 50% 44%, #18367e 0%, #0d1d48 54%, #060e26 100%)",
      flatBg: "#0b193d",
      surface: "rgba(20, 42, 94, 0.86)",
      surfaceSolid: "#152b61",
      fg: "#eef3ff",
      muted: "#99b4f0",
      border: "rgba(176, 204, 255, 0.16)",
      accent: "#5b96ff",
      accentFg: "#06122e",
      swatch: "#3e72eb",
      badgeDrive: "#4f8cff",
      orbitLine: "rgba(130, 174, 255, 0.17)",
      ghostLine: "rgba(130, 174, 255, 0.08)",
      asteroidCol: "rgba(164, 198, 255, 0.36)",
      boltFront: "#e6eeff",
      boltSide: "#4a80ee",
      boltBack: "#1d3a82",
      boltGlowInner: "rgba(116, 166, 255, 0.48)",
      boltGlowOuter: "rgba(62, 114, 235, 0.20)",
      boltRim: [198, 222, 255],
      arcCore: "#f2f7ff",
      arcGlow: "#6ca6ff",
      restoreArcCore: "#f0fff8",
      restoreArcGlow: "#f5dec0",
      shadow: "0 24px 60px -28px rgba(0,0,0,0.70), 0 1px 0 rgba(255,255,255,0.06) inset",
      ambient: 0.30,
      starCol: "rgba(218, 232, 255, 0.56)",
      modalBg: "rgba(4, 10, 26, 0.62)",
    },
  };

  const CARD_GRADS = [
    "linear-gradient(135deg,#1d2432 0%,#c97a4b 55%,#f6d5a4 100%)",
    "linear-gradient(135deg,#2e3b4e 0%,#4f9da6 55%,#e8f1ec 100%)",
    "linear-gradient(135deg,#41202b 0%,#c85a53 55%,#f6c28b 100%)",
    "linear-gradient(135deg,#122238 0%,#3d6fb4 58%,#c4e0f9 100%)",
    "linear-gradient(135deg,#1c2a26 0%,#2f9e7a 58%,#e7f5ee 100%)",
    "linear-gradient(135deg,#292136 0%,#8365b8 58%,#f3d5d1 100%)",
  ];

  function getDownloadUrl() {
    const mon = (CFG.MONETIZED_DOWNLOAD_URL || "").trim();
    if (mon) return mon;
    return (CFG.DOWNLOAD_URL || "").trim();
  }

  // ===========================================================================
  // App State
  // ===========================================================================
  let themeKey = "default";
  let page = "home"; // "home" | "clips" | "backup"
  let user = null;   // { name, method: "google" | "passcode" }
  let accessToken = null; // In-memory only (never persisted to localStorage)
  let vaultToken = null;  // In-memory only for username/passcode thumbnail vault
  let clips = [];
  let clipBlobUrls = [];
  let clipsError = "";
  let clipsLoading = false;
  let authTab = "google";
  let passMode = "login"; // "login" | "register"
  let rafId = null;
  let resizeCleanup = null;
  let toastTimer = null;

  // Solar System Camera & Thunderbolt Sequence State
  // strikeState: "idle" | "charging" | "striking" | "revealed" | "restoring"
  let strikeState = "idle";
  let strikeTimer = 0;
  let strikeIdx = 0;
  let shakeMag = 0;
  let shockRings = [];   // { r, maxR, alpha, color }
  let lightningArcs = []; // { pts, forks, life, maxLife, core, glow }
  let particles = [];     // { x, y, vx, vy, r, color, life, maxLife, inward, tx, ty }
  let tiltX = 0.44;
  let yaw = 0.2;
  let targetTilt = 0.44;
  let targetYaw = 0.2;
  let dragging = false, lx = 0, ly = 0, downX = 0, downY = 0;
  let hoveredPlanet = null;
  let hoveredBolt = false;

  const appEl = document.getElementById("app");
  const modalRoot = document.getElementById("modalRoot");
  const toastEl = document.getElementById("toast");

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;",
    }[ch]));
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function applyThemeVars() {
    const m = THEMES[themeKey];
    const r = document.documentElement.style;
    r.setProperty("--bg", m.bg);
    r.setProperty("--flat-bg", m.flatBg);
    r.setProperty("--surface", m.surface);
    r.setProperty("--surface-solid", m.surfaceSolid);
    r.setProperty("--fg", m.fg);
    r.setProperty("--muted", m.muted);
    r.setProperty("--border", m.border);
    r.setProperty("--accent", m.accent);
    r.setProperty("--accent-fg", m.accentFg);
    r.setProperty("--swatch", m.swatch);
    r.setProperty("--badge-drive", m.badgeDrive);
    r.setProperty("--shadow", m.shadow);
    r.setProperty("--modal-bg", m.modalBg);
  }

  function setTheme(id) {
    if (!THEMES[id]) return;
    themeKey = id;
    applyThemeVars();
    if (page === "home") {
      // Update header pill & hint cleanly without interrupting the 3D loop!
      const header = appEl.querySelector(".site-header");
      if (header) header.outerHTML = renderHeaderHtml();
      bindHeaderEvents();
    } else {
      render();
    }
  }

  // ===========================================================================
  // Deterministic Procedural Planet Textures
  // ===========================================================================
  function hash2(x, y, seed) {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }
  function smoothNoise(x, y, periodX, seed) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const x0 = ((xi % periodX) + periodX) % periodX;
    const x1 = (x0 + 1) % periodX;
    const a = hash2(x0, yi, seed), b = hash2(x1, yi, seed);
    const c = hash2(x0, yi + 1, seed), d = hash2(x1, yi + 1, seed);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  function fbm(x, y, periodX, seed, oct = 4) {
    let val = 0, amp = 0.5, freq = 1, p = periodX;
    for (let i = 0; i < oct; i++) {
      val += amp * smoothNoise(x * freq, y * freq, p, seed + i * 19);
      freq *= 2; p *= 2; amp *= 0.5;
    }
    return val;
  }
  function clampByte(n) { return Math.max(0, Math.min(255, n | 0)); }
  function mix(a, b, t) {
    t = Math.max(0, Math.min(1, t));
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }

  function bakePlanetTexture(kind) {
    const w = 180, h = 90;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(w, h);
    const d = img.data;

    const craters = [];
    if (kind === "mercury" || kind === "moon") {
      const seed = kind === "mercury" ? 5 : 41;
      for (let i = 0; i < 28; i++) {
        craters.push({ u: hash2(i, 1, seed), v: 0.12 + hash2(i, 2, seed) * 0.76, r: 0.025 + hash2(i, 3, seed) * 0.055 });
      }
    }

    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      const lat = Math.abs(v - 0.5) * 2;
      for (let x = 0; x < w; x++) {
        const u = x / w;
        let col = [180, 180, 180];
        if (kind === "mercury") {
          const n = fbm(u * 8, v * 4, 8, 1, 4);
          col = mix([112, 108, 104], [198, 191, 182], n);
          for (const cr of craters) {
            let du = Math.abs(u - cr.u); if (du > 0.5) du = 1 - du;
            const dist = Math.hypot(du * 1.8, v - cr.v);
            if (dist < cr.r) col = mix(col, [78, 74, 72], 0.45 * (1 - dist / cr.r));
            else if (dist < cr.r * 1.25) col = mix(col, [224, 218, 208], 0.35);
          }
        } else if (kind === "moon") {
          const n = fbm(u * 6, v * 3, 6, 77, 4);
          const mare = fbm(u * 3, v * 1.5, 3, 88, 3);
          col = mix([155, 152, 146], [228, 224, 216], n);
          if (mare > 0.56) col = mix(col, [104, 102, 100], 0.55);
          for (const cr of craters) {
            let du = Math.abs(u - cr.u); if (du > 0.5) du = 1 - du;
            const dist = Math.hypot(du * 1.8, v - cr.v);
            if (dist < cr.r) col = mix(col, [86, 84, 82], 0.42);
          }
        } else if (kind === "venus") {
          const swirl = fbm(u * 6, v * 5, 6, 12, 4) * 0.22;
          const band = Math.sin((v + swirl) * Math.PI * 7) * 0.5 + 0.5;
          const fine = fbm(u * 10 + swirl * 3, v * 6, 10, 15, 3);
          col = mix([210, 158, 96], [248, 226, 184], band * 0.65 + fine * 0.35);
          col = mix(col, [186, 128, 74], Math.pow(fine, 2) * 0.32);
        } else if (kind === "earth") {
          const cont = fbm(u * 5, v * 2.5, 5, 29, 5);
          const detail = fbm(u * 12, v * 6, 12, 33, 3);
          if (cont < 0.49) {
            col = mix([22, 68, 138], [38, 112, 184], cont / 0.49);
            if (cont > 0.45) col = mix(col, [66, 158, 204], (cont - 0.45) / 0.04);
          } else {
            const hLand = (cont - 0.49) / 0.51;
            col = mix([46, 128, 78], [88, 162, 86], detail);
            if (lat < 0.38 && detail > 0.46) col = mix(col, [208, 182, 122], (detail - 0.46) * 1.9);
            if (hLand > 0.36) col = mix(col, [126, 116, 104], (hLand - 0.36) * 1.6);
          }
          if (lat + (detail - 0.5) * 0.14 > 0.80) col = [242, 246, 252];
          const cloud = fbm(u * 7 + 0.4, v * 4, 7, 45, 4);
          if (cloud > 0.57) col = mix(col, [252, 253, 255], Math.min(0.82, (cloud - 0.57) * 3.1));
        } else if (kind === "mars") {
          const n = fbm(u * 6, v * 3, 6, 51, 5);
          const rock = fbm(u * 12, v * 6, 12, 57, 3);
          col = mix([146, 58, 36], [220, 118, 68], n);
          if (rock > 0.62) col = mix(col, [96, 44, 34], 0.45);
          if (n > 0.66) col = mix(col, [238, 174, 126], 0.45);
          if (lat + (rock - 0.5) * 0.10 > 0.85) col = [244, 236, 228];
        } else if (kind === "jupiter") {
          const turb = fbm(u * 8, v * 6, 8, 64, 4) * 0.08;
          const yT = v + turb;
          const band = Math.sin(yT * Math.PI * 12);
          const band2 = Math.cos(yT * Math.PI * 22);
          col = mix([168, 112, 74], [242, 224, 194], band * 0.5 + 0.5);
          col = mix(col, [212, 162, 116], (band2 * 0.5 + 0.5) * 0.45);
          if (Math.abs(v - 0.42) < 0.055 || Math.abs(v - 0.58) < 0.05) col = mix(col, [132, 82, 54], 0.48);
          if (lat > 0.72) col = mix(col, [126, 114, 102], (lat - 0.72) * 2.2);
          let du = Math.abs(u - 0.34); if (du > 0.5) du = 1 - du;
          const spotD = Math.hypot(du / 0.095, (v - 0.63) / 0.068);
          if (spotD < 1.0) col = mix([198, 76, 52], [234, 146, 102], spotD * 0.65 + Math.sin(spotD * 8) * 0.15);
        } else if (kind === "saturn") {
          const turb = fbm(u * 6, v * 5, 6, 91, 3) * 0.03;
          const b1 = Math.sin((v + turb) * Math.PI * 14) * 0.5 + 0.5;
          const b2 = Math.sin((v + turb) * Math.PI * 7) * 0.5 + 0.5;
          col = mix([196, 166, 112], [246, 228, 184], b1 * 0.55 + b2 * 0.45);
          if (lat > 0.76) col = mix(col, [154, 144, 118], (lat - 0.76) * 2.0);
        } else if (kind === "uranus") {
          const n = fbm(u * 5, v * 3, 5, 103, 3);
          const band = Math.sin(v * Math.PI * 5) * 0.5 + 0.5;
          col = mix([126, 212, 218], [198, 240, 242], band * 0.5 + n * 0.5);
        } else if (kind === "neptune") {
          const turb = fbm(u * 8, v * 4, 8, 121, 4);
          const band = Math.sin((v + turb * 0.05) * Math.PI * 9) * 0.5 + 0.5;
          col = mix([28, 62, 166], [68, 128, 232], band * 0.65 + turb * 0.35);
          const streak = fbm(u * 10, v * 12, 10, 129, 3);
          if (streak > 0.68 && lat < 0.68) col = mix(col, [216, 236, 255], 0.55);
        }
        const idx = (y * w + x) * 4;
        d[idx] = clampByte(col[0]);
        d[idx + 1] = clampByte(col[1]);
        d[idx + 2] = clampByte(col[2]);
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  const PLANETS = [
    { id: "mercury", name: "Mercury", orbit: 1.12, size: 10.0, speed: 0.72, spin: 0.35, tilt: 0.03, angle: 0.8,  inc: 0.06, atmo: null, spark: "#cfc9be", vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "venus",   name: "Venus",   orbit: 1.50, size: 15.8, speed: 0.54, spin:-0.20, tilt: 0.05, angle: 2.3,  inc:-0.04, atmo: "rgba(255,212,148,0.40)", spark: "#f4cf8d", vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "earth",   name: "Earth",   orbit: 1.98, size: 17.6, speed: 0.43, spin: 0.90, tilt: 0.41, angle: 4.1,  inc: 0.02, atmo: "rgba(84,174,255,0.52)", spark: "#5cc4ff", hasMoon: true, vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "mars",    name: "Mars",    orbit: 2.44, size: 13.0, speed: 0.35, spin: 0.85, tilt: 0.44, angle: 5.4,  inc:-0.03, atmo: "rgba(232,126,82,0.34)", spark: "#ec784a", vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "jupiter", name: "Jupiter", orbit: 3.16, size: 31.5, speed: 0.21, spin: 1.50, tilt: 0.06, angle: 1.6,  inc: 0.02, atmo: "rgba(234,196,154,0.28)", spark: "#e39f68", vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "saturn",  name: "Saturn",  orbit: 3.92, size: 26.0, speed: 0.155,spin: 1.35, tilt: 0.46, angle: 3.2,  inc:-0.05, atmo: "rgba(246,222,168,0.28)", spark: "#edd08e", hasRings: true, vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "uranus",  name: "Uranus",  orbit: 4.56, size: 18.5, speed: 0.112,spin:-1.00, tilt: 1.12, angle: 5.8,  inc: 0.04, atmo: "rgba(156,238,242,0.36)", spark: "#8ce8ed", thinRing: true, vis: 1, visTarget: 1, visVel: 0, flash: 0 },
    { id: "neptune", name: "Neptune", orbit: 5.08, size: 18.0, speed: 0.086,spin: 1.05, tilt: 0.49, angle: 0.35, inc:-0.03, atmo: "rgba(82,138,255,0.45)", spark: "#629dff", vis: 1, visTarget: 1, visVel: 0, flash: 0 },
  ];

  const TEX = {};
  PLANETS.forEach((p) => { TEX[p.id] = bakePlanetTexture(p.id); });
  TEX.moon = bakePlanetTexture("moon");

  const ASTEROIDS = Array.from({ length: 95 }, (_, i) => ({
    r: 2.66 + hash2(i, 1, 7) * 0.24,
    a: (i / 95) * Math.PI * 2 + hash2(i, 2, 7) * 0.4,
    y: (hash2(i, 3, 7) - 0.5) * 0.09,
    s: 0.8 + hash2(i, 4, 7) * 1.4,
  }));
  const STARS = Array.from({ length: 75 }, (_, i) => ({
    x: hash2(i, 1, 31),
    y: hash2(i, 2, 31),
    r: 0.6 + hash2(i, 3, 31) * 1.3,
    tw: hash2(i, 4, 31) * Math.PI * 2,
  }));

  // ===========================================================================
  // 3D Bolt Math & Rendering
  // ===========================================================================
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function cross(a, b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }
  function dot(a, b) { return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; }
  function rotY(p, a) { const c = Math.cos(a), s = Math.sin(a); return [p[0]*c+p[2]*s, p[1], -p[0]*s+p[2]*c]; }
  function rotX(p, a) { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1]*c-p[2]*s, p[1]*s+p[2]*c]; }
  function hexRgb(h) { h = h.replace("#", ""); return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)]; }

  function makeBoltFaces(scale, depth) {
    const raw = [
      [ 0.24, -1.24],
      [-0.78,  0.10],
      [-0.10,  0.10],
      [-0.28,  1.24],
      [ 0.78, -0.16],
      [ 0.12, -0.16],
    ].map(([x, y]) => [x * scale, y * scale]);
    const h = depth / 2;
    const f = raw.map(([x, y]) => [x, y, h]);
    const b = raw.map(([x, y]) => [x, y, -h]);
    const faces = [{ pts: f, role: "front" }, { pts: b.slice().reverse(), role: "back" }];
    for (let i = 0; i < raw.length; i++) {
      const j = (i + 1) % raw.length;
      faces.push({ pts: [f[i], b[i], b[j], f[j]], role: "side" });
    }
    return faces;
  }

  function spawnArc(x0, y0, x1, y1, core, glow) {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const segs = Math.max(8, Math.floor(dist / 22));
    const nx = -(y1 - y0) / (dist || 1);
    const ny = (x1 - x0) / (dist || 1);
    const pts = [[x0, y0]];
    const forks = [];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const env = Math.sin(t * Math.PI);
      const jitter = (Math.random() - 0.5) * 34 * env;
      const px = x0 + (x1 - x0) * t + nx * jitter;
      const py = y0 + (y1 - y0) * t + ny * jitter;
      pts.push([px, py]);
      if (Math.random() < 0.34 && env > 0.3) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        const fl = 18 + Math.random() * 26;
        const fx = px + nx * dir * fl + (x1 - x0) / (dist || 1) * (10 + Math.random() * 14);
        const fy = py + ny * dir * fl + (y1 - y0) / (dist || 1) * (10 + Math.random() * 14);
        const mx = (px + fx) / 2 + (Math.random() - 0.5) * 14;
        const my = (py + fy) / 2 + (Math.random() - 0.5) * 14;
        forks.push([[px, py], [mx, my], [fx, fy]]);
      }
    }
    pts.push([x1, y1]);
    lightningArcs.push({ pts, forks, life: 0.34, maxLife: 0.34, core, glow });
  }

  function spawnBurst(tx, ty, color, inward) {
    for (let i = 0; i < 18; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 48 + Math.random() * 150;
      if (inward) {
        const d = 34 + Math.random() * 48;
        particles.push({
          x: tx + Math.cos(a) * d,
          y: ty + Math.sin(a) * d,
          vx: -Math.cos(a) * d * 2.8,
          vy: -Math.sin(a) * d * 2.8,
          r: 1.6 + Math.random() * 2.8,
          color,
          life: 0.38 + Math.random() * 0.16,
          maxLife: 0.52,
        });
      } else {
        particles.push({
          x: tx,
          y: ty,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          r: 1.8 + Math.random() * 3.0,
          color: i % 3 === 0 ? "#ffffff" : color,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.80,
        });
      }
    }
  }

  function syncHeroStateUi() {
    const wrap = document.getElementById("downloadRevealWrap");
    const hint = document.getElementById("heroHint");
    const s1 = document.getElementById("guideStep1");
    const s2 = document.getElementById("guideStep2");
    const s3 = document.getElementById("guideStep3");
    if (wrap) {
      const show = strikeState === "revealed";
      wrap.classList.toggle("shown-btn", show);
      wrap.classList.toggle("hidden-btn", !show);
    }
    if (s1 && s2 && s3) {
      s1.classList.toggle("active", strikeState === "idle");
      s1.classList.toggle("done", strikeState !== "idle");
      s2.classList.toggle("active", strikeState === "charging" || strikeState === "striking");
      s2.classList.toggle("done", strikeState === "revealed" || strikeState === "restoring");
      s3.classList.toggle("active", strikeState === "revealed" || strikeState === "restoring");
    }
    if (hint) {
      hint.textContent =
        strikeState === "idle"
          ? "Tap the floating Bolt above (or Step 1 below) to unlock Download · Click any planet for its theme"
          : strikeState === "charging" || strikeState === "striking"
          ? "Launching thunderbolt across the solar system..."
          : strikeState === "revealed"
          ? "Tap Download Bolt above — the thunderbolt restores every planet!"
          : "Restoring the solar system...";
    }
  }

  function triggerThunderboltStrike() {
    if (strikeState !== "idle") return;
    strikeState = "charging";
    strikeTimer = 0;
    strikeIdx = 0;
    shakeMag = 4;
    const m = THEMES[themeKey];
    shockRings.push({ r: 16, maxR: 130, alpha: 0.72, color: m.arcGlow });
    syncHeroStateUi();
  }

  function triggerDownloadAndRestore() {
    if (strikeState !== "revealed") return;
    const dlUrl = getDownloadUrl();
    if (dlUrl) {
      const a = document.createElement("a");
      a.href = dlUrl;
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("Downloading Bolt — restoring planets!");
    } else {
      showToast("Download ready soon — restoring planets!");
    }
    strikeState = "restoring";
    strikeTimer = 0;
    strikeIdx = PLANETS.length - 1;
    shakeMag = 3;
    const m = THEMES[themeKey];
    shockRings.push({ r: 18, maxR: 160, alpha: 0.65, color: m.restoreArcGlow });
    spawnBurst(boltHit.cx || window.innerWidth * 0.5, boltHit.cy || 260, m.restoreArcGlow, false);
    spawnBurst(boltHit.cx || window.innerWidth * 0.5, boltHit.cy || 260, m.arcCore, false);
    syncHeroStateUi();
  }

  // Draw one richly textured planet with dynamic terminator facing the Bolt
  function drawPlanetSphere(ctx, sx, sy, sr, texCanvas, spinPhase, ldx, ldy, atmo, tilt, isDark, flash) {
    if (sr < 0.8) return;
    ctx.save();
    ctx.translate(sx, sy);

    if (atmo) {
      const halo = ctx.createRadialGradient(0, 0, sr * 0.85, 0, 0, sr * 1.48);
      halo.addColorStop(0, atmo);
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, sr * 1.48, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!isDark) {
      ctx.fillStyle = "rgba(48,32,20,0.13)";
      ctx.beginPath();
      ctx.arc(-ldx / (Math.hypot(ldx, ldy) || 1) * sr * 0.18, sr * 0.16, sr * 0.99, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, sr, 0, Math.PI * 2);
    ctx.clip();
    ctx.rotate(tilt * 0.35);
    const drawW = sr * 4.0, drawH = sr * 2.04;
    const offsetX = -(((spinPhase % 1) + 1) % 1) * (drawW / 2);
    ctx.drawImage(texCanvas, offsetX - sr, -sr * 1.02, drawW / 2, drawH);
    ctx.drawImage(texCanvas, offsetX + drawW / 2 - sr, -sr * 1.02, drawW / 2, drawH);
    ctx.drawImage(texCanvas, offsetX - drawW / 2 - sr, -sr * 1.02, drawW / 2, drawH);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, sr + 0.4, 0, Math.PI * 2);
    ctx.clip();
    const ll = Math.hypot(ldx, ldy) || 1;
    const lx2 = ldx / ll, ly2 = ldy / ll;
    const sunGrad = ctx.createRadialGradient(lx2 * sr * 0.56, ly2 * sr * 0.52, sr * 0.05, lx2 * sr * 0.25, ly2 * sr * 0.25, sr * 1.32);
    sunGrad.addColorStop(0, "rgba(255,244,218,0.34)");
    sunGrad.addColorStop(0.55, "rgba(255,244,218,0)");
    sunGrad.addColorStop(1, isDark ? "rgba(6,7,14,0.82)" : "rgba(34,26,28,0.50)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(-sr - 2, -sr - 2, sr * 2 + 4, sr * 2 + 4);

    const limb = ctx.createRadialGradient(0, 0, sr * 0.62, 0, 0, sr * 1.02);
    limb.addColorStop(0, "rgba(0,0,0,0)");
    limb.addColorStop(1, isDark ? "rgba(0,0,0,0.45)" : "rgba(28,20,18,0.22)");
    ctx.fillStyle = limb;
    ctx.fillRect(-sr - 2, -sr - 2, sr * 2 + 4, sr * 2 + 4);

    if (flash > 0.02) {
      ctx.fillStyle = `rgba(255,252,236,${Math.min(1, flash)})`;
      ctx.fillRect(-sr - 2, -sr - 2, sr * 2 + 4, sr * 2 + 4);
    }
    ctx.restore();
    ctx.restore();
  }

  function drawPlanetRingHalf(ctx, sx, sy, sr, tilt, half, isThin, isDark) {
    if (sr < 0.8) return;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(tilt);
    const startA = half === "back" ? Math.PI : 0;
    const endA = half === "back" ? Math.PI * 2 : Math.PI;
    const bands = isThin
      ? [[1.62, 1.8, isDark ? "rgba(182,238,242,0.42)" : "rgba(84,162,172,0.40)"]]
      : [
          [1.34, 2.5, "rgba(182,158,126,0.46)"],
          [1.56, 3.8, "rgba(238,214,172,0.78)"],
          [1.82, 2.1, "rgba(218,192,150,0.68)"],
          [1.96, 1.1, "rgba(40,32,26,0.16)"],
          [2.12, 2.6, "rgba(202,178,142,0.58)"],
        ];
    for (const [mult, wMult, col] of bands) {
      ctx.beginPath();
      ctx.ellipse(0, 0, sr * mult, sr * mult * 0.30, 0, startA, endA);
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(1, sr * 0.048 * wMult);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCentralBolt(ctx, cx, cy, scale, t, m) {
    const chargeBoost = strikeState === "charging" ? 1.24 + Math.sin(t * 60) * 0.08 : hoveredBolt && strikeState === "idle" ? 1.10 : 1.0;
    const bob = Math.sin(t * 1.45) * 0.055;
    const boltRy = t * (strikeState === "charging" ? 3.2 : 0.62) + yaw * 0.35;
    const boltRx = Math.sin(t * 0.7) * 0.08 - 0.04;
    const faces = makeBoltFaces(0.62 * chargeBoost, 0.22 * chargeBoost);

    const glowScale = strikeState === "charging" || strikeState === "striking" ? 1.55 : strikeState === "revealed" ? 1.32 : hoveredBolt ? 1.22 : 1.0;
    const gOuter = ctx.createRadialGradient(cx, cy, 8, cx, cy, 130 * scale * glowScale);
    gOuter.addColorStop(0, strikeState === "charging" ? "rgba(255,252,232,0.88)" : m.boltGlowInner);
    gOuter.addColorStop(0.45, m.boltGlowOuter);
    gOuter.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gOuter;
    ctx.beginPath();
    ctx.arc(cx, cy, 130 * scale * glowScale, 0, Math.PI * 2);
    ctx.fill();

    const light = norm([-0.45, -0.75, 0.85]);
    const rimDir = norm([0.65, 0.3, -0.5]);
    const fov = 420 * scale;

    const list = faces.map((f) => {
      const tp = f.pts.map((p) => rotX(rotY([p[0], p[1] + bob, p[2]], boltRy), boltRx));
      const nRaw = norm(cross(sub(tp[1], tp[0]), sub(tp[2], tp[0])));
      const n = nRaw[2] < 0 ? [-nRaw[0], -nRaw[1], -nRaw[2]] : nRaw;
      const avgZ = tp.reduce((s, p) => s + p[2], 0) / tp.length;
      const screen = tp.map((p) => {
        const k = fov / Math.max(0.6, 4.4 - p[2]);
        return [cx + p[0] * k, cy + p[1] * k];
      });
      const base = f.role === "front" ? m.boltFront : f.role === "side" ? m.boltSide : m.boltBack;
      const [r, g, b] = hexRgb(base);
      const diff = Math.max(0, dot(n, light)) * 0.56;
      const hv = norm(add(light, [0, 0, 1]));
      const spec = Math.pow(Math.max(0, dot(n, hv)), 22) * (strikeState === "charging" ? 0.9 : 0.45);
      const rim = Math.pow(Math.max(0, 1 - Math.abs(n[2])), 2.2) * Math.max(0, dot(n, rimDir) + 0.5) * 0.35;
      return {
        screen,
        avgZ,
        fill: `rgb(${clampByte(r*(m.ambient+diff)+255*spec+m.boltRim[0]*rim)},${clampByte(g*(m.ambient+diff)+248*spec+m.boltRim[1]*rim)},${clampByte(b*(m.ambient+diff)+232*spec+m.boltRim[2]*rim)})`,
      };
    }).sort((a, b) => a.avgZ - b.avgZ);

    for (const item of list) {
      ctx.beginPath();
      ctx.moveTo(item.screen[0][0], item.screen[0][1]);
      for (let i = 1; i < item.screen.length; i++) ctx.lineTo(item.screen[i][0], item.screen[i][1]);
      ctx.closePath();
      ctx.fillStyle = item.fill;
      ctx.fill();
      ctx.strokeStyle = m.isDark ? "rgba(255,244,218,0.45)" : "rgba(255,220,165,0.48)";
      ctx.lineWidth = hoveredBolt || strikeState === "charging" ? 1.3 : 0.85;
      ctx.stroke();
    }
  }

  // ===========================================================================
  // Main 3D Solar Loop
  // ===========================================================================
  function startSolarSystem() {
    const canvas = document.getElementById("solarCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let screenPlanets = [];
    let boltHit = { cx: 0, cy: 0, r: 52 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    resizeCleanup = () => window.removeEventListener("resize", resize);

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lx = e.clientX; ly = e.clientY;
      downX = e.clientX; downY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      if (dragging) {
        targetYaw += (e.clientX - lx) * 0.008;
        targetTilt = Math.max(0.14, Math.min(1.08, targetTilt + (e.clientY - ly) * 0.006));
        lx = e.clientX; ly = e.clientY;
      }
      hoveredBolt = Math.hypot(px - boltHit.cx, py - boltHit.cy) <= boltHit.r;
      hoveredPlanet = null;
      if (!hoveredBolt) {
        for (let i = screenPlanets.length - 1; i >= 0; i--) {
          const sp = screenPlanets[i];
          if (sp.vis > 0.25 && Math.hypot(px - sp.sx, py - sp.sy) <= sp.sr + 12) {
            hoveredPlanet = sp;
            break;
          }
        }
      }
      canvas.style.cursor = (hoveredBolt && strikeState === "idle") || hoveredPlanet ? "pointer" : dragging ? "grabbing" : "grab";
    });
    canvas.addEventListener("pointerup", (e) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      dragging = false;
      if (moved < 6) {
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left, py = e.clientY - rect.top;
        if (Math.hypot(px - boltHit.cx, py - boltHit.cy) <= boltHit.r && strikeState === "idle") {
          triggerThunderboltStrike();
          return;
        }
        for (let i = screenPlanets.length - 1; i >= 0; i--) {
          const sp = screenPlanets[i];
          if (sp.vis > 0.25 && Math.hypot(px - sp.sx, py - sp.sy) <= sp.sr + 12) {
            const targetPl = PLANETS.find((p) => p.id === sp.id);
            if (targetPl) {
              targetPl.flash = 0.85;
              targetPl.visVel = 2.4;
              spawnBurst(sp.sx, sp.sy, targetPl.spark, false);
              shockRings.push({ r: sp.sr * 0.6, maxR: sp.sr + 38, alpha: 0.65, color: targetPl.spark, x: sp.sx, y: sp.sy });
            }
            setTheme(sp.id);
            showToast(`${sp.name} theme active`);
            return;
          }
        }
      }
    });
    canvas.addEventListener("pointercancel", () => { dragging = false; });

    let t = 0;
    let lastNow = performance.now();
    let idlePulseAt = 0;
    let idleSparkAt = 0;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;
    canvas.addEventListener("pointermove", (e) => {
      if (dragging) return;
      const rect = canvas.getBoundingClientRect();
      hoverOffsetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.14;
      hoverOffsetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.08;
    });
    canvas.addEventListener("pointerleave", () => { hoverOffsetX = 0; hoverOffsetY = 0; hoveredBolt = false; hoveredPlanet = null; });

    const loop = (now) => {
      if (page !== "home") { window.removeEventListener("resize", resize); return; }
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;
      t += dt * 0.85;
      const m = THEMES[themeKey];
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      tiltX += (targetTilt + hoverOffsetY - tiltX) * 0.08;
      yaw += (targetYaw + hoverOffsetX - yaw) * 0.08;
      if (!dragging) targetYaw += dt * 0.032;

      // Playful idle pulse ring + occasional mini sparks around the center Bolt so visitors see it's clickable
      if (strikeState === "idle") {
        idlePulseAt += dt;
        idleSparkAt += dt;
        if (idlePulseAt >= 2.2) {
          idlePulseAt = 0;
          shockRings.push({ r: 22, maxR: 112, alpha: 0.42, color: m.arcGlow });
        }
        if (idleSparkAt >= 0.9) {
          idleSparkAt = 0;
          const ang = Math.random() * Math.PI * 2;
          const dist = 24 + Math.random() * 20;
          const spx = cx + Math.cos(ang) * dist;
          const spy = cy + Math.sin(ang) * dist;
          particles.push({
            x: spx,
            y: spy,
            vx: Math.cos(ang) * (24 + Math.random() * 34),
            vy: Math.sin(ang) * (24 + Math.random() * 34),
            r: 1.5 + Math.random() * 1.4,
            color: m.arcCore,
            life: 0.35 + Math.random() * 0.25,
            maxLife: 0.60,
          });
        }
      }

      shakeMag = Math.max(0, shakeMag - dt * 18);
      const sxShake = shakeMag > 0.1 ? (Math.random() - 0.5) * shakeMag * 2 : 0;
      const syShake = shakeMag > 0.1 ? (Math.random() - 0.5) * shakeMag * 2 : 0;

      const cx = w * 0.5 + sxShake;
      const cy = (h < 540 ? h * 0.43 : h * 0.44) + syShake;
      const maxOrbitPx = Math.min(w * 0.48, h * 0.60, 560);
      const unit = maxOrbitPx / 5.25;
      const boltScale = Math.max(0.80, Math.min(1.42, maxOrbitPx / 335));
      const persp = 920;
      boltHit = { cx, cy, r: 78 * boltScale };

      const project = (x3, y3, z3) => {
        const p1 = rotY([x3, y3, z3], yaw);
        const p2 = rotX(p1, tiltX);
        const k = persp / (persp - p2[2]);
        return { x: cx + p2[0] * k, y: cy + p2[1] * k, z: p2[2], k };
      };

      // Update Thunderbolt State Machine
      const planetPosMap = {};
      for (const pl of PLANETS) {
        const a = pl.angle + t * pl.speed;
        const r = pl.orbit * unit;
        const x3 = Math.cos(a) * r;
        const y3 = Math.sin(a) * r * Math.sin(pl.inc);
        const z3 = Math.sin(a) * r;
        const pt = project(x3, y3, z3);
        planetPosMap[pl.id] = { x3, y3, z3, pt };
      }

      if (strikeState === "charging") {
        strikeTimer += dt;
        if (strikeTimer >= 0.18) {
          strikeState = "striking";
          strikeTimer = 0.13; // strike Mercury right away
        }
      } else if (strikeState === "striking") {
        strikeTimer += dt;
        if (strikeTimer >= 0.125 && strikeIdx < PLANETS.length) {
          strikeTimer = 0;
          const pl = PLANETS[strikeIdx++];
          const pos = planetPosMap[pl.id].pt;
          spawnArc(cx, cy, pos.x, pos.y, m.arcCore, m.arcGlow);
          spawnBurst(pos.x, pos.y, pl.spark, false);
          shockRings.push({ r: 6, maxR: 48 * boltScale, alpha: 0.72, color: m.arcGlow, x: pos.x, y: pos.y });
          pl.flash = 1.0;
          pl.visTarget = 0;
          pl.visVel = 4.2; // crisp pop before vanishing
          shakeMag = 6.5;
          if (strikeIdx >= PLANETS.length) {
            setTimeout(() => {
              if (strikeState === "striking") {
                strikeState = "revealed";
                shockRings.push({ r: 18, maxR: 190, alpha: 0.65, color: m.arcGlow });
                syncHeroStateUi();
              }
            }, 300);
          }
        }
      } else if (strikeState === "restoring") {
        strikeTimer += dt;
        if (strikeTimer >= 0.115 && strikeIdx >= 0) {
          strikeTimer = 0;
          const pl = PLANETS[strikeIdx--];
          const pos = planetPosMap[pl.id].pt;
          spawnArc(cx, cy, pos.x, pos.y, m.restoreArcCore, m.restoreArcGlow);
          spawnBurst(pos.x, pos.y, pl.spark, true);
          shockRings.push({ r: 44 * boltScale, maxR: 8, alpha: 0.70, color: m.restoreArcGlow, x: pos.x, y: pos.y });
          pl.visTarget = 1;
          pl.vis = 0.08;
          pl.visVel = 8.4; // bouncy overshoot back in!
          pl.flash = 0.9;
          shakeMag = 3.2;
          if (strikeIdx < 0) {
            setTimeout(() => {
              if (strikeState === "restoring") {
                strikeState = "idle";
                syncHeroStateUi();
              }
            }, 300);
          }
        }
      }

      // Spring-update planet visibility & hit flash
      for (const pl of PLANETS) {
        const force = (pl.visTarget - pl.vis) * 42;
        pl.visVel = (pl.visVel + force * dt) * Math.pow(0.08, dt);
        pl.vis += pl.visVel * dt;
        if (pl.visTarget === 0 && pl.vis < 0.01) { pl.vis = 0; pl.visVel = 0; }
        pl.flash = Math.max(0, pl.flash - dt * 3.4);
      }

      // Ambient stars
      for (const st of STARS) {
        ctx.save();
        ctx.globalAlpha = 0.45 + 0.55 * Math.sin(t * 1.4 + st.tw);
        ctx.fillStyle = m.starCol;
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Orbit rings (faint ghost trace when struck)
      for (const pl of PLANETS) {
        ctx.beginPath();
        const steps = 84;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const r = pl.orbit * unit;
          const pt = project(Math.cos(a) * r, Math.sin(a) * r * Math.sin(pl.inc), Math.sin(a) * r);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = pl.vis > 0.15 ? m.orbitLine : m.ghostLine;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Shock rings
      for (let i = shockRings.length - 1; i >= 0; i--) {
        const sr = shockRings[i];
        sr.r += (sr.maxR - sr.r) * dt * 8.5;
        sr.alpha -= dt * 1.9;
        if (sr.alpha <= 0.01) { shockRings.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = sr.alpha;
        ctx.strokeStyle = sr.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sr.x ?? cx, sr.y ?? cy, Math.max(1, sr.r), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Depth-sorted entities
      const items = [];
      const asteroidVis = strikeState === "revealed" ? 0.18 : 1;
      for (const ast of ASTEROIDS) {
        const a = ast.a + t * 0.04;
        const r = ast.r * unit;
        const pt = project(Math.cos(a) * r, ast.y * unit, Math.sin(a) * r);
        items.push({ z: pt.z, kind: "ast", x: pt.x, y: pt.y, s: ast.s * pt.k, alpha: asteroidVis });
      }
      items.push({ z: 0, kind: "bolt" });

      screenPlanets = [];
      for (const pl of PLANETS) {
        const { x3, y3, z3, pt } = planetPosMap[pl.id];
        const sr = Math.max(0, pl.size * pt.k * Math.max(0.75, boltScale) * pl.vis);
        const ldx = cx - pt.x, ldy = cy - pt.y;
        const spinPhase = t * pl.spin * 0.08 + pl.angle;
        if (sr > 0.5) {
          items.push({ z: pt.z, kind: "planet", pl, sx: pt.x, sy: pt.y, sr, spinPhase, ldx, ldy });
          screenPlanets.push({ id: pl.id, name: pl.name, sx: pt.x, sy: pt.y, sr, z: pt.z, vis: pl.vis });
        }
        if (pl.hasMoon && sr > 1.2) {
          const ma = t * 1.9 + pl.angle;
          const mr = pl.size * 2.15 * (unit / 80 + 0.35);
          const mpt = project(x3 + Math.cos(ma) * mr, y3 + Math.sin(ma) * mr * 0.25, z3 + Math.sin(ma) * mr);
          items.push({ z: mpt.z, kind: "moon", sx: mpt.x, sy: mpt.y, sr: 4.6 * mpt.k * Math.max(0.85, boltScale) * Math.min(1, pl.vis), spinPhase: t * 0.06, ldx: cx - mpt.x, ldy: cy - mpt.y });
        }
      }

      items.sort((a, b) => a.z - b.z);
      for (const it of items) {
        if (it.kind === "ast") {
          ctx.save();
          ctx.globalAlpha = it.alpha;
          ctx.fillStyle = m.asteroidCol;
          ctx.beginPath();
          ctx.arc(it.x, it.y, it.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (it.kind === "bolt") {
          drawCentralBolt(ctx, cx, cy, boltScale, t, m);
        } else if (it.kind === "moon") {
          drawPlanetSphere(ctx, it.sx, it.sy, it.sr, TEX.moon, it.spinPhase, it.ldx, it.ldy, null, 0, m.isDark, 0);
        } else if (it.kind === "planet") {
          const { pl, sx, sy, sr, spinPhase, ldx, ldy } = it;
          if (themeKey === pl.id || (hoveredPlanet && hoveredPlanet.id === pl.id)) {
            ctx.save();
            ctx.strokeStyle = themeKey === pl.id ? m.accent : m.fg;
            ctx.globalAlpha = themeKey === pl.id ? 0.65 : 0.32;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(sx, sy, sr + 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          if (pl.hasRings || pl.thinRing) drawPlanetRingHalf(ctx, sx, sy, sr, pl.tilt * 0.55, "back", !!pl.thinRing, m.isDark);
          drawPlanetSphere(ctx, sx, sy, sr, TEX[pl.id], spinPhase, ldx, ldy, pl.atmo, pl.tilt, m.isDark, pl.flash);
          if (pl.hasRings || pl.thinRing) drawPlanetRingHalf(ctx, sx, sy, sr, pl.tilt * 0.55, "front", !!pl.thinRing, m.isDark);
        }
      }
      screenPlanets.sort((a, b) => a.z - b.z);

      // Electric Thunderbolt Arcs
      for (let i = lightningArcs.length - 1; i >= 0; i--) {
        const arc = lightningArcs[i];
        arc.life -= dt;
        if (arc.life <= 0) { lightningArcs.splice(i, 1); continue; }
        const a = Math.min(1, arc.life / arc.maxLife);
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const drawPath = (pts) => {
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let j = 1; j < pts.length; j++) ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        };
        ctx.globalAlpha = a * 0.72;
        ctx.strokeStyle = arc.glow;
        ctx.lineWidth = 8.5 * a;
        drawPath(arc.pts);
        ctx.globalAlpha = a;
        ctx.strokeStyle = arc.core;
        ctx.lineWidth = 2.6 * a;
        drawPath(arc.pts);
        ctx.lineWidth = 1.6 * a;
        for (const fk of arc.forks) {
          ctx.strokeStyle = arc.glow;
          drawPath(fk);
        }
        ctx.restore();
      }

      // Sparks & restoration particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life -= dt;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Hover label or playful idle pointer beacon above the center Bolt
      const bobY = Math.sin(t * 3.1) * 4.5;
      const hoverTag = hoveredPlanet
        ? { text: themeKey === hoveredPlanet.id ? `${hoveredPlanet.name} · Active` : `${hoveredPlanet.name} — Click for theme`, x: hoveredPlanet.sx, y: hoveredPlanet.sy - hoveredPlanet.sr - 28, arrow: false }
        : strikeState === "idle"
        ? { text: hoveredBolt ? "Click now to launch!" : "Click Bolt to unlock Download", x: cx, y: cy - 72 * boltScale + bobY, arrow: true }
        : null;

      if (hoverTag) {
        ctx.save();
        ctx.font = "600 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        const tw = ctx.measureText(hoverTag.text).width;
        const bx = hoverTag.x - tw / 2 - 14;
        const by = hoverTag.y - 14;
        ctx.fillStyle = hoverTag.arrow && !hoveredPlanet ? m.accent : m.surfaceSolid;
        ctx.strokeStyle = hoverTag.arrow && !hoveredPlanet ? m.accent : m.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, tw + 28, 28, 14);
        ctx.fill();
        ctx.stroke();
        if (hoverTag.arrow) {
          ctx.beginPath();
          ctx.moveTo(hoverTag.x - 6, by + 27);
          ctx.lineTo(hoverTag.x + 6, by + 27);
          ctx.lineTo(hoverTag.x, by + 35);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = hoverTag.arrow && !hoveredPlanet ? m.accentFg : m.fg;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(hoverTag.text, hoverTag.x, hoverTag.y);
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
  }

  // ===========================================================================
  // Real Google Sign-In & Drive Folder Reader (in-memory token only)
  // ===========================================================================
  function startGoogleSignIn() {
    if (!CFG.GOOGLE_CLIENT_ID || !window.google?.accounts?.oauth2) {
      showToast("Google sign-in is unavailable right now — please refresh.");
      return;
    }
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: CFG.GOOGLE_CLIENT_ID,
      scope: "openid email profile https://www.googleapis.com/auth/drive.file",
      callback: async (resp) => {
        if (resp.error || !resp.access_token) {
          showToast("Google sign-in cancelled");
          return;
        }
        accessToken = resp.access_token;
        vaultToken = null;
        try {
          const profRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          if (!profRes.ok) throw new Error("userinfo failed");
          const prof = await profRes.json();
          user = { name: prof.name || prof.email || "Bolt User", method: "google" };
          page = "clips";
          closeModal();
          await loadDriveClips();
          render();
        } catch {
          accessToken = null;
          clips = [];
          clipsError = "Could not connect to your Google account right now.";
          showToast("Could not load Drive clips");
          render();
        }
      },
    });
    tokenClient.requestAccessToken({ prompt: "consent" });
  }

  function clearClipBlobs() {
    while (clipBlobUrls.length > 0) {
      try { URL.revokeObjectURL(clipBlobUrls.pop()); } catch {}
    }
  }

  async function fetchDriveThumbBlob(fileId) {
    if (!accessToken || !fileId) return "";
    try {
      const r = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!r.ok) return "";
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      clipBlobUrls.push(url);
      return url;
    } catch {
      return "";
    }
  }

  async function fetchVaultThumbBlob(clipId) {
    if (!vaultToken || !clipId || !CFG.VAULT_API_URL) return "";
    try {
      const r = await fetch(`${CFG.VAULT_API_URL}/api/thumb/${encodeURIComponent(clipId)}`, {
        headers: { Authorization: `Bearer ${vaultToken}` },
      });
      if (!r.ok) return "";
      const blob = await r.blob();
      const url = URL.createObjectURL(blob);
      clipBlobUrls.push(url);
      return url;
    } catch {
      return "";
    }
  }

  async function loadVaultClips() {
    clearClipBlobs();
    if (!vaultToken || !CFG.VAULT_API_URL) {
      clips = [];
      clipsError = "Sign in with your username and passcode to view your clip thumbnails.";
      return;
    }
    clipsLoading = true;
    clipsError = "";
    render();
    try {
      const res = await fetch(`${CFG.VAULT_API_URL}/api/clips`, {
        headers: { Authorization: `Bearer ${vaultToken}` },
      });
      if (res.status === 401 || res.status === 403) {
        vaultToken = null;
        clips = [];
        clipsError = "Your session expired. Sign in again to view your thumbnails.";
        showToast("Please sign in again");
        return;
      }
      if (!res.ok) {
        clips = [];
        clipsError = "Could not load your clip thumbnails right now. Please try again.";
        return;
      }
      const data = await res.json();
      const items = Array.isArray(data.clips) ? data.clips : [];
      clips = await Promise.all(
        items.map(async (c, idx) => {
          const thumbUrl = c.has_thumb ? await fetchVaultThumbBlob(c.id) : "";
          return {
            id: c.id,
            title: c.title || "Clip",
            dur: c.dur || "Clip",
            date: c.created_at ? new Date(c.created_at).toLocaleDateString() : "",
            backed: false,
            vault: true,
            thumbUrl,
            grad: CARD_GRADS[idx % CARD_GRADS.length],
          };
        })
      );
    } catch {
      clips = [];
      clipsError = "Could not reach the Bolt vault right now. Check your connection and try again.";
    } finally {
      clipsLoading = false;
    }
  }

  async function loadDriveClips() {
    clearClipBlobs();
    if (!accessToken) {
      clips = [];
      clipsError = "Sign in with Google to load your Drive clips.";
      return;
    }
    clipsLoading = true;
    clipsError = "";
    render();
    try {
      const q = encodeURIComponent("trashed = false and (mimeType contains 'video/' or mimeType contains 'image/')");
      const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType,createdTime,size,thumbnailLink,appProperties)&orderBy=createdTime desc&pageSize=100`;
      const res = await fetch(url, { headers: { Authorization: `Bearer ${accessToken}` } });
      if (res.status === 401 || res.status === 403) {
        accessToken = null;
        clips = [];
        clipsError = "Your Google session expired. Sign in again to view your clips.";
        showToast("Please sign in with Google again");
        return;
      }
      if (!res.ok) {
        clips = [];
        clipsError = "Could not load your Google Drive clips right now. Please try again.";
        showToast("Could not load Drive clips");
        return;
      }
      const data = await res.json();
      const files = Array.isArray(data.files) ? data.files : [];
      const thumbByBoltId = new Map();
      const videoFiles = [];
      for (const f of files) {
        const mime = f.mimeType || "";
        const isThumb = f.appProperties?.kind === "thumb" || mime.startsWith("image/");
        if (isThumb) {
          if (f.appProperties?.bolt_id) {
            thumbByBoltId.set(f.appProperties.bolt_id, f.id);
          }
        } else if (mime.startsWith("video/")) {
          videoFiles.push(f);
        }
      }
      // Show only lightweight clip metadata + private thumbnail JPEGs (zero video downloads).
      clips = await Promise.all(
        videoFiles.map(async (f, idx) => {
          const boltId = f.appProperties?.bolt_id || f.id;
          const thumbFileId = thumbByBoltId.get(boltId) || "";
          const blobThumb = thumbFileId ? await fetchDriveThumbBlob(thumbFileId) : "";
          return {
            id: boltId,
            title: f.appProperties?.title || f.name.replace(/\.[^/.]+$/, ""),
            dur: f.appProperties?.duration || "Clip",
            date: f.createdTime ? new Date(f.createdTime).toLocaleDateString() : "",
            backed: true,
            thumbUrl: blobThumb || f.thumbnailLink || "",
            grad: CARD_GRADS[idx % CARD_GRADS.length],
          };
        })
      );
    } catch {
      clips = [];
      clipsError = "Could not reach Google Drive right now. Check your connection and try again.";
      showToast("Could not load Drive clips");
    } finally {
      clipsLoading = false;
    }
  }

  // ===========================================================================
  // Modals (No inline JS handlers — strict CSP safe!)
  // ===========================================================================
  function openModal(html, onBind) {
    modalRoot.innerHTML = html;
    modalRoot.classList.add("open");
    modalRoot.onclick = (e) => { if (e.target === modalRoot) closeModal(); };
    if (onBind) onBind(modalRoot);
  }
  function closeModal() {
    modalRoot.classList.remove("open");
    modalRoot.innerHTML = "";
  }

  function openAuth(defaultTab = "google") {
    authTab = defaultTab;
    const paint = () => {
      openModal(`
        <div class="modal-card">
          <div class="modal-head">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="brand-badge">
                <svg width="16" height="18" viewBox="0 0 14 16" fill="none"><path d="M8.5 1L2 9h4.6L5.5 15 12 7H7.4L8.5 1z" fill="currentColor"/></svg>
              </span>
              <div>
                <h3>Sign in to Bolt</h3>
                <p>Only your clips appear inside.</p>
              </div>
            </div>
            <button class="close-btn" data-close>×</button>
          </div>
          <div class="seg-switch">
            <button data-tab="google" class="${authTab === "google" ? "active" : ""}">Google</button>
            <button data-tab="passcode" class="${authTab === "passcode" ? "active" : ""}">Passcode</button>
          </div>
          ${authTab === "google" ? `
            <button class="matte-btn btn-primary" data-google style="width:100%;display:flex;align-items:center;justify-content:center;gap:9px;">
              <svg width="15" height="15" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>
              Continue with Google
            </button>
            <div class="note-box">
              <span>Links your personal Bolt Clips folder on Drive.</span>
              <button data-info title="How Drive backup works">i</button>
            </div>
          ` : `
            <div class="seg-switch" style="margin-bottom:4px;">
              <button data-pmode="login" class="${passMode === "login" ? "active" : ""}">Sign in</button>
              <button data-pmode="register" class="${passMode === "register" ? "active" : ""}">Create account</button>
            </div>
            <form data-pass-form style="display:flex;flex-direction:column;gap:12px;">
              <input class="field" name="username" type="text" placeholder="Username" required minlength="2" maxlength="24" autocomplete="username" />
              <input class="field" name="passcode" type="password" placeholder="Passcode (min 4 chars)" required minlength="4" maxlength="128" autocomplete="${passMode === "register" ? "new-password" : "current-password"}" />
              <div data-pass-err style="display:none;color:#ff7b7b;font-size:12px;line-height:1.4;"></div>
              <button class="matte-btn btn-primary" type="submit" style="width:100%;">${passMode === "register" ? "Create & Enter My Clips" : "Enter My Clips"}</button>
            </form>
            <div class="note-box">
              <span>Shows only your own clip thumbnails and names. Videos stay privately on your PC.</span>
            </div>
          `}
        </div>
      `, (root) => {
        root.querySelector("[data-close]")?.addEventListener("click", closeModal);
        root.querySelectorAll("[data-tab]").forEach((b) => {
          b.addEventListener("click", () => { authTab = b.dataset.tab; paint(); });
        });
        root.querySelectorAll("[data-pmode]").forEach((b) => {
          b.addEventListener("click", () => { passMode = b.dataset.pmode; paint(); });
        });
        root.querySelector("[data-google]")?.addEventListener("click", startGoogleSignIn);
        root.querySelector("[data-info]")?.addEventListener("click", () => { page = "backup"; closeModal(); render(); });
        root.querySelector("[data-pass-form]")?.addEventListener("submit", async (e) => {
          e.preventDefault();
          const errEl = root.querySelector("[data-pass-err]");
          const submitBtn = root.querySelector('button[type="submit"]');
          const username = e.target.username.value.trim();
          const password = e.target.passcode.value;
          if (!CFG.VAULT_API_URL) {
            if (errEl) { errEl.textContent = "Account service is unavailable right now."; errEl.style.display = "block"; }
            return;
          }
          if (errEl) errEl.style.display = "none";
          if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = passMode === "register" ? "Creating..." : "Signing in..."; }
          try {
            const ep = passMode === "register" ? "/api/auth/register" : "/api/auth/login";
            const res = await fetch(`${CFG.VAULT_API_URL}${ep}`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ username, password }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.token) {
              const msg = data.error === "vault_kv_not_bound"
                ? "Thumbnail vault setup is finishing — check back in a moment."
                : (data.error || "Could not sign in. Check your username and passcode.");
              if (errEl) { errEl.textContent = msg; errEl.style.display = "block"; }
              if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = passMode === "register" ? "Create & Enter My Clips" : "Enter My Clips"; }
              return;
            }
            accessToken = null;
            vaultToken = data.token;
            user = { name: data.user?.username || username, method: "passcode" };
            page = "clips";
            closeModal();
            await loadVaultClips();
            render();
          } catch {
            if (errEl) { errEl.textContent = "Could not reach the Bolt vault right now. Please try again."; errEl.style.display = "block"; }
            if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = passMode === "register" ? "Create & Enter My Clips" : "Enter My Clips"; }
          }
        });
      });
    };
    paint();
  }

  function openPlayGate(clipId) {
    const c = clips.find((x) => x.id === clipId) || clips[0];
    if (!c) return;
    openModal(`
      <div class="modal-card wide">
        <div class="modal-head">
          <div>
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.dur)} · ${escapeHtml(c.date)}</p>
          </div>
          <button class="close-btn" data-close>×</button>
        </div>
        <div class="gate-banner" style="background:${escapeHtml(c.grad)};">
          <div class="play-bubble">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4.5 2.5L13 8l-8.5 5.5v-11z" fill="white"/></svg>
          </div>
          <strong style="font-size:15px;">Watch inside Bolt</strong>
          <span style="font-size:12.5px;opacity:0.9;max-width:300px;">Download Bolt and sign in with the same account to play this clip.</span>
        </div>
        <div class="gate-actions">
          <button class="matte-btn btn-primary" data-dl>Download Bolt</button>
          <button class="matte-btn btn-secondary" data-open style="justify-content:center;">Open in Bolt</button>
        </div>
      </div>
    `, (root) => {
      root.querySelector("[data-close]")?.addEventListener("click", closeModal);
      root.querySelector("[data-dl]")?.addEventListener("click", () => {
        const dlUrl = getDownloadUrl();
        if (dlUrl) {
          window.open(dlUrl, "_blank", "noopener,noreferrer");
        } else {
          showToast("Installer link coming soon");
        }
        closeModal();
      });
      root.querySelector("[data-open]")?.addEventListener("click", () => {
        window.location.href = `${CFG.APP_PROTOCOL}${encodeURIComponent(c.id)}`;
        closeModal();
      });
    });
  }

  function openRestoreModal() {
    const backed = clips.filter((c) => c.backed);
    openModal(`
      <div class="modal-card">
        <div class="modal-head">
          <div>
            <h3>${backed.length} clips saved on Drive</h3>
            <p>Restore recordings missing on your PC</p>
          </div>
          <button class="close-btn" data-close>×</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;max-height:200px;overflow-y:auto;">
          ${backed.map((c) => `
            <div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:16px;background:var(--flat-bg);border:1px solid var(--border);">
              <div style="width:44px;height:28px;border-radius:9px;flex-shrink:0;background:${escapeHtml(c.grad)};"></div>
              <div style="min-width:0;flex:1;">
                <div style="font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(c.title)}</div>
                <div style="font-size:11.5px;color:var(--muted);">${escapeHtml(c.dur)}</div>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="gate-actions">
          <button class="matte-btn btn-primary" data-restore>Restore inside Bolt</button>
          <button class="matte-btn btn-ghost" data-close2>Not now</button>
        </div>
      </div>
    `, (root) => {
      root.querySelector("[data-close]")?.addEventListener("click", closeModal);
      root.querySelector("[data-close2]")?.addEventListener("click", closeModal);
      root.querySelector("[data-restore]")?.addEventListener("click", () => {
        showToast("Open Bolt and sign in with Google to restore");
        closeModal();
      });
    });
  }

  // ===========================================================================
  // Render Pages
  // ===========================================================================
  function renderHeaderHtml() {
    const m = THEMES[themeKey];
    return `
      <header class="site-header">
        <button class="matte-btn brand-btn" data-nav="home">
          <span class="brand-badge">
            <svg width="16" height="18" viewBox="0 0 14 16" fill="none"><path d="M8.5 1L2 9h4.6L5.5 15 12 7H7.4L8.5 1z" fill="currentColor"/></svg>
          </span>
          <span>Bolt</span>
        </button>

        <nav class="nav-pill" aria-label="Main navigation">
          <button class="matte-btn nav-tab ${page === "home" ? "active" : ""}" data-nav="home">Home</button>
          <button class="matte-btn nav-tab ${page === "clips" ? "active" : ""}" data-nav="clips">My Clips</button>
          <button class="matte-btn nav-tab ${page === "backup" ? "active" : ""}" data-nav="backup">Backup</button>
        </nav>

        <div class="header-actions">
          ${themeKey !== "default" ? `
            <button class="matte-btn pill-surface" data-reset-theme>
              <span class="swatch-dot"></span>
              <span>${escapeHtml(m.name)}</span>
              <span class="muted-txt">· Reset</span>
            </button>
          ` : ""}
          ${user ? `
            <button class="matte-btn pill-surface" data-signout>${escapeHtml(user.name)} · Out</button>
          ` : `
            <button class="matte-btn pill-surface" data-signin>Sign in</button>
          `}
        </div>
      </header>
    `;
  }

  function bindHeaderEvents() {
    appEl.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => { page = btn.dataset.nav; render(); });
    });
    appEl.querySelector("[data-reset-theme]")?.addEventListener("click", () => setTheme("default"));
    appEl.querySelector("[data-signin]")?.addEventListener("click", () => openAuth("google"));
    appEl.querySelector("[data-signout]")?.addEventListener("click", () => {
      if (vaultToken && CFG.VAULT_API_URL) {
        const tok = vaultToken;
        fetch(`${CFG.VAULT_API_URL}/api/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${tok}` },
        }).catch(() => {});
      }
      clearClipBlobs();
      user = null;
      accessToken = null;
      vaultToken = null;
      clips = [];
      clipsError = "";
      page = "home";
      render();
    });
  }

  function renderHomeHtml() {
    const showDl = strikeState === "revealed";
    return `
      <section class="hero-stage">
        <canvas id="solarCanvas" class="solar-canvas"></canvas>
        <div class="hero-overlay">
          <div id="downloadRevealWrap" class="download-reveal-wrap ${showDl ? "shown-btn" : "hidden-btn"}">
            <button class="matte-btn download-bolt-btn" data-download-restore>
              <svg width="16" height="18" viewBox="0 0 14 16" fill="none"><path d="M8.5 1L2 9h4.6L5.5 15 12 7H7.4L8.5 1z" fill="currentColor"/></svg>
              <span>Download Bolt</span>
            </button>
          </div>
          <h1 class="hero-title">Bolt</h1>
          <p class="hero-slogan">As fast as a lightning bolt, as lightweight as a nutbolt.</p>
          <div class="hero-ctas">
            <button class="matte-btn btn-secondary" data-auth-google>
              <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>
              <span>Continue with Google</span>
            </button>
            <button class="matte-btn btn-ghost" data-auth-pass>Passcode</button>
            <button class="matte-btn btn-icon" data-nav="backup" title="Safe Drive Backup">i</button>
          </div>
          <div class="guide-steps" id="dlGuideSteps" aria-label="How to download Bolt">
            <button type="button" id="guideStep1" class="matte-btn guide-step active" data-trigger-strike>1 · Click the Bolt</button>
            <span class="guide-arrow" aria-hidden="true">→</span>
            <span id="guideStep2" class="guide-step">2 · Strike planets</span>
            <span class="guide-arrow" aria-hidden="true">→</span>
            <span id="guideStep3" class="guide-step">3 · Download Bolt</span>
          </div>
          <p id="heroHint" class="hero-hint">Tap the floating Bolt above (or Step 1 below) to unlock Download · Click any planet for its theme</p>
        </div>
      </section>
    `;
  }

  function renderClipsHtml() {
    if (!user) {
      return `
        <section class="narrow-wrap">
          <h2 style="margin:0;font-size:36px;font-weight:600;letter-spacing:-0.02em;">My Clips</h2>
          <p style="margin:0;font-size:15px;color:var(--muted);line-height:1.6;">Sign in to view only your own recordings. Choose any clip to open and play it inside Bolt.</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
            <button class="matte-btn btn-primary" data-auth-google>Continue with Google</button>
            <button class="matte-btn btn-secondary" data-auth-pass>Username &amp; Passcode</button>
          </div>
        </section>
      `;
    }
    const isGoogle = user.method === "google";
    const hasBacked = isGoogle && clips.some((c) => c.backed);
    return `
      <section class="page-wrap">
        <div class="section-head">
          <div>
            <h2>My Clips</h2>
            <p>${escapeHtml(user.name)} · ${isGoogle ? "Private Drive vault" : "Private thumbnail vault"}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${(isGoogle && accessToken) || (!isGoogle && vaultToken) ? `<button class="matte-btn btn-secondary" data-refresh-drive>Refresh</button>` : ""}
            ${hasBacked ? `<button class="matte-btn btn-primary" data-open-restore>Restore from Drive</button>` : ""}
            <button class="matte-btn btn-icon" data-nav="backup" title="Backup guide">i</button>
          </div>
        </div>
        ${clipsLoading ? `
          <div class="info-card" style="text-align:center;padding:48px 24px;">
            <h3>Loading your clips...</h3>
            <p>${isGoogle ? "Checking your private Bolt Clips folder on Google Drive." : "Loading your private clip thumbnails."}</p>
          </div>
        ` : clipsError ? `
          <div class="info-card" style="text-align:center;padding:48px 24px;display:flex;flex-direction:column;align-items:center;gap:14px;">
            <h3>Could not load clips</h3>
            <p style="max-width:480px;">${escapeHtml(clipsError)}</p>
            <button class="matte-btn btn-primary" ${isGoogle ? "data-auth-google" : "data-auth-pass"}>${isGoogle ? "Sign in with Google" : "Sign in again"}</button>
          </div>
        ` : clips.length === 0 ? `
          <div class="info-card" style="text-align:center;padding:52px 28px;">
            <h3>${isGoogle ? "No backed-up clips yet" : "No clip thumbnails synced yet"}</h3>
            <p>${isGoogle
              ? "When you play a clip inside Bolt and choose to save it to Drive, it will appear right here."
              : "Sign in with this same username and passcode inside Bolt on your PC and record a clip — its thumbnail and name will appear right here."}</p>
          </div>
        ` : `
          <div class="cards-grid">
            ${clips.map((c) => `
              <button class="clip-card" data-play="${escapeHtml(c.id)}">
                <div class="clip-thumb" style="background:${escapeHtml(c.grad)};">
                  ${c.thumbUrl ? `<img src="${escapeHtml(c.thumbUrl)}" alt="" loading="lazy" />` : `
                    <div class="play-bubble">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4.5 2.5L13 8l-8.5 5.5v-11z" fill="white"/></svg>
                    </div>
                  `}
                  <span class="clip-badge ${c.backed ? "drive" : ""}">${c.backed ? "Drive" : (c.vault ? "Vault" : "Local")}</span>
                  <span class="clip-dur">${escapeHtml(c.dur)}</span>
                </div>
                <div class="clip-meta">
                  <span class="clip-title">${escapeHtml(c.title)}</span>
                  <span class="clip-date">${escapeHtml(c.date)}</span>
                </div>
              </button>
            `).join("")}
          </div>
        `}
      </section>
    `;
  }

  function renderBackupHtml() {
    return `
      <section class="page-wrap">
        <div class="section-head">
          <div>
            <h2>Safe Drive Backup</h2>
            <p>Everything stays private in your own account — never mixed with anyone else’s clips.</p>
          </div>
        </div>
        <div class="info-grid">
          <article class="info-card">
            <h3>Saved in your own Drive</h3>
            <p>When you sign in with Google, Bolt keeps backed-up clips in your own Bolt Clips folder.</p>
          </article>
          <article class="info-card">
            <h3>Gentle background upload</h3>
            <p>Bolt asks before backing up a clip, then uploads slowly so games stay smooth.</p>
          </article>
          <article class="info-card">
            <h3>Restore anytime</h3>
            <p>If you lose your recordings or switch PCs, sign back in to bring them right back.</p>
          </article>
          <article class="info-card">
            <h3>Always your choice</h3>
            <p>You can pause, remove, or disconnect backup anytime from your Google Account settings.</p>
          </article>
        </div>
        <div class="doc-links">
          <a href="./backup.html">Full Backup Guide</a>
          <a href="./privacy.html">Privacy Policy</a>
          <a href="./terms.html">Terms</a>
        </div>
      </section>
    `;
  }

  function render() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (resizeCleanup) { resizeCleanup(); resizeCleanup = null; }
    applyThemeVars();
    appEl.innerHTML = `
      ${renderHeaderHtml()}
      <main class="site-main">
        ${page === "home" ? renderHomeHtml() : page === "clips" ? renderClipsHtml() : renderBackupHtml()}
      </main>
      <footer class="site-footer">
        <span><strong>Bolt</strong> · As fast as a lightning bolt, as lightweight as a nutbolt.</span>
        <div class="footer-links">
          <a href="./backup.html">Backup</a>
          <a href="./privacy.html">Privacy</a>
          <a href="./terms.html">Terms</a>
        </div>
      </footer>
    `;
    bindHeaderEvents();
    appEl.querySelectorAll("[data-nav]").forEach((btn) => {
      if (!btn.closest(".site-header")) {
        btn.addEventListener("click", () => { page = btn.dataset.nav; render(); });
      }
    });
    appEl.querySelectorAll("[data-auth-google]").forEach((b) => b.addEventListener("click", () => openAuth("google")));
    appEl.querySelectorAll("[data-auth-pass]").forEach((b) => b.addEventListener("click", () => openAuth("passcode")));
    appEl.querySelector("[data-download-restore]")?.addEventListener("click", triggerDownloadAndRestore);
    appEl.querySelectorAll("[data-trigger-strike]").forEach((b) => b.addEventListener("click", () => {
      if (strikeState === "idle") triggerThunderboltStrike();
    }));
    appEl.querySelector("[data-dl-direct]")?.addEventListener("click", () => {
      const dlUrl = getDownloadUrl();
      if (dlUrl) window.open(dlUrl, "_blank", "noopener,noreferrer");
      else showToast("Installer link coming soon");
    });
    appEl.querySelector("[data-refresh-drive]")?.addEventListener("click", async () => {
      if (user?.method === "google") {
        await loadDriveClips();
      } else {
        await loadVaultClips();
      }
      render();
    });
    appEl.querySelector("[data-open-restore]")?.addEventListener("click", openRestoreModal);
    appEl.querySelectorAll("[data-play]").forEach((b) => b.addEventListener("click", () => openPlayGate(b.dataset.play)));

    if (page === "home") {
      syncHeroStateUi();
      startSolarSystem();
    }
  }

  render();
})();
