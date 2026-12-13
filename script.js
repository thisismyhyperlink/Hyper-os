/* ================= DOM & SVG HELPERS ================= */
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "className") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "style") node.style.cssText = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  });
  children.forEach((c) => {
    if (typeof c === "string") node.appendChild(document.createTextNode(c));
    else if (c) node.appendChild(c);
  });
  return node;
}

function svgIcon(paths) {
  const ns = "http://w3.org";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "21");
  svg.setAttribute("height", "21");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.9");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  paths.forEach(([tag, attrs]) => {
    const p = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => p.setAttribute(k, v));
    svg.appendChild(p);
  });
  return svg;
}

const ICONS = {
  grid: () => svgIcon([["rect", { x: 3, y: 3, width: 7, height: 7, rx: 1.5 }], ["rect", { x: 14, y: 3, width: 7, height: 7, rx: 1.5 }], ["rect", { x: 3, y: 14, width: 7, height: 7, rx: 1.5 }], ["rect", { x: 14, y: 14, width: 7, height: 7, rx: 1.5 }]]),
  globe: () => svgIcon([["circle", { cx: 12, cy: 12, r: 9 }], ["line", { x1: 3.6, y1: 9, x2: 20.4, y2: 9 }], ["line", { x1: 3.6, y1: 15, x2: 20.4, y2: 15 }], ["path", { d: "M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" }]]),
  gamepad: () => svgIcon([["rect", { x: 2, y: 6, width: 20, height: 12, rx: 4 }], ["line", { x1: 6, y1: 12, x2: 10, y2: 12 }], ["line", { x1: 8, y1: 10, x2: 8, y2: 14 }], ["circle", { cx: 15, cy: 11, r: 1 }], ["circle", { cx: 17.5, cy: 13, r: 1 }]]),
  music: () => svgIcon([["path", { d: "M9 18V5l12-2v13" }], ["circle", { cx: 6, cy: 18, r: 3 }], ["circle", { cx: 18, cy: 16, r: 3 }]]),
  terminal: () => svgIcon([["polyline", { points: "4 17 10 11 4 5" }], ["line", { x1: 12, y1: 19, x2: 20, y2: 19 }]]),
  settings: () => svgIcon([["circle", { cx: 12, cy: 12, r: 3 }], ["path", { d: "M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" }]])
};

/* ================= EDUCATIONAL PLACE LOGIC ================= */
let currentUnit = "algebra";
let currentGrade = "6";
let solvedCount = 0;
let currentProblem = {};

const unitMeta = {
  algebra: { title: "Pre-Algebra: Solving Equations", desc: "Isolate the variable x and enter your numerical solution.", label: "x =" },
  geometry: { title: "Geometry & Area", desc: "Calculate the area using standard middle-school formulas.", label: "Area =" },
  fractions: { title: "Ratios & Equivalent Values", desc: "Solve the proportion for the missing number x.", label: "x =" },
  drills: { title: "Mental Math Speed Drills", desc: "Evaluate the expression using order of operations (PEMDAS).", label: "Result =" }
};

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function generateProblem() {
  const feedback = document.getElementById("feedback-box");
  const hintText = document.getElementById("hint-text");
  const input = document.getElementById("answer-input");
  feedback.className = "feedback-box hidden";
  hintText.classList.add("hidden");
  input.value = "";

  const meta = unitMeta[currentUnit];
  document.getElementById("unit-title").textContent = meta.title;
  document.getElementById("unit-desc").textContent = meta.desc;
  document.querySelector(".answer-row label").textContent = meta.label;
  document.getElementById("problem-tag").textContent = currentGrade + "th Grade | " + currentUnit.toUpperCase();

  if (currentUnit === "algebra") {
    const a = randInt(2, 9), x = randInt(2, 12), b = randInt(1, 15), c = a * x + b;
    currentProblem = { text: `${a}x + ${b} = ${c}`, answer: x, hint: `Subtract ${b} from both sides (${a}x = ${c - b}), then divide by ${a} to get x = ${x}.` };
  } else if (currentUnit === "geometry") {
    const base = randInt(4, 16), height = randInt(4, 14), area = (base * height) / 2;
    currentProblem = { text: `Triangle: base = ${base}, height = ${height}`, answer: area, hint: `Area = 1/2 x base x height -> 0.5 x ${base} x ${height} = ${area}.` };
  } else if (currentUnit === "fractions") {
    const mult = randInt(2, 7), num = randInt(2, 9), den = randInt(3, 10);
    currentProblem = { text: `${num} / ${den} = x / ${den * mult}`, answer: num * mult, hint: `Multiply the numerator ${num} by ${mult} to keep the ratio equal.` };
  } else {
    const a = randInt(3, 12), b = randInt(2, 8), c = randInt(4, 15);
    currentProblem = { text: `${a} x ${b} + ${c}`, answer: a * b + c, hint: `Multiply ${a} x ${b} = ${a * b} first, then add ${c}.` };
  }

  document.getElementById("problem-text").textContent = currentProblem.text;
  document.getElementById("hint-text").textContent = currentProblem.hint;
}

