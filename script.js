/* =========================================================
   forgeOS // CUSTOM VECTOR SVG ICON REGISTRY (ZERO EMOJIS)
   ========================================================= */
const SVG_ICONS = {
  wallpaper: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>`,
  drawer: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>`,
  "forged-game": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"/></svg>`,
  steam: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="15" cy="9" r="3"/><circle cx="9" cy="16" r="2.5"/><path d="M12.8 11.2 10.5 14M3 13l4.2 1.8"/></svg>`,
  "forge-cloud": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
  chrome: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h8.3M8.9 13.8 4.8 6.6M15.1 13.8l-4.1 7.2"/></svg>`,
  google: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.2c0-.7-.1-1.4-.2-2H12v3.8h5a4.3 4.3 0 0 1-1.9 2.8v2.3h3c1.8-1.6 2.9-4.1 2.9-6.9Z"/><path d="M12 21c2.6 0 4.8-.9 6.4-2.3l-3-2.3c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3.3v2.4A9 9 0 0 0 12 21Z"/></svg>`,
  "cloud-53": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M12 22V12M21 7l-9 5-9-5"/></svg>`,
  gemini: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.4 5.4 4.6 9.6 10 10-5.4.4-9.6 4.6-10 10-.4-5.4-4.6-9.6-10-10 5.4-.4 9.6-4.6 10-10Z"/></svg>`,
  spotify: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.85.21c-2.33-1.42-5.26-1.74-8.71-.95a.62.62 0 1 1-.28-1.21c3.78-.86 7.02-.49 9.63 1.1.3.18.39.56.21.85Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.67-1.64-6.74-2.12-9.9-1.16a.78.78 0 1 1-.45-1.49c3.61-1.1 8.1-.57 11.16 1.32.37.22.48.7.26 1.07Zm.11-2.83C14.71 8.97 9.43 8.8 6.37 9.73a.94.94 0 1 1-.54-1.79c3.51-1.07 9.34-.86 13.03 1.33a.94.94 0 0 1-.95 1.6Z"/></svg>`,
  xbox: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-3.7 3.2c1.1-.5 2.4-.8 3.7-.8 1.3 0 2.6.3 3.7.8-.9.8-2.2 2-3.7 3.5-1.5-1.5-2.8-2.7-3.7-3.5Zm-3.4 4.1c1.2 1.2 2.9 3 4.6 5.2-1.8 2.3-3.4 4-4.2 4.6A8.1 8.1 0 0 1 4.9 9.3Zm14.2 0a8.1 8.1 0 0 1-.4 9.8c-.8-.6-2.4-2.3-4.2-4.6 1.7-2.2 3.4-4 4.6-5.2ZM12 12.1c1.8 2.1 3.3 4.1 4.1 5.4a8.1 8.1 0 0 1-8.2 0c.8-1.3 2.3-3.3 4.1-5.4Z"/></svg>`,
  ps4: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.5 4.2v15.1l3.3 1V7.6c0-.7.3-1 .8-.9.6.2.7.7.7 1.4v5.5c2.2 1.1 3.9 0 3.9-2.9 0-3-1.1-4.3-4-5.4-1.2-.4-3.1-1-4.5-1.1Zm-1.2 11.4-4.6 1.6c-1.3.5-1.5 1.3-.3 1.7 1.2.4 3.1.4 4.4 0l.5-.2v-1.6l-.8.3c-.7.2-1.4.2-1.8 0-.4-.2-.2-.5.5-.7l2.1-.8v-1.3Zm11.9.7c-1.3-.4-3.1-.5-4.5-.1l-1.5.5v1.6l2.4-.9c.7-.2 1.4-.2 1.8 0 .4.2.2.5-.5.7l-3.7 1.3v1.6l5.9-2.1c1.3-.5 1.5-1.3.1-2.6Z"/></svg>`
};

function injectAllIcons() {
  document.querySelectorAll(".svg-slot").forEach((slot) => {
    const key = slot.dataset.icon;
    if (SVG_ICONS[key]) slot.innerHTML = SVG_ICONS[key];
  });
}

/* =========================================================
   WEB AUDIO SYNTH SFX (BOOT & UI FEEDBACK)
   ========================================================= */
let audioCtx = null;
function playTone(freq, type, duration, vol = 0.06) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

