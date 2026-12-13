/* ================= DOM HELPER ================= */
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

/* ================= EDUCATIONAL PLACE LOGIC ================= */
let currentUnit = "algebra";
let currentGrade = "6";
let solvedCount = 0;
let currentProblem = {};

const unitMeta = {
  algebra: {
    title: "Pre-Algebra: Solving Equations",
    desc: "Isolate the variable x and enter your numerical solution.",
    label: "x ="
  },
  geometry: {
    title: "Geometry & Area",
    desc: "Calculate the area using standard middle-school formulas.",
    label: "Area ="
  },
  fractions: {
    title: "Ratios & Equivalent Values",
    desc: "Solve the proportion for the missing number x.",
    label: "x ="
  },
  drills: {
    title: "Mental Math Speed Drills",
    desc: "Evaluate the expression using order of operations (PEMDAS).",
    label: "Result ="
  }
};

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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
    const a = randInt(2, 9);
    const x = randInt(2, 12);
    const b = randInt(1, 15);
    const c = a * x + b;
    currentProblem = {
      text: `${a}x + ${b} = ${c}`,
      answer: x,
      hint: `Subtract ${b} from both sides (${a}x = ${c - b}), then divide by ${a} to get x = ${x}.`
    };
  } else if (currentUnit === "geometry") {
    const base = randInt(4, 16);
    const height = randInt(4, 14);
    const area = (base * height) / 2;
    currentProblem = {
      text: `Triangle: base = ${base}, height = ${height}`,
      answer: area,
      hint: `Area = 1/2 x base x height -> 0.5 x ${base} x ${height} = ${area}.`
    };
  } else if (currentUnit === "fractions") {
    const mult = randInt(2, 7);
    const num = randInt(2, 9);
    const den = randInt(3, 10);
    currentProblem = {
      text: `${num} / ${den} = x / ${den * mult}`,
      answer: num * mult,
      hint: `Multiply the numerator ${num} by ${mult} to keep the ratio equal.`
    };
  } else {
    const a = randInt(3, 12);
    const b = randInt(2, 8);
    const c = randInt(4, 15);
    const ans = a * b + c;
    currentProblem = {
      text: `${a} x ${b} + ${c}`,
      answer: ans,
      hint: `Multiply ${a} x ${b} = ${a * b} first, then add ${c}.`
    };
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
document.getElementById("answer-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkAnswer();
});
document.getElementById("new-problem-btn").addEventListener("click", generateProblem);
document.getElementById("hint-btn").addEventListener("click", () => {
  document.getElementById("hint-text").classList.toggle("hidden");
});
document.getElementById("clear-pad-btn").addEventListener("click", () => {
  document.getElementById("scratchpad").value = "";
});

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

  const desktopEl = el("div", { id: "forge-desktop", className: "forge-desktop hidden" }, [
    el("canvas", { id: "samurai-canvas" }),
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
            el("div", { className: "widget-icon-box", text: "M" }),
            el("div", {}, [el("div", { className: "widget-title", text: "Ambient Synth" }), el("div", { className: "widget-sub", text: "Click to open Audio Deck" })])
          ]),
          el("span", { text: ">" })
        ])
      ]),
      el("div", {}, [
        el("div", { className: "widget-header-row" }, [el("span", { text: "CONSOLE EMULATOR" }), el("span", { text: "SUBSYSTEM" })]),
        el("div", { className: "glass-widget", onclick: () => openForgeWindow("emulator") }, [
          el("div", { className: "widget-info" }, [
            el("div", { className: "widget-icon-box", text: "C" }),
            el("div", {}, [el("div", { className: "widget-title", text: "Subsystem Ready" }), el("div", { className: "widget-sub", text: "GBA / SNES / NES / PS1" })])
          ]),
          el("span", { text: ">" })
        ])
      ]),
      el("div", {}, [
        el("div", { className: "widget-header-row" }, [el("span", { text: "SYSTEM UPDATE" }), el("span", { text: "PATCHES" })]),
        el("div", { className: "glass-widget", onclick: () => openForgeWindow("changelog") }, [
          el("div", { className: "widget-info" }, [
            el("div", { className: "widget-icon-box", text: "U" }),
            el("div", {}, [el("div", { className: "widget-title", text: "View Changelog" }), el("div", { className: "widget-sub", text: "Clean Rebuild - 60 FPS" })])
          ]),
          el("span", { text: ">" })
        ])
      ])
    ]),
    el("div", { id: "fps-badge", className: "fps-badge", text: "60 FPS" }),
    el("div", { className: "dock-wrapper" }, [
      el("div", { className: "dock-left-bubble" }, [
        el("button", { className: "dock-app-box", title: "Forge App Launcher", text: "F", onclick: () => openForgeWindow("launcher") })
      ]),
      el("div", { className: "dock-main-bubble" }, [
        el("button", { className: "dock-app-box", title: "Web Navigator", text: "W", onclick: () => openForgeWindow("browser") }),
        el("button", { className: "dock-app-box", title: "Console Emulator", text: "E", onclick: () => openForgeWindow("emulator") }),
        el("button", { className: "dock-app-box", title: "Audio Deck", text: "A", onclick: () => openForgeWindow("media") }),
        el("button", { className: "dock-app-box", title: "Forge Terminal", text: "T", onclick: () => openForgeWindow("terminal") }),
        el("button", { className: "dock-app-box", title: "Settings", text: "S", onclick: () => openForgeWindow("settings") })
      ])
    ])
  ]);

  mount.append(bootEl, kernelEl, lockEl, desktopEl);
  initBootAndClock();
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
      "  load_shader_loop(SAMURAI_BAMBOO_MIST);",
      "  [OK] forgeOS desktop ready."
    ];
    let idx = 0;
    kernelEl.innerHTML = "";
    const timer = setInterval(() => {
      if (idx < lines.length) {
        kernelEl.appendChild(el("div", { text: lines[idx++] }));
      } else {
        clearInterval(timer);
        setTimeout(goToLock, 450);
      }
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
    startSamuraiLoop();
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

function startSamuraiLoop() {
  const canvas = document.getElementById("samurai-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const stalks = Array.from({ length: 18 }, (_, i) => ({
    x: (i / 18) * window.innerWidth * 0.65 + Math.random() * 40,
    width: 6 + Math.random() * 10,
    speed: 0.008 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.12 + Math.random() * 0.25
  }));

  const particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: 0.4 + Math.random() * 0.8,
    vy: -0.2 + Math.random() * 0.5,
    size: 1.5 + Math.random() * 2.5
  }));

  let t = 0;
  let lastTime = performance.now();
  let frames = 0;

  function animate(now) {
    t += 1;
    frames++;
    if (now - lastTime >= 1000) {
      const fpsEl = document.getElementById("fps-badge");
      if (fpsEl) fpsEl.textContent = frames + " FPS";
      frames = 0;
      lastTime = now;
    }

    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createRadialGradient(w * 0.62, h * 0.42, 40, w * 0.5, h * 0.5, w * 0.85);
    grad.addColorStop(0, "#272a30");
    grad.addColorStop(0.55, "#111317");
    grad.addColorStop(1, "#050608");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    stalks.forEach((s) => {
      const sway = Math.sin(t * s.speed + s.phase) * 18;
      ctx.strokeStyle = `rgba(180, 190, 200, ${s.alpha})`;
      ctx.lineWidth = s.width;
      ctx.beginPath();
      ctx.moveTo(s.x, h);
      ctx.quadraticCurveTo(s.x + sway * 0.5, h * 0.5, s.x + sway, 0);
      ctx.stroke();

      for (let ny = h * 0.2; ny < h; ny += 110) {
        const nx = s.x + sway * (1 - ny / h);
        ctx.fillStyle = `rgba(220, 230, 240, ${s.alpha * 1.3})`;
        ctx.fillRect(nx - s.width * 0.7, ny, s.width * 1.4, 2);
      }
    });

    const sx = w * 0.64;
    const sy = h * 0.82;
    const breathe = Math.sin(t * 0.03) * 3;

    ctx.save();
    ctx.fillStyle = "#07080a";
    ctx.beginPath();
    ctx.moveTo(sx - 55, h);
    ctx.lineTo(sx - 25, sy - 110 + breathe);
    ctx.lineTo(sx + 25, sy - 115 + breathe);
    ctx.lineTo(sx + 70, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sx - 4, sy - 132 + breathe, 18, 0, Math.PI * 2);
    ctx.fill();

    const scarfWave = Math.sin(t * 0.06) * 12;
    ctx.strokeStyle = "#090a0d";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(sx + 8, sy - 125 + breathe);
    ctx.quadraticCurveTo(sx + 55, sy - 135 + scarfWave, sx + 105, sy - 115 - scarfWave);
    ctx.stroke();

    ctx.strokeStyle = "rgba(226, 232, 240, 0.75)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sx - 20, sy - 92 + breathe);
    ctx.lineTo(sx - 240, sy - 145 + breathe * 0.6);
    ctx.stroke();
    ctx.restore();

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy + Math.sin(t * 0.02 + p.x * 0.01) * 0.3;
      if (p.x > w) p.x = 0;
      if (p.y > h) p.y = 0;
      if (p.y < 0) p.y = h;

      ctx.fillStyle = "rgba(226, 232, 240, 0.25)";
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size * 1.8, p.size * 0.7, 0.4, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

function openForgeWindow(type) {
  const desktop = document.getElementById("forge-desktop");
  const existing = document.getElementById("win-" + type);
  if (existing) {
    existing.style.zIndex = ++topZ;
    return;
  }

  const titleEl = el("div", { className: "win-title", text: type.toUpperCase() });
  const body = el("div", { className: "win-body" });

  if (type === "browser") {
    const input = el("input", {
      id: "nav-url-input",
      placeholder: "Search DuckDuckGo or enter URL...",
      style: "flex:1;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);background:rgba(0,0,0,0.4);color:#fff;"
    });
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
  } else {
    body.append(el("p", { text: "Module [" + type.toUpperCase() + "] active inside forgeOS." }));
  }

  const win = el("div", {
    id: "win-" + type,
    className: "forge-window",
    style: `z-index:${++topZ};left:${320 + Math.random() * 60}px;top:${100 + Math.random() * 40}px;`,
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
  win.querySelector(".win-titlebar").addEventListener("mousedown", (e) => {
    dragging = true;
    ox = e.clientX - win.offsetLeft;
    oy = e.clientY - win.offsetTop;
  });
  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    win.style.left = e.clientX - ox + "px";
    win.style.top = e.clientY - oy + "px";
  });
  window.addEventListener("mouseup", () => { dragging = false; });

  desktop.appendChild(win);
}