function checkAnswer() {
  const userVal = parseFloat(document.getElementById("answer-input").value);
  const feedback = document.getElementById("feedback-box");
  if (Number.isNaN(userVal)) return;
  feedback.classList.remove("hidden", "correct", "wrong");
  if (userVal === currentProblem.answer) {
    solvedCount++;
    document.getElementById("solved-count").textContent = solvedCount;
    feedback.classList.add("correct");
    feedback.textContent = "Correct! Click 'New Problem' to keep practicing.";
  } else {
    feedback.classList.add("wrong");
    feedback.textContent = "Not quite. Check the step-by-step hint and try again.";
  }
}

document.querySelectorAll(".nav-item[data-unit]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentUnit = btn.dataset.unit;
    generateProblem();
  });
});

document.querySelectorAll(".grade-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".grade-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentGrade = btn.dataset.grade;
    generateProblem();
  });
});

document.getElementById("check-btn").addEventListener("click", checkAnswer);
document.getElementById("answer-input").addEventListener("keydown", (e) => { if (e.key === "Enter") checkAnswer(); });
document.getElementById("new-problem-btn").addEventListener("click", generateProblem);
document.getElementById("hint-btn").addEventListener("click", () => document.getElementById("hint-text").classList.toggle("hidden"));
document.getElementById("clear-pad-btn").addEventListener("click", () => { document.getElementById("scratchpad").value = ""; });
generateProblem();
/* ================= FORGEOS MOUNT & ENGINE ================= */
document.getElementById("somewhere-else-btn").addEventListener("click", launchForgeOS);

let topZ = 30;
let enterPressCount = 0;