/* =========================================================
   STAGE 1 -> STAGE 2: DIAGONAL WHITE-TO-BLACK SLICE
   ========================================================= */
const eduScreen = document.getElementById("edu-screen");
const bootStage = document.getElementById("boot-stage");
const desktopStage = document.getElementById("desktop-stage");
const wipeWhite = document.getElementById("wipe-white");
const wipeBlack = document.getElementById("wipe-black");
const startBtn = document.getElementById("start-os-btn");
const startTyped = document.getElementById("start-typed-text");

document.getElementById("somewhere-else-btn").addEventListener("click", () => {
  playTone(220, "sine", 0.35, 0.08);
  wipeWhite.classList.add("sweep-in");
  wipeBlack.classList.add("sweep-in");

  setTimeout(() => {
    eduScreen.classList.add("hidden");
    bootStage.classList.remove("hidden");
    document.title = "forgeOS";
    wipeWhite.classList.add("sweep-out");
    wipeBlack.classList.add("sweep-out");

    setTimeout(() => {
      startBtn.classList.add("slide-in");
      typeStartLabel("START");
    }, 380);
  }, 760);
});

function typeStartLabel(word) {
  startTyped.textContent = "";
  let i = 0;
  const iv = setInterval(() => {
    startTyped.textContent += word[i];
    playTone(520 + i * 65, "triangle", 0.06, 0.04);
    i++;
    if (i >= word.length) clearInterval(iv);
  }, 95);
}

/* =========================================================
   STAGE 2 -> STAGE 3: CRT STATIC + CODE CASCADE + 3D PRISM
   + SIMULTANEOUS PIXEL/DUST DISPERSION
   ========================================================= */
startBtn.addEventListener("click", runBootSequence);

function runBootSequence() {
  startBtn.disabled = true;
  document.getElementById("boot-center").classList.add("hidden");
  playTone(140, "sawtooth", 0.4, 0.06);

  const staticCanvas = document.getElementById("static-canvas");
  const codeBox = document.getElementById("code-cascade");
  const prismContainer = document.getElementById("prism-container");
  const winLogo = document.getElementById("win-logo");
  const prism3d = document.getElementById("prism-3d");

  staticCanvas.classList.remove("hidden");
  const stopStatic = startCrtStatic(staticCanvas);

  setTimeout(() => {
    stopStatic();
    staticCanvas.classList.add("hidden");
    codeBox.classList.remove("hidden");
    startCodeCascade(codeBox);
  }, 650);

  setTimeout(() => {
    prismContainer.classList.remove("hidden");
    playTone(440, "sine", 0.45, 0.07);
  }, 1350);

  setTimeout(() => {
    winLogo.classList.add("morph-out");
    prism3d.classList.remove("hidden");
    playTone(660, "sine", 0.5, 0.07);
  }, 2150);

  setTimeout(() => {
    codeBox.classList.add("hidden");
    prismContainer.classList.add("hidden");
    desktopStage.classList.remove("hidden");
    triggerSimultaneousDustDispersion(() => {
      bootStage.classList.add("hidden");
    });
  }, 3050);
}

function startCrtStatic(canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let running = true;
  function draw() {
    if (!running) return;
    const img = ctx.createImageData(canvas.width, canvas.height);
    const buf = new Uint32Array(img.data.buffer);
    for (let i = 0; i < buf.length; i += 2) {
      const v = (Math.random() * 255) | 0;
      buf[i] = (220 << 24) | (v << 16) | (v << 8) | v;
    }
    ctx.putImageData(img, 0, 0);
    requestAnimationFrame(draw);
  }
  draw();
  return () => { running = false; };
}

function startCodeCascade(el) {
  const lines = [
    "[BOOT] Initializing forgeOS kernel v2.0.4...",
    "[OK] Mounting liquid-glass compositor (backdrop-blur=24px)",
    "[OK] Loading custom vector SVG sprite table...",
    "[OK] Allocating 32 animated shader wallpapers...",
    "[OK] Binding cloud gaming portals: XBOX_CLOUD / PS4_REMOTE",
    "[SYS] Decrypting desktop workspace & dock physics...",
    "[READY] Handing control to graphical shell..."
  ];
  let idx = 0;
  el.textContent = "";
  const iv = setInterval(() => {
    el.textContent += lines[idx % lines.length] + "\n";
    idx++;
    if (idx > 28) clearInterval(iv);
  }, 45);
}

