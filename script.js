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
  document.getElementById("problem-tag").textContent = `${currentGrade}th Grade • ${currentUnit.toUpperCase()}`;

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
      hint: `Area = 1/2 × base × height → 0.5 × ${base} × ${height} = ${area}.`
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
      text: `${a} × ${b} + ${c}`,
      answer: ans,
      hint: `Multiply ${a} × ${b} = ${a * b} first, then add ${c}.`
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
  document.title = "forgeOS";

  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  const todayWord = days[new Date().getDay()].split("").join(" ");

  mount.innerHTML = `
    <!-- BOOT SPLASH -->
    <div id="forge-boot" class="forge-boot">
      <div class="forge-wordmark">FORGE OS</div>
      <div class="forge-divider"></div>
      <button id="forge-start-btn" class="forge-start-btn">START</button>
      <p class="forge-skip-hint">Press ENTER twice to skip</p>
    </div>

    <!-- KERNEL STREAM -->
    <div id="kernel-stream" class="kernel-stream hidden"></div>

    <!-- LOCK SCREEN -->
    <div id="forge-lock" class="forge-lock hidden">
      <div class="lock-top-pills">
        <span class="hud-pill">100%</span>
        <button id="mode-cycle-btn" class="hud-pill">Modes: Samurai Mist</button>
      </div>
      <div id="lock-clock" class="lock-clock">17:47</div>
      <div class="lock-card">
        <div class="lock-avatar">F</div>
        <div class="lock-greeting">Welcome back, Operator</div>
        <div class="lock-sub">forgeOS Desktop Environment</div>
        <button id="unlock-btn" class="unlock-btn">Unlock →</button>
        <button id="return-edu-btn" class="lock-cancel">Return to Study View</button>
      </div>
    </div>

    <!-- DESKTOP HUD -->
    <div id="forge-desktop" class="forge-desktop hidden">
      <canvas id="samurai-canvas"></canvas>

      <header class="hud-topbar">
        <div class="hud-left-status">
          <span id="hud-clock">17:47</span>
        </div>
        <div class="hud-day-header">${todayWord}</div>
        <div class="hud-right-status">
          <span class="hud-pill">100%</span>
          <button id="quick-cloak-btn" class="hud-pill" title="Return to Educational Place">Study Mode</button>
        </div>
      </header>

      <!-- LEFT HUD CARD: FORGE HUB -->
      <div class="hud-widget-col-left">
        <div class="widget-header-row">
          <span>FORGE HUB</span>
          <span>QUICK LAUNCH</span>
        </div>
        <div class="glass-widget" style="cursor: default;">
          <div class="hub-grid">
            <div class="hub-tile" onclick="openForgeWindow('browser')">
              <h4>Web Navigator</h4>
              <p>Multi-engine search</p>
              <span class="hub-pill">▶ Open</span>
            </div>
            <div class="hub-tile" onclick="openForgeWindow('emulator')">
              <h4>Console Space</h4>
              <p>Retro subsystem</p>
              <span class="hub-pill">▶ Load</span>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT HUD CARDS -->
      <div class="hud-widget-col-right">
        <div>
          <div class="widget-header-row"><span>MEDIA</span><span>AUDIO DECK</span></div>
          <div class="glass-widget" onclick="openForgeWindow('media')">
            <div class="widget-info">
              <div class="widget-icon-box">♫</div>
              <div>
                <div class="widget-title" id="media-status-title">Ambient Synth</div>
                <div class="widget-sub">Click to open Audio Deck</div>
              </div>
            </div>
            <span>›</span>
          </div>
        </div>

        <div>
          <div class="widget-header-row"><span>CONSOLE EMULATOR</span><span>SUBSYSTEM</span></div>
          <div class="glass-widget" onclick="openForgeWindow('emulator')">
            <div class="widget-info">
              <div class="widget-icon-box">⌘</div>
              <div>
                <div class="widget-title">Subsystem Ready</div>
                <div class="widget-sub">GBA • SNES • NES • PS1</div>
              </div>
            </div>
            <span>›</span>
          </div>
        </div>

        <div>
          <div class="widget-header-row"><span>SYSTEM UPDATE</span><span>PATCHES</span></div>
          <div class="glass-widget" onclick="openForgeWindow('changelog')">
            <div class="widget-info">
              <div class="widget-icon-box">⚡</div>
              <div>
                <div class="widget-title">View Changelog</div>
                <div class="widget-sub">Clean Rebuild • 60 FPS</div>
              </div>
            </div>
            <span>›</span>
          </div>
        </div>
      </div>

      <div id="fps-badge" class="fps-badge">● 60 FPS</div>

      <!-- BUBBLY BOTTOM DOCK WITH DETACHED LEFT LAUNCHER BOX -->
      <div class="dock-wrapper">
        <div class="dock-left-bubble">
          <button class="dock-app-box" title="Forge App Launcher" onclick="openForgeWindow('launcher')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" rx="1.5"/>
              <rect x="14" y="3" width="7" height="7" rx="1.5"/>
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
const line = document.createElement("div");
line.textContent = lines[idx++];
kernelEl.appendChild(line);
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
setInterval(() => {
const now = new Date();
const hh = String(now.getHours()).padStart(2, "0");
const mm = String(now.getMinutes()).padStart(2, "0");
const lc = document.getElementById("lock-clock");
const hc = document.getElementById("hud-clock");
if (lc) lc.textContent = ${hh}:${mm};
if (hc) hc.textContent = ${hh}:${mm};
}, 1000);
}
/* ================= ANIMATED SAMURAI BAMBOO-MIST LOOP ================= */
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
if (fpsEl) fpsEl.textContent = ● ${frames} FPS;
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
ctx.strokeStyle = rgba(180, 190, 200, ${s.alpha});
ctx.lineWidth = s.width;
ctx.beginPath();
ctx.moveTo(s.x, h);
ctx.quadraticCurveTo(s.x + sway * 0.5, h * 0.5, s.x + sway, 0);
ctx.stroke();
for (let ny = h * 0.2; ny < h; ny += 110) {
const nx = s.x + sway * (1 - ny / h);
ctx.fillStyle = rgba(220, 230, 240, ${s.alpha * 1.3});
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
/* ================= DRAGGABLE DESKTOP WINDOWS ================= */
function openForgeWindow(type) {
const desktop = document.getElementById("forge-desktop");
const existing = document.getElementById("win-" + type);
if (existing) {
existing.style.zIndex = ++topZ;
return;
}
const win = document.createElement("div");
win.id = "win-" + type;
win.className = "forge-window";
win.style.zIndex = ++topZ;
win.style.left = (320 + Math.random() * 60) + "px";
win.style.top = (100 + Math.random() * 40) + "px";
const bar = document.createElement("div");
bar.className = "win-titlebar";
const dots = document.createElement("div");
dots.className = "win-dots";
const closeBtn = document.createElement("button");
closeBtn.className = "win-dot dot-close";
closeBtn.onclick = () => win.remove();
const minBtn = document.createElement("button");
minBtn.className = "win-dot dot-min";
const maxBtn = document.createElement("button");
maxBtn.className = "win-dot dot-max";
dots.append(closeBtn, minBtn, maxBtn);
const titleEl = document.createElement("div");
titleEl.className = "win-title";
const spacer = document.createElement("div");
spacer.style.width = "36px";
bar.append(dots, titleEl, spacer);
const body = document.createElement("div");
body.className = "win-body";
if (type === "browser") {
titleEl.textContent = "WEB NAVIGATOR";
const row = document.createElement("div");
row.style.cssText = "display:flex;gap:8px;margin-bottom:14px;";
const input = document.createElement("input");
input.id = "nav-url-input";
input.placeholder = "Search DuckDuckGo or enter URL...";
input.style.cssText = "flex:1;padding:10px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);background:rgba(0,0,0,0.4);color:#fff;";
const goBtn = document.createElement("button");
goBtn.textContent = "Go";
goBtn.style.cssText = "padding:10px 16px;border-radius:8px;border:none;background:#fff;color:#000;font-weight:700;cursor:pointer;";
goBtn.onclick = runBrowserSearch;
row.append(input, goBtn);
const note = document.createElement("p");
note.style.cssText = "color:#94a3b8;font-size:12px;";
note.textContent = "Quick Portals: Poki • CrazyGames • GitHub • EmulatorJS";
body.append(row, note);
} else if (type === "emulator") {
titleEl.textContent = "CONSOLE EMULATOR // SUBSYSTEM";
const p = document.createElement("p");
p.style.marginBottom = "12px";
p.textContent = "Drop a .gba, .nes, or .smc ROM file or connect your emulator engine here.";
const box = document.createElement("div");
box.style.cssText = "border:1px dashed rgba(255,255,255,0.25);border-radius:12px;padding:32px;text-align:center;color:#94a3b8;";
box.textContent = "Subsystem Standby — Ready for ROM input";
body.append(p, box);
} else if (type === "media") {
titleEl.textContent = "AUDIO DECK";
const p1 = document.createElement("p");
p1.style.fontWeight = "700";
p1.textContent = "Midnight Bamboo (Ambient Loop)";
const p2 = document.createElement("p");
p2.style.cssText = "color:#94a3b8;font-size:12px;margin-top:6px;";
p2.textContent = "Web Audio API synthesizer ready for focus sessions.";
body.append(p1, p2);
} else if (type === "terminal") {
titleEl.textContent = "FORGE TERMINAL";
const pre = document.createElement("pre");
pre.style.cssText = "font-family:monospace;color:#a7f3d0;line-height:1.6;";
pre.textContent = "forgeOS [Rebuild Edition]\n> status: ONLINE\n> renderer: Canvas2D Samurai Mist (60 FPS)\n> dock: Glassmorphic Squircle Layout";
body.append(pre);
} else if (type === "changelog") {
titleEl.textContent = "SYSTEM UPDATE // CHANGELOG";
const ul = document.createElement("ul");
ul.style.cssText = "padding-left:18px;line-height:1.8;color:#cbd5e1;";
[
"Rebuilt forgeOS from scratch with zero legacy bloat",
"Added animated Samurai bamboo-mist procedural canvas loop",
"Built bubbly frosted-glass bottom dock with detached left launcher",
"Integrated Educational Place front-door module"
].forEach((item) => {
const li = document.createElement("li");
li.textContent = item;
ul.appendChild(li);
});
body.append(ul);
} else if (type === "settings") {
titleEl.textContent = "THEMES & SETTINGS";
const p1 = document.createElement("p");
p1.textContent = "Active Backdrop: Samurai Mist (Animated Loop)";
const p2 = document.createElement("p");
p2.style.cssText = "color:#94a3b8;font-size:12px;margin-top:8px;";
p2.textContent = "Desktop-first window manager active. Drag any window titlebar to reposition.";
body.append(p1, p2);
} else {
titleEl.textContent = "FORGE // APP LAUNCHER";
const p = document.createElement("p");
p.style.cssText = "margin-bottom:14px;color:#94a3b8;";
p.textContent = "Select a module to launch:";
const grid = document.createElement("div");
grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:12px;";
[
["browser", "Web Navigator", "Search & browse portals"],
["emulator", "Console Emulator", "Load retro ROMs"],
["media", "Audio Deck", "Ambient synth tracks"],
["terminal", "Forge Terminal", "System diagnostics"]
].forEach(([key, name, sub]) => {
const tile = document.createElement("div");
tile.className = "hub-tile";
tile.style.cursor = "pointer";
tile.onclick = () => openForgeWindow(key);
const h4 = document.createElement("h4");
h4.textContent = name;
const desc = document.createElement("p");
desc.textContent = sub;
tile.append(h4, desc);
grid.appendChild(tile);
});
body.append(p, grid);
}
win.append(bar, body);
win.addEventListener("mousedown", () => {
win.style.zIndex = ++topZ;
});
makeDraggable(win);
desktop.appendChild(win);
}
function runBrowserSearch() {
const q = document.getElementById("nav-url-input").value.trim();
if (!q) return;
const url = q.startsWith("http") ? q : "duckduckgo.com" + encodeURIComponent(q);
window.open(url, "_blank");
}
function makeDraggable(win) {
const bar = win.querySelector(".win-titlebar");
let dragging = false;
let offsetX = 0;
let offsetY = 0;
bar.addEventListener("mousedown", (e) => {
dragging = true;
offsetX = e.clientX - win.offsetLeft;
offsetY = e.clientY - win.offsetTop;
});
window.addEventListener("mousemove", (e) => {
if (!dragging) return;
win.style.left = (e.clientX - offsetX) + "px";
win.style.top = (e.clientY - offsetY) + "px";
});
window.addEventListener("mouseup", () => {
dragging = false;
});
}