function launchForgeOS() {
  document.getElementById("edu-shell").classList.add("hidden");
  const mount = document.getElementById("forge-mount");
  mount.classList.remove("hidden");
  mount.innerHTML = "";
  document.title = "forgeOS";

  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  const todayWord = days[new Date().getDay()].split("").join(" ");

  const bootEl = el("div", { id: "forge-boot", className: "forge-boot" }, [
    el("div", { className: "forge-wordmark", text: "FORGE OS" }),
    el("div", { className: "forge-divider" }),
    el("button", { id: "forge-start-btn", className: "forge-start-btn", text: "START" }),
    el("p", { className: "forge-skip-hint", text: "Press ENTER twice to skip" })
  ]);

  const kernelEl = el("div", { id: "kernel-stream", className: "kernel-stream hidden" });

  const lockEl = el("div", { id: "forge-lock", className: "forge-lock hidden" }, [
    el("div", { className: "lock-top-pills" }, [
      el("span", { className: "hud-pill", text: "100%" }),
      el("button", { id: "mode-cycle-btn", className: "hud-pill", text: "Modes: Samurai Mist" })
    ]),
    el("div", { id: "lock-clock", className: "lock-clock", text: "18:00" }),
    el("div", { className: "lock-card" }, [
      el("div", { className: "lock-avatar", text: "F" }),
      el("div", { className: "lock-greeting", text: "Welcome back, Operator" }),
      el("div", { className: "lock-sub", text: "forgeOS Desktop Environment" }),
      el("button", { id: "unlock-btn", className: "unlock-btn", text: "Unlock ->" }),
      el("button", { id: "return-edu-btn", className: "lock-cancel", text: "Return to Study View" })
    ])
  ]);

  const bgVideo = el("video", { id: "forge-bg-video", className: "wallpaper-layer hidden", autoplay: "true", loop: "true", muted: "true", playsinline: "true", src: "bg.mp4" });
  bgVideo.addEventListener("loadeddata", () => bgVideo.classList.remove("hidden"));

  const bgImg = el("img", { id: "forge-bg-img", className: "wallpaper-layer hidden", src: "bg.jpg" });
  bgImg.addEventListener("load", () => bgImg.classList.remove("hidden"));

  const desktopEl = el("div", { id: "forge-desktop", className: "forge-desktop hidden" }, [
    bgImg,
    bgVideo,
    el("div", { className: "hud-vignette" }),
    el("header", { className: "hud-topbar" }, [
      el("div", { className: "hud-left-status" }, [el("span", { id: "hud-clock", text: "18:00" })]),
      el("div", { className: "hud-day-header", text: todayWord }),
      el("div", { className: "hud-right-status" }, [
        el("span", { className: "hud-pill", text: "100%" }),
        el("button", { id: "quick-cloak-btn", className: "hud-pill", text: "Study Mode" })
      ])
    ]),
    el("div", { className: "hud-widget-col-left" }, [
      el("div", { className: "widget-header-row" }, [el("span", { text: "FORGE HUB" }), el("span", { text: "QUICK LAUNCH" })]),
      el("div", { className: "glass-widget", style: "cursor:default;" }, [
        el("div", { className: "hub-grid" }, [
          el("div", { className: "hub-tile", onclick: () => openForgeWindow("browser") }, [
            el("h4", { text: "Web Navigator" }),
            el("p", { text: "Multi-engine search" }),
            el("span", { className: "hub-pill", text: "Open" })
          ]),
          el("div", { className: "hub-tile", onclick: () => openForgeWindow("emulator") }, [
            el("h4", { text: "Console Space" }),
            el("p", { text: "Retro subsystem" }),
            el("span", { className: "hub-pill", text: "Load" })
          ])
        ])
      ])
    ]),
    el("div", { className: "hud-widget-col-right" }, [
      el("div", {}, [
        el("div", { className: "widget-header-row" }, [el("span", { text: "MEDIA" }), el("span", { text: "AUDIO DECK" })]),
        el("div", { className: "glass-widget", onclick: () => openForgeWindow("media") }, [
          el("div", { className: "widget-info" }, [
            el("div", { className: "widget-icon-box" }, [ICONS.music()]),
            el("div", {}, [el("div", { className: "widget-title", text: "Ambient Synth" }), el("div", { className: "widget-sub", text: "Click to open Audio Deck" })])
          ]),
          el("span", { text: ">" })
        ])
      ]),
      el("div", {}, [
        el("div", { className: "widget-header-row" }, [el("span", { text: "CONSOLE EMULATOR" }), el("span", { text: "SUBSYSTEM" })]),
        el("div", { className: "glass-widget", onclick: () => openForgeWindow("emulator") }, [
          el("div", { className: "widget-info" }, [
            el("div", { className: "widget-icon-box" }, [ICONS.gamepad()]),
            el("div", {}, [el("div", { className: "widget-title", text: "Subsystem Ready" }), el("div", { className: "widget-sub", text: "GBA / SNES / NES / PS1" })])
          ]),
          el("span", { text: ">" })
        ])
      ]),
      el("div", {}, [
        el("div", { className: "widget-header-row" }, [el("span", { text: "WALLPAPER" }), el("span", { text: "CUSTOMIZE" })]),
        el("div", { className: "glass-widget", onclick: () => openForgeWindow("settings") }, [
          el("div", { className: "widget-info" }, [
            el("div", { className: "widget-icon-box" }, [ICONS.settings()]),
            el("div", {}, [el("div", { className: "widget-title", text: "Wallpaper & Loop" }), el("div", { className: "widget-sub", text: "Set image or video loop" })])
          ]),
          el("span", { text: ">" })
        ])
      ])
    ]),
    el("div", { id: "fps-badge", className: "fps-badge", text: "60 FPS" }),
    el("div", { className: "dock-wrapper" }, [
      el("div", { className: "dock-left-bubble" }, [
        el("button", { className: "dock-app-box", title: "Forge Launcher", onclick: () => openForgeWindow("launcher") }, [ICONS.grid()])
      ]),
      el("div", { className: "dock-main-bubble" }, [
        el("button", { className: "dock-app-box", title: "Web Navigator", onclick: () => openForgeWindow("browser") }, [ICONS.globe()]),
        el("button", { className: "dock-app-box", title: "Console Emulator", onclick: () => openForgeWindow("emulator") }, [ICONS.gamepad()]),
        el("button", { className: "dock-app-box", title: "Audio Deck", onclick: () => openForgeWindow("media") }, [ICONS.music()]),
        el("button", { className: "dock-app-box", title: "Forge Terminal", onclick: () => openForgeWindow("terminal") }, [ICONS.terminal()]),
        el("button", { className: "dock-app-box", title: "Wallpaper & Settings", onclick: () => openForgeWindow("settings") }, [ICONS.settings()])
      ])
    ])
  ]);

  mount.append(bootEl, kernelEl, lockEl, desktopEl);

  const savedBg = localStorage.getItem("forge_bg_url");
  if (savedBg) applyWallpaper(savedBg);

  initBootAndClock();
}
function applyWallpaper(url) {
  const vid = document.getElementById("forge-bg-video");
  const img = document.getElementById("forge-bg-img");
  if (!vid || !img) return;
  if (url.match(/\.(mp4|webm|mov)(\?|$)/i) || url.startsWith("data:video")) {
    img.classList.add("hidden");
    vid.src = url;
    vid.classList.remove("hidden");
  } else {
    vid.classList.add("hidden");
    img.src = url;
    img.classList.remove("hidden");
  }
}