function triggerSimultaneousDustDispersion(onDone) {
  const canvas = document.getElementById("dust-canvas");
  canvas.classList.remove("hidden");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const cols = 48;
  const rows = 28;
  const cellW = canvas.width / cols;
  const cellH = canvas.height / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      particles.push({
        x: c * cellW,
        y: r * cellH,
        w: cellW + 1,
        h: cellH + 1,
        vx: (Math.random() - 0.5) * 4.5,
        vy: -Math.random() * 3.5 - 0.8,
        alpha: 1,
        tint: Math.random() > 0.7 ? "#38bdf8" : "#07090d"
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      if (p.alpha <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.024;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.tint;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    }
    ctx.globalAlpha = 1;
    if (alive) {
      requestAnimationFrame(animate);
    } else {
      canvas.classList.add("hidden");
      if (onDone) onDone();
    }
  }
  animate();
}
/* =========================================================
   APP REGISTRY, DRAGGABLE WINDOWS & CLOUD PORTALS
   ========================================================= */
const APP_DATA = {
  "forged-game": {
    title: "Forged-Game // Arcade Hub",
    url: "https://poki.com",
    desc: "Built-in HTML5 arcade & browser game hub."
  },
  tiktok: {
    title: "TikTok // Social Stream",
    url: "https://www.tiktok.com",
    desc: "Watch & showcase forgeOS clips directly."
  },
  steam: {
    title: "Steam // Store & Community",
    url: "https://store.steampowered.com",
    desc: "Browse PC titles, library stats, and community hubs."
  },
  "forge-cloud": {
    title: "Forge-Cloud // Custom Cloud Hub",
    url: "https://www.xbox.com/play",
    desc: "Unified cloud portal launcher for browser sessions."
  },
  chrome: {
    title: "Chrome // Multi-Engine Browser",
    url: "https://www.google.com",
    desc: "Clean multi-tab web launcher inside forgeOS."
  },
  google: {
    title: "Google // Instant Search",
    url: "https://www.google.com",
    desc: "Quick web lookup & research portal."
  },
  "cloud-53": {
    title: "Cloud 5.3 // Virtual Node",
    url: "https://play.geforcenow.com",
    desc: "High-speed cloud streaming & remote session node."
  },
  gemini: {
    title: "Gemini // AI Copilot",
    url: "https://gemini.google.com",
    desc: "AI assistant for coding, ideas, and workflows."
  },
  spotify: {
    title: "Spotify // Web Audio Player",
    url: "https://open.spotify.com",
    desc: "Stream playlists and background vibes while gaming."
  },
  xbox: {
    title: "Xbox // Cloud Gaming Portal",
    url: "https://www.xbox.com/play",
    desc: "Launch Xbox Cloud Gaming in a dedicated full-screen tab."
  },
  ps4: {
    title: "PS4 // PlayStation Cloud & Remote Portal",
    url: "https://www.playstation.com",
    desc: "Launch PlayStation portal & remote hub cleanly."
  }
};

let zTop = 45;
const windowsLayer = document.getElementById("windows-layer");

function openAppWindow(appKey) {
  const app = APP_DATA[appKey];
  if (!app) return;
  playTone(580, "sine", 0.12, 0.05);

  const existing = document.querySelector(`.os-window[data-win="${appKey}"]`);
  if (existing) {
    existing.style.zIndex = ++zTop;
    return;
  }

  const win = document.createElement("div");
  win.className = "os-window";
  win.dataset.win = appKey;
  win.style.zIndex = ++zTop;
  win.style.top = `${68 + Math.floor(Math.random() * 40)}px`;
  win.style.left = `${105 + Math.floor(Math.random() * 55)}px`;

  win.innerHTML = `
    <div class="win-titlebar">
      <div class="win-title">${SVG_ICONS[appKey] || ""}<span>${app.title}</span></div>
      <div class="win-controls">
        <button class="win-btn close" type="button" title="Close">&times;</button>
      </div>
    </div>
    <div class="win-body">
      <div class="portal-card">
        <div>
          <h4>${app.title}</h4>
          <p>${app.desc}</p>
        </div>
        <button class="launch-pill" type="button">Launch Session</button>
      </div>
      ${appKey === "forged-game" ? buildMiniGamePad() : ""}
    </div>
  `;

  win.addEventListener("mousedown", () => { win.style.zIndex = ++zTop; });
  win.querySelector(".close").addEventListener("click", () => win.remove());
  win.querySelector(".launch-pill").addEventListener("click", () => {
    window.open(app.url, "_blank", "noopener,noreferrer");
  });

  makeDraggable(win, win.querySelector(".win-titlebar"));
  windowsLayer.appendChild(win);
}

function buildMiniGamePad() {
  return `
    <div class="portal-card">
      <div>
        <h4>Quick Arcade Launcher</h4>
        <p>Instant browser titles ready for desktop &amp; iPad play.</p>
      </div>
      <button class="launch-pill" type="button" onclick="window.open('https://www.crazygames.com','_blank','noopener')">Open Arcade</button>
    </div>
  `;
}

function makeDraggable(el, handle) {
  let dragging = false, offsetX = 0, offsetY = 0;
  handle.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    dragging = true;
    el.style.zIndex = ++zTop;
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    el.style.left = `${Math.max(8, Math.min(window.innerWidth - 120, e.clientX - offsetX))}px`;
    el.style.top = `${Math.max(48, Math.min(window.innerHeight - 90, e.clientY - offsetY))}px`;
  });
  handle.addEventListener("pointerup", () => { dragging = false; });
}

