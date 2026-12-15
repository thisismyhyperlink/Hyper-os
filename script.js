/* ===== FORGEOS CORE ENGINE — PART 1 ===== */
document.addEventListener("DOMContentLoaded", () => {
  // Core DOM Elements
  const eduScreen = document.getElementById("edu-screen");
  const somewhereBtn = document.getElementById("somewhere-else-btn");
  const wipeStage = document.getElementById("wipe-stage");
  const typingStartText = document.getElementById("typing-start-text");
  const bootStartBtn = document.getElementById("boot-start-btn");
  const bootSequence = document.getElementById("boot-sequence");
  const crtStatic = document.getElementById("crt-static");
  const codeCascade = document.getElementById("code-cascade");
  const bootLogo = document.getElementById("boot-logo");
  const prism3d = document.getElementById("prism-3d");
  const dustCanvas = document.getElementById("dust-canvas");
  const desktop = document.getElementById("desktop");

  // 1. EDUCATIONAL PLACE -> ANGLED WHITE-TO-BLACK WIPE -> TYPING START
  somewhereBtn.addEventListener("click", () => {
    wipeStage.classList.remove("hidden");
    requestAnimationFrame(() => {
      wipeStage.classList.add("active");
    });

    setTimeout(() => {
      eduScreen.classList.add("hidden");
    }, 850);

    // Typing-code effect for START button
    setTimeout(() => {
      const targetWord = "START";
      let idx = 0;
      typingStartText.textContent = "";
      const typeTimer = setInterval(() => {
        typingStartText.textContent += targetWord[idx];
        idx++;
        if (idx >= targetWord.length) clearInterval(typeTimer);
      }, 115);
    }, 950);
  });

  // 2. POST-START BOOT SEQUENCE (STATIC -> CODE CASCADE -> 3D PRISM -> PARTICLE DISPERSION)
  bootStartBtn.addEventListener("click", () => {
    wipeStage.classList.add("hidden");
    bootSequence.classList.remove("hidden");
    crtStatic.classList.add("flash");

    // Rapid Monospace Code Cascade
    const codeLines = [
      "[BOOT] Initializing forgeOS Kernel v5.3...",
      "[MEM] Liquid-Glass Compositor mounted (backdrop-blur: 18px)",
      "[NET] Forge-Cloud & Console Portals verified",
      "[SEC] forgeOS Shield & Panic Cloak armed",
      "[GFX] Loading 32 Dynamic Shader Wallpapers...",
      "[UI] Dock Extraction Physics enabled",
      "[SYS] Preparing 3D Prism Core..."
    ];
    let lineIdx = 0;
    const cascadeTimer = setInterval(() => {
      const randHex = Math.random().toString(16).substring(2, 10).toUpperCase();
      const line = codeLines[lineIdx % codeLines.length] + ` :: 0x${randHex}\n`;
      codeCascade.textContent += line;
      lineIdx++;
      if (lineIdx > 34) clearInterval(cascadeTimer);
    }, 45);

    // Step A: 4-Pane Windows Logo Flicker
    setTimeout(() => {
      bootLogo.classList.add("flicker");
    }, 450);

    // Step B: Morph into 3D Rotating Prism
    setTimeout(() => {
      bootLogo.classList.add("hidden");
      prism3d.classList.remove("hidden");
    }, 1450);

    // Step C: Simultaneous Pixel/Dust Dispersion revealing Desktop
    setTimeout(() => {
      prism3d.classList.add("hidden");
      desktop.classList.remove("hidden");
      initWallpaperEngine();
      triggerDustDispersion(() => {
        bootSequence.style.opacity = "0";
        setTimeout(() => bootSequence.classList.add("hidden"), 650);
      });
    }, 2950);
  });

  function triggerDustDispersion(onComplete) {
    const ctx = dustCanvas.getContext("2d");
    dustCanvas.width = window.innerWidth;
    dustCanvas.height = window.innerHeight;

    const cx = dustCanvas.width / 2;
    const cy = dustCanvas.height / 2;
    const particles = [];
    const colors = ["#38bdf8", "#818cf8", "#e879f9", "#ffffff", "#7dd3fc"];

    // Create 420 dust pixels at the prism's center
    for (let i = 0; i < 420; i++) {
      const ox = (Math.random() - 0.5) * 84;
      const oy = (Math.random() - 0.5) * 84;
      const angle = Math.atan2(oy, ox) + (Math.random() - 0.5) * 0.8;
      const speed = 1.8 + Math.random() * 5.2;
      particles.push({
        x: cx + ox,
        y: cy + oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        size: 1.8 + Math.random() * 2.5,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let frame = 0;
    function animateDust() {
      ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.alpha -= 0.018;
        if (p.alpha > 0) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      });
      frame++;
      if (frame < 58) {
        requestAnimationFrame(animateDust);
      } else {
        if (onComplete) onComplete();
      }
    }
    animateDust();
  }

  // 3. LIVE CLOCK & TOP BAR CONTROLS
  const clockDisplay = document.getElementById("clock-display");
  function updateClock() {
    const now = new Date();
    clockDisplay.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  updateClock();
  setInterval(updateClock, 10000);

  // Panic Cloak -> Snaps right back to Educational Place
  document.getElementById("panic-cloak-btn").addEventListener("click", () => {
    desktop.classList.add("hidden");
    wipeStage.classList.remove("active");
    wipeStage.classList.add("hidden");
    eduScreen.classList.remove("hidden");
    document.title = "Educational Place — Study Portal";
  });

  // Security PIN Lock Suite
  const pinOverlay = document.getElementById("pin-lock-overlay");
  const pinInput = document.getElementById("pin-input");
  const pinError = document.getElementById("pin-error");
  let savedPin = localStorage.getItem("forgeOS_pin") || "1234";

  document.getElementById("security-btn").addEventListener("click", () => {
    pinInput.value = "";
    pinError.textContent = "";
    pinOverlay.classList.remove("hidden");
    pinInput.focus();
  });

  document.getElementById("pin-unlock-btn").addEventListener("click", () => {
    if (pinInput.value === savedPin) {
      pinOverlay.classList.add("hidden");
    } else {
      pinError.textContent = "Incorrect PIN. Try again.";
    }
  });

  document.getElementById("pin-cloak-btn").addEventListener("click", () => {
    pinOverlay.classList.add("hidden");
    document.getElementById("panic-cloak-btn").click();
  });
  // 4. 32 ANIMATED SHADER/CANVAS WALLPAPERS + CUSTOM VIDEO UPLOAD
  const wpCanvas = document.getElementById("wallpaper-canvas");
  const wpVideo = document.getElementById("wallpaper-video");
  const wpNameTag = document.getElementById("active-wallpaper-name");
  let currentWpIndex = 0;
  let wpAnimId = null;

  const wallpaperThemes = [
    { name: "WP #01: Katana Ember", c1: "#090b10", c2: "#1e1b4b", accent: "#f43f5e", mode: "embers" },
    { name: "WP #02: Cyber Midnight", c1: "#030712", c2: "#0f172a", accent: "#38bdf8", mode: "grid" },
    { name: "WP #03: Neon Tokyo Rain", c1: "#070b14", c2: "#1e1035", accent: "#e879f9", mode: "rain" },
    { name: "WP #04: Emerald Matrix", c1: "#020b06", c2: "#064e3b", accent: "#10b981", mode: "matrix" },
    { name: "WP #05: Solar Eclipse", c1: "#090504", c2: "#451a03", accent: "#f59e0b", mode: "orbs" },
    { name: "WP #06: Arctic Prism", c1: "#04101a", c2: "#0c4a6e", accent: "#7dd3fc", mode: "stars" },
    { name: "WP #07: Crimson Ronin", c1: "#0d0406", c2: "#4c0519", accent: "#fb7185", mode: "embers" },
    { name: "WP #08: Hyper Violet", c1: "#090414", c2: "#3b0764", accent: "#c084fc", mode: "waves" },
    { name: "WP #09: Abyssal Ocean", c1: "#020813", c2: "#172554", accent: "#60a5fa", mode: "waves" },
    { name: "WP #10: Synthwave Horizon", c1: "#0f051d", c2: "#4a044e", accent: "#f472b6", mode: "grid" },
    { name: "WP #11: Ghost Katana", c1: "#090a0f", c2: "#1f2937", accent: "#e5e7eb", mode: "embers" },
    { name: "WP #12: Cobalt Pulse", c1: "#030a1c", c2: "#1e3a8a", accent: "#38bdf8", mode: "orbs" },
    { name: "WP #13: Acid Cyber", c1: "#060d04", c2: "#1a2e05", accent: "#a3e635", mode: "matrix" },
    { name: "WP #14: Obsidian Gold", c1: "#0a0804", c2: "#29200e", accent: "#fbbf24", mode: "stars" },
    { name: "WP #15: Phantom Mist", c1: "#06080d", c2: "#1e293b", accent: "#94a3b8", mode: "waves" },
    { name: "WP #16: Plasma Core", c1: "#120416", c2: "#581c87", accent: "#e879f9", mode: "orbs" },
    { name: "WP #17: Midnight Sakura", c1: "#12060d", c2: "#500724", accent: "#f9a8d4", mode: "embers" },
    { name: "WP #18: Quantum Grid", c1: "#020b12", c2: "#164e63", accent: "#22d3ee", mode: "grid" },
    { name: "WP #19: Blood Moon", c1: "#0c0303", c2: "#7f1d1d", accent: "#ef4444", mode: "orbs" },
    { name: "WP #20: Void Walker", c1: "#030305", c2: "#18181b", accent: "#818cf8", mode: "stars" },
    { name: "WP #21: Electric Mint", c1: "#03120e", c2: "#115e59", accent: "#2dd4bf", mode: "waves" },
    { name: "WP #22: Sunset Drift", c1: "#140705", c2: "#7c2d12", accent: "#fb923c", mode: "embers" },
    { name: "WP #23: Frostbite", c1: "#050f1a", c2: "#0369a1", accent: "#bae6fd", mode: "rain" },
    { name: "WP #24: Ultraviolet", c1: "#0a041a", c2: "#312e81", accent: "#a78bfa", mode: "grid" },
    { name: "WP #25: Stealth Carbon", c1: "#050608", c2: "#111827", accent: "#38bdf8", mode: "stars" },
    { name: "WP #26: Dragon Breath", c1: "#110502", c2: "#9a3412", accent: "#f97316", mode: "embers" },
    { name: "WP #27: Deep Nebula", c1: "#070414", c2: "#3b0764", accent: "#f472b6", mode: "stars" },
    { name: "WP #28: Cyber Rain II", c1: "#040914", c2: "#1e3a8a", accent: "#38bdf8", mode: "rain" },
    { name: "WP #29: Toxic Rain", c1: "#040d06", c2: "#14532d", accent: "#4ade80", mode: "rain" },
    { name: "WP #30: Astral Wave", c1: "#050816", c2: "#1e1b4b", accent: "#818cf8", mode: "waves" },
    { name: "WP #31: Nova Flare", c1: "#120612", c2: "#701a75", accent: "#f0abfc", mode: "orbs" },
    { name: "WP #32: Forge Prime", c1: "#05070d", c2: "#0f172a", accent: "#38bdf8", mode: "embers" }
  ];

  function initWallpaperEngine() {
    if (wpAnimId) cancelAnimationFrame(wpAnimId);
    wpVideo.classList.add("hidden");
    wpCanvas.classList.remove("hidden");

    const ctx = wpCanvas.getContext("2d");
    function resizeWp() {
      wpCanvas.width = window.innerWidth;
      wpCanvas.height = window.innerHeight;
    }
    resizeWp();
    window.addEventListener("resize", resizeWp);

    const nodes = Array.from({ length: 85 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.8,
      vy: 0.4 + Math.random() * 1.4
    }));

    let tick = 0;
    function renderWp() {
      const theme = wallpaperThemes[currentWpIndex];
      wpNameTag.textContent = theme.name;
      const w = wpCanvas.width;
      const h = wpCanvas.height;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, theme.c1);
      grad.addColorStop(1, theme.c2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = theme.accent;
      ctx.fillStyle = theme.accent;

      if (theme.mode === "grid") {
        ctx.globalAlpha = 0.16;
        const step = 48;
        const offset = (tick * 0.7) % step;
        for (let x = 0; x < w; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = offset; y < h; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
      } else if (theme.mode === "waves") {
        ctx.globalAlpha = 0.22;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const y = h * 0.55 + Math.sin(x * 0.005 + tick * 0.02 + i) * (45 + i * 18);
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else {
        nodes.forEach(n => {
          if (theme.mode === "embers") {
            n.y -= n.vy;
            n.x += Math.sin(tick * 0.02 + n.y * 0.01) * 0.6;
            if (n.y < 0) { n.y = h; n.x = Math.random() * w; }
          } else if (theme.mode === "rain" || theme.mode === "matrix") {
            n.y += n.vy * 3.5;
            if (n.y > h) { n.y = 0; n.x = Math.random() * w; }
          } else {
            n.x += n.vx; n.y += n.vy * 0.5;
            if (n.x < 0) n.x = w; if (n.x > w) n.x = 0;
            if (n.y > h) n.y = 0;
          }

          ctx.globalAlpha = theme.mode === "orbs" ? 0.25 : 0.65;
          ctx.beginPath();
          if (theme.mode === "rain") {
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n.x, n.y + 14);
            ctx.stroke();
          } else if (theme.mode === "orbs") {
            ctx.arc(n.x, n.y, n.r * 12, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      ctx.globalAlpha = 1;
      tick++;
      wpAnimId = requestAnimationFrame(renderWp);
    }
    renderWp();
  }

  document.getElementById("wp-cycle-btn").addEventListener("click", () => {
    currentWpIndex = (currentWpIndex + 1) % wallpaperThemes.length;
    initWallpaperEngine();
  });

  // 5. APP DRAWER TOGGLE
  const appDrawer = document.getElementById("app-drawer");
  document.getElementById("drawer-toggle-btn").addEventListener("click", () => {
    appDrawer.classList.toggle("hidden");
  });
  document.getElementById("close-drawer-btn").addEventListener("click", () => {
    appDrawer.classList.add("hidden");
  });

  // 6. COMPACT DOCK: CLICK TO OPEN + HOLD & DRAG EXTRACTION TO DESKTOP
  const dockItems = document.querySelectorAll(".dock-item");
  const desktopShortcuts = document.getElementById("desktop-shortcuts");

  dockItems.forEach(item => {
    let holdTimer = null;
    let isDragging = false;
    let startX = 0, startY = 0;

    const onDown = (e) => {
      const point = e.touches ? e.touches[0] : e;
      startX = point.clientX;
      startY = point.clientY;
      isDragging = false;

      holdTimer = setTimeout(() => {
        isDragging = true;
        item.classList.add("dragging-extracted");
        item.style.left = `${point.clientX - 18}px`;
        item.style.top = `${point.clientY - 18}px`;
      }, 280);
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const point = e.touches ? e.touches[0] : e;
      item.style.left = `${point.clientX - 18}px`;
      item.style.top = `${point.clientY - 18}px`;
    };

    const onUp = (e) => {
      clearTimeout(holdTimer);
      const appKey = item.getAttribute("data-app");

      if (!isDragging) {
        openAppWindow(appKey);
        return;
      }

      isDragging = false;
      item.classList.remove("dragging-extracted");
      const point = e.changedTouches ? e.changedTouches[0] : e;

      // If dragged out of the bottom dock onto the desktop, place shortcut at drop spot
      if (point.clientY < window.innerHeight - 85) {
        const clone = document.createElement("div");
        clone.className = "shortcut-item";
        clone.style.position = "fixed";
        clone.style.left = `${Math.max(12, Math.min(window.innerWidth - 76, point.clientX - 34))}px`;
        clone.style.top = `${Math.max(56, Math.min(window.innerHeight - 130, point.clientY - 34))}px`;
        clone.innerHTML = `
          <div class="sc-icon ${appKey}-bg">${item.querySelector(".dock-icon").innerHTML}</div>
          <span>${item.querySelector(".dock-label").textContent}</span>
        `;
        clone.addEventListener("click", () => openAppWindow(appKey));
        desktop.appendChild(clone);
      }
      item.style.left = "";
      item.style.top = "";
    };

    item.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);

    item.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
  });

  // Desktop Shortcuts & Drawer Buttons
  document.querySelectorAll(".shortcut-item, .drawer-app").forEach(el => {
    el.addEventListener("click", () => {
      appDrawer.classList.add("hidden");
      openAppWindow(el.getAttribute("data-app"));
    });
  });
  // 7. FLOATING DRAGGABLE WINDOWS & APP CONTENT
  const windowsContainer = document.getElementById("windows-container");
  let zCounter = 35;

  function makeCard(title, desc, btnText, url) {
    return (
      '<div class="portal-card">' +
        '<h4>' + title + '</h4>' +
        '<p>' + desc + '</p>' +
        '<button class="primary-btn" onclick="window.open(\'' + url + '\', \'_blank\')">' + btnText + '</button>' +
      '</div>'
    );
  }

  const appTemplates = {
    "xbox": {
      title: "Xbox Cloud Gaming Hub",
      html: '<p style="margin-bottom:8px;"><strong>Status:</strong> Xbox Cloud Portal Active &bull; Controller &amp; Touch Ready</p>' +
            '<div class="portal-grid">' +
              makeCard("Xbox Cloud Gaming", "Stream console titles via official Xbox Cloud.", "Launch Cloud", "https://xbox.com") +
              makeCard("Fortnite Cloud", "Instant browser play on Xbox Cloud.", "Play Now", "https://xbox.com") +
            '</div>'
    },
    "ps4": {
      title: "PS4 / PlayStation Cloud Portal",
      html: '<p style="margin-bottom:8px;"><strong>Status:</strong> PlayStation Remote &amp; Cloud Hub Ready</p>' +
            '<div class="portal-grid">' +
              makeCard("PlayStation Portal", "Access your PlayStation account &amp; cloud library.", "Open PS Hub", "https://playstation.com") +
              makeCard("PS Remote Play", "Connect directly to your PS4/PS5 session.", "Launch Remote", "https://playstation.net") +
            '</div>'
    },
    "forged-game": {
      title: "Forged-Game Arcade Library",
      html: '<p style="margin-bottom:8px;">Built-in HTML5 &amp; Web Arcade Portals:</p>' +
            '<div class="portal-grid">' +
              makeCard("Poki Arcade", "Instant browser games collection.", "Open Poki", "https://poki.com") +
              makeCard("CrazyGames", "3D WebGL &amp; multiplayer games.", "Open CrazyGames", "https://crazygames.com") +
            '</div>'
    },
    "forge-cloud": {
      title: "Forge-Cloud Workspace",
      html: '<p style="margin-bottom:8px;"><strong>Forge-Cloud Storage &amp; Custom MP4 Wallpaper Loader</strong></p>' +
            '<div class="portal-grid">' +
              '<div class="portal-card"><h4>Load MP4 Live Wallpaper</h4><p>Upload your own katana/anime MP4 loop.</p><input type="file" id="mp4-upload" accept="video/mp4,video/webm" style="font-size:11px;margin-top:6px;"></div>' +
              makeCard("GitHub Repo Sync", "Manage your forgeOS source files.", "Open GitHub", "https://github.com") +
            '</div>'
    },
    "spotify": {
      title: "Spotify Web Deck",
      html: '<p style="margin-bottom:8px;">Launch Spotify Web Player while using forgeOS:</p>' +
            '<div class="portal-grid">' +
              makeCard("Spotify Player", "Stream music, playlists &amp; podcasts.", "Open Spotify", "https://spotify.com") +
            '</div>'
    },
    "tiktok": {
      title: "TikTok Creator Hub",
      html: '<p style="margin-bottom:8px;">Ready to record your forgeOS showcase edit:</p>' +
            '<div class="portal-grid">' +
              makeCard("TikTok Web", "Upload &amp; view trending edits.", "Open TikTok", "https://tiktok.com") +
            '</div>'
    },
    "steam": {
      title: "Steam Store & Library",
      html: '<div class="portal-grid">' +
              makeCard("Steam Web Portal", "Browse games, community, and your library.", "Launch Steam", "https://steampowered.com") +
            '</div>'
    },
    "chrome": {
      title: "Chrome Multi-Search Browser",
      html: '<p style="margin-bottom:8px;">Quick Web Search:</p>' +
            '<form onsubmit="event.preventDefault(); window.open(\'https://google.com\' + encodeURIComponent(this.q.value), \'_blank\');" style="display:flex;gap:8px;">' +
              '<input name="q" type="text" placeholder="Search the web..." style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.4);color:#fff;">' +
              '<button type="submit" class="primary-btn" style="margin-top:0;">Go</button>' +
            '</form>'
    },
    "google": {
      title: "Google Search",
      html: '<form onsubmit="event.preventDefault(); window.open(\'https://google.com\' + encodeURIComponent(this.q.value), \'_blank\');" style="display:flex;gap:8px;margin-top:12px;">' +
              '<input name="q" type="text" placeholder="Search Google..." style="flex:1;padding:9px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.4);color:#fff;">' +
              '<button type="submit" class="primary-btn" style="margin-top:0;">Search</button>' +
            '</form>'
    },
    "claude": {
      title: "Claude 5.3 AI Workspace",
      html: '<p style="margin-bottom:8px;"><strong>Claude 5.3 Assistant Portal</strong></p>' +
            '<div class="portal-grid">' +
              makeCard("Launch Claude", "Open Claude AI for coding, writing &amp; brainstorming.", "Open Claude", "https://claude.ai") +
            '</div>'
    },
    "gemini": {
      title: "Gemini AI Workspace",
      html: '<p style="margin-bottom:8px;"><strong>Google Gemini Assistant Portal</strong></p>' +
            '<div class="portal-grid">' +
              makeCard("Launch Gemini", "Open Gemini AI directly in a new tab.", "Open Gemini", "https://google.com") +
            '</div>'
    },
    "wallpapers": {
      title: "32 Dynamic Wallpapers",
      html: '<p style="margin-bottom:8px;">Click any wallpaper below to switch live:</p>' +
            '<div id="wp-picker-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;"></div>'
    },
    "security": {
      title: "forgeOS Security Suite",
      html: '<p style="margin-bottom:8px;"><strong>Shield Status:</strong> Active &bull; Panic Cloak Armed</p>' +
            '<div style="display:flex;gap:8px;margin-top:10px;">' +
              '<input id="new-pin-input" type="password" maxlength="6" placeholder="New PIN (4-6 digits)" style="flex:1;padding:7px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.4);color:#fff;">' +
              '<button id="save-pin-btn" class="primary-btn" style="margin-top:0;">Update PIN</button>' +
            '</div>'
    }
  };

  function openAppWindow(appKey) {
    const config = appTemplates[appKey] || { title: appKey, html: "App module loaded." };
    const win = document.createElement("div");
    win.className = "os-window glass-panel";
    win.style.zIndex = ++zCounter;
    win.style.left = Math.min(window.innerWidth - 320, 95 + (zCounter % 5) * 22) + "px";
    win.style.top = Math.min(window.innerHeight - 260, 20 + (zCounter % 5) * 18) + "px";

    win.innerHTML =
      '<div class="win-header">' +
        '<span>' + config.title + '</span>' +
        '<div class="win-controls">' +
          '<button class="win-dot win-close" title="Close"></button>' +
        '</div>' +
      '</div>' +
      '<div class="win-body">' + config.html + '</div>';

    win.addEventListener("mousedown", () => { win.style.zIndex = ++zCounter; });
    win.querySelector(".win-close").addEventListener("click", () => win.remove());

    // Draggable Window Header (Mouse + Touch)
    const header = win.querySelector(".win-header");
    let dragWin = false, offX = 0, offY = 0;

    const startDrag = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      dragWin = true;
      offX = pt.clientX - win.offsetLeft;
      offY = pt.clientY - win.offsetTop;
    };
    const moveDrag = (e) => {
      if (!dragWin) return;
      const pt = e.touches ? e.touches[0] : e;
      win.style.left = (pt.clientX - offX) + "px";
      win.style.top = (pt.clientY - offY) + "px";
    };
    const endDrag = () => { dragWin = false; };

    header.addEventListener("mousedown", startDrag);
    window.addEventListener("mousemove", moveDrag);
    window.addEventListener("mouseup", endDrag);

    header.addEventListener("touchstart", startDrag, { passive: true });
    window.addEventListener("touchmove", moveDrag, { passive: true });
    window.addEventListener("touchend", endDrag);

    windowsContainer.appendChild(win);

    // Special hooks for Wallpapers, Security, & Custom MP4 upload
    if (appKey === "wallpapers") {
      const grid = win.querySelector("#wp-picker-grid");
      wallpaperThemes.forEach((wp, idx) => {
        const btn = document.createElement("button");
        btn.className = "secondary-btn";
        btn.textContent = wp.name;
        btn.addEventListener("click", () => {
          currentWpIndex = idx;
          initWallpaperEngine();
        });
        grid.appendChild(btn);
      });
    }
    if (appKey === "security") {
      win.querySelector("#save-pin-btn").addEventListener("click", () => {
        const val = win.querySelector("#new-pin-input").value.trim();
        if (val.length >= 4) {
          savedPin = val;
          localStorage.setItem("forgeOS_pin", val);
          alert("forgeOS PIN updated!");
        }
      });
    }
    if (appKey === "forge-cloud") {
      const fileInput = win.querySelector("#mp4-upload");
      if (fileInput) {
        fileInput.addEventListener("change", (e) => {
          const file = e.target.files[0];
          if (file) {
            if (wpAnimId) cancelAnimationFrame(wpAnimId);
            wpCanvas.classList.add("hidden");
            wpVideo.src = URL.createObjectURL(file);
            wpVideo.classList.remove("hidden");
            wpNameTag.textContent = "Custom Video: " + file.name;
          }
        });
      }
    }
  }
});