function initBootAndClock() {
  const startBtn = document.getElementById("forge-start-btn");
  const bootEl = document.getElementById("forge-boot");
  const kernelEl = document.getElementById("kernel-stream");
  const lockEl = document.getElementById("forge-lock");
  const desktopEl = document.getElementById("forge-desktop");

  function goToLock() {
    bootEl.classList.add("hidden");
    kernelEl.classList.add("hidden");
    lockEl.classList.remove("hidden");
  }

  startBtn.addEventListener("click", () => {
    bootEl.classList.add("hidden");
    kernelEl.classList.remove("hidden");
    const lines = [
      "forge_kernel init_groups = { .usage = ATOMIC_INIT(2) };",
      "struct forge_hypervisor *hv_alloc(int cores) {",
      "  mount_subsystem(CONSOLE_SPACE);",
      "  load_compositor(GLASS_DOCK_ENGINE);",
      "  [OK] forgeOS desktop ready."
    ];
    let idx = 0;
    kernelEl.innerHTML = "";
    const timer = setInterval(() => {
      if (idx < lines.length) kernelEl.appendChild(el("div", { text: lines[idx++] }));
      else { clearInterval(timer); setTimeout(goToLock, 450); }
    }, 220);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !bootEl.classList.contains("hidden")) {
      enterPressCount++;
      if (enterPressCount >= 2) goToLock();
    }
  });

  document.getElementById("unlock-btn").addEventListener("click", () => {
    lockEl.classList.add("hidden");
    desktopEl.classList.remove("hidden");
  });

  const returnToEdu = () => {
    document.getElementById("forge-mount").classList.add("hidden");
    document.getElementById("edu-shell").classList.remove("hidden");
    document.title = "Educational Place — Middle School Math Practice";
  };

  document.getElementById("return-edu-btn").addEventListener("click", returnToEdu);
  document.getElementById("quick-cloak-btn").addEventListener("click", returnToEdu);

  const updateClock = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const lc = document.getElementById("lock-clock");
    const hc = document.getElementById("hud-clock");
    if (lc) lc.textContent = `${hh}:${mm}`;
    if (hc) hc.textContent = `${hh}:${mm}`;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