/* =========================================================
   CLICK-AND-HOLD DOCK EXTRACTION (PULL ICONS ONTO DESKTOP)
   ========================================================= */
function setupDockInteractions() {
  const freeLayer = document.getElementById("free-desktop-layer");

  document.querySelectorAll(".dock-item").forEach((item) => {
    const appKey = item.dataset.app;
    let startX = 0, startY = 0, moved = false, pointerActive = false;

    item.addEventListener("pointerdown", (e) => {
      pointerActive = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      item.setPointerCapture(e.pointerId);
    });

    item.addEventListener("pointermove", (e) => {
      if (!pointerActive) return;
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (dist > 28 && !moved) {
        moved = true;
        spawnExtractedIcon(appKey, e.clientX - 34, e.clientY - 34, freeLayer);
      }
    });

    item.addEventListener("pointerup", () => {
      if (!pointerActive) return;
      pointerActive = false;
      if (!moved) openAppWindow(appKey);
    });
  });
}

function spawnExtractedIcon(appKey, x, y, container) {
  if (document.querySelector(`.extracted-icon[data-app="${appKey}"]`)) return;
  const chip = document.createElement("div");
  chip.className = "extracted-icon";
  chip.dataset.app = appKey;
  chip.style.left = `${x}px`;
  chip.style.top = `${y}px`;
  chip.innerHTML = `<div class="dock-icon ${appKey}-bg">${SVG_ICONS[appKey]}</div><span>${appKey.toUpperCase()}</span>`;

  let dragging = false, ox = 0, oy = 0, moved = false;
  chip.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    ox = e.clientX - chip.offsetLeft;
    oy = e.clientY - chip.offsetTop;
    chip.setPointerCapture(e.pointerId);
  });
  chip.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    moved = true;
    chip.style.left = `${e.clientX - ox}px`;
    chip.style.top = `${e.clientY - oy}px`;
  });
  chip.addEventListener("pointerup", (e) => {
    dragging = false;
    if (e.clientY > window.innerHeight - 75) {
      chip.remove();
      return;
    }
    if (!moved) openAppWindow(appKey);
  });

  container.appendChild(chip);
}

/* =========================================================
   32 ANIMATED WALLPAPERS (BG.MP4 + 31 PROCEDURAL SHADERS)
   ========================================================= */
const WALLPAPERS = [
  { id: 0, name: "01. Musashi Katana Loop (bg.mp4)", type: "video" },
  ...Array.from({ length: 31 }, (_, i) => ({
    id: i + 1,
    name: `${String(i + 2).padStart(2, "0")}. Neon Flow #${i + 1}`,
    type: "shader",
    hue: (i * 23) % 360,
    speed: 0.008 + (i % 5) * 0.003
  }))
];

let activeWp = 0;
function openWallpaperPicker() {
  const existing = document.querySelector(`.os-window[data-win="wallpapers"]`);
  if (existing) { existing.style.zIndex = ++zTop; return; }

  const win = document.createElement("div");
  win.className = "os-window";
  win.dataset.win = "wallpapers";
  win.style.zIndex = ++zTop;
  win.innerHTML = `
    <div class="win-titlebar">
      <div class="win-title">${SVG_ICONS.wallpaper}<span>Animated Wallpapers (32 Themes)</span></div>
      <div class="win-controls"><button class="win-btn close" type="button">&times;</button></div>
    </div>
    <div class="win-body">
      <div class="wp-grid">
        ${WALLPAPERS.map((w) => `<button class="wp-tile ${w.id === activeWp ? "active" : ""}" data-wp="${w.id}">${w.name}</button>`).join("")}
      </div>
    </div>
  `;
  win.querySelector(".close").addEventListener("click", () => win.remove());
  win.querySelectorAll(".wp-tile").forEach((btn) => {
    btn.addEventListener("click", () => {
      setWallpaper(Number(btn.dataset.wp));
      win.querySelectorAll(".wp-tile").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
  makeDraggable(win, win.querySelector(".win-titlebar"));
  windowsLayer.appendChild(win);
}

let shaderAnimId = null;
function setWallpaper(id) {
  activeWp = id;
  const video = document.getElementById("bg-video");
  const canvas = document.getElementById("wallpaper-canvas");
  if (shaderAnimId) cancelAnimationFrame(shaderAnimId);

  if (id === 0) {
    canvas.classList.add("hidden");
    video.classList.remove("hidden");
    video.play().catch(() => {});
    return;
  }

  video.classList.add("hidden");
  canvas.classList.remove("hidden");
  const wp = WALLPAPERS[id];
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let t = 0;

  function render() {
    t += wp.speed;
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    g.addColorStop(0, `hsl(${(wp.hue + Math.sin(t) * 40) % 360}, 78%, 12%)`);
    g.addColorStop(0.5, `hsl(${(wp.hue + 65 + Math.cos(t) * 40) % 360}, 85%, 22%)`);
    g.addColorStop(1, `hsl(${(wp.hue + 140) % 360}, 75%, 10%)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.strokeStyle = `hsla(${(wp.hue + i * 35) % 360}, 90%, 65%, 0.18)`;
      ctx.lineWidth = 2;
      for (let x = 0; x <= canvas.width; x += 40) {
                const y = canvas.height * 0.5 + Math.sin(x * 0.004 + t * 2 + i) * (90 + i * 18);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    shaderAnimId = requestAnimationFrame(render);
  }
  render();
}

/* =========================================================
   INIT DESKTOP SHORTCUTS, START DRAWER, CLOCK & PANIC CLOAK
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  injectAllIcons();
  setupDockInteractions();

  document.querySelectorAll(".desk-icon").forEach((btn) => {
    btn.addEventListener("click", () => openAppWindow(btn.dataset.app));
  });

  const startMenu = document.getElementById("start-menu");
  const drawerGrid = document.getElementById("start-menu-grid");
  Object.keys(APP_DATA).forEach((key) => {
    const item = document.createElement("button");
    item.className = "drawer-item";
    item.type = "button";
    item.innerHTML = `${SVG_ICONS[key] || ""}<span>${key.replace("-", " ").toUpperCase()}</span>`;
    item.addEventListener("click", () => {
      startMenu.classList.add("hidden");
      openAppWindow(key);
    });
    drawerGrid.appendChild(item);
  });

  document.getElementById("detached-start-btn").addEventListener("click", () => {
    startMenu.classList.toggle("hidden");
  });

  document.getElementById("wallpaper-btn").addEventListener("click", openWallpaperPicker);

  document.getElementById("panic-cloak-btn").addEventListener("click", () => {
    desktopStage.classList.add("hidden");
    bootStage.classList.add("hidden");
    eduScreen.classList.remove("hidden");
    wipeWhite.classList.remove("sweep-in", "sweep-out");
    wipeBlack.classList.remove("sweep-in", "sweep-out");
    startBtn.classList.remove("slide-in");
    startBtn.disabled = false;
    document.getElementById("boot-center").classList.remove("hidden");
    document.title = "Home - Study Portal";
  });

  setInterval(() => {
    const now = new Date();
    document.getElementById("os-clock").textContent = now.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit"
    });
  }, 1000);
});