function openForgeWindow(type) {
  const desktop = document.getElementById("forge-desktop");
  const existing = document.getElementById("win-" + type);
  if (existing) { existing.style.zIndex = ++topZ; return; }

  const titleEl = el("div", { className: "win-title", text: type.toUpperCase() });
  const body = el("div", { className: "win-body" });

  if (type === "browser") {
    titleEl.textContent = "WEB NAVIGATOR";
    const input = el("input", { placeholder: "Search DuckDuckGo or enter URL...", style: "flex:1;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.18);background:rgba(0,0,0,0.45);color:#fff;" });
    const goBtn = el("button", {
      text: "Go",
      style: "padding:10px 16px;border-radius:8px;border:none;background:#fff;color:#000;font-weight:700;cursor:pointer;",
      onclick: () => {
        const q = input.value.trim();
        if (!q) return;
        window.open(q.startsWith("http") ? q : "https://duckduckgo.com" + encodeURIComponent(q), "_blank");
      }
    });
    body.append(el("div", { style: "display:flex;gap:8px;margin-bottom:14px;" }, [input, goBtn]));
  } else if (type === "settings") {
    titleEl.textContent = "WALLPAPER & LOOP SETTINGS";
    const urlInput = el("input", { placeholder: "Paste image or .mp4 video URL...", style: "flex:1;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.18);background:rgba(0,0,0,0.45);color:#fff;" });
    const applyBtn = el("button", {
      text: "Apply",
      style: "padding:10px 16px;border-radius:8px;border:none;background:#fff;color:#000;font-weight:700;cursor:pointer;",
      onclick: () => {
        const u = urlInput.value.trim();
        if (!u) return;
        localStorage.setItem("forge_bg_url", u);
        applyWallpaper(u);
      }
    });
    const fileInput = el("input", { type: "file", accept: "image/*,video/mp4,video/webm", style: "margin-top:12px;color:#cbd5e1;" });
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      applyWallpaper(URL.createObjectURL(file));
    });
    body.append(
      el("p", { style: "margin-bottom:10px;color:#cbd5e1;", text: "Upload a wallpaper/video from your iPad or paste any direct image/.mp4 link (or upload bg.jpg / bg.mp4 directly to your GitHub repo):" }),
      el("div", { style: "display:flex;gap:8px;" }, [urlInput, applyBtn]),
      fileInput
    );
  } else {
    body.append(el("p", { text: "Module [" + type.toUpperCase() + "] active inside forgeOS." }));
  }

  const win = el("div", {
    id: "win-" + type,
    className: "forge-window",
    style: `z-index:${++topZ};left:${320 + Math.random() * 50}px;top:${95 + Math.random() * 35}px;`,
    onmousedown: () => { win.style.zIndex = ++topZ; }
  }, [
    el("div", { className: "win-titlebar" }, [
      el("div", { className: "win-dots" }, [
        el("button", { className: "win-dot dot-close", onclick: () => win.remove() }),
        el("button", { className: "win-dot dot-min" }),
        el("button", { className: "win-dot dot-max" })
      ]),
      titleEl,
      el("div", { style: "width:36px;" })
    ]),
    body
  ]);

  let dragging = false, ox = 0, oy = 0;
  win.querySelector(".win-titlebar").addEventListener("mousedown", (e) => { dragging = true; ox = e.clientX - win.offsetLeft; oy = e.clientY - win.offsetTop; });
  window.addEventListener("mousemove", (e) => { if (!dragging) return; win.style.left = e.clientX - ox + "px"; win.style.top = e.clientY - oy + "px"; });
  window.addEventListener("mouseup", () => { dragging = false; });

  desktop.appendChild(win);
}
