// === 1. STARTUP TYPING + WINDOWS -> 4-TRIANGLE STAR ANIMATION ===
const bootTerminal = document.getElementById('boot-terminal');
const bootLogo = document.getElementById('boot-logo');
const bootTitle = document.getElementById('boot-title');
const bootScreen = document.getElementById('boot-screen');

const RANDOM_QUOTES = [
  "system kernel initialized // crisp geometry online...",
  "loading bubble glass compositor & black wave engine...",
  "all modules verified // zero bloat, pure speed...",
  "welcome back operator // desktop environment synced..."
];

const randomLine = RANDOM_QUOTES[Math.floor(Math.random() * RANDOM_QUOTES.length)];
const bootLines = [
  "> booting NOVA // DESK...",
  "> welcome to navo desk, have fun with Ts one cause i worked really hard for this",
  `> ${randomLine}`,
  "> rendering interface [OK]"
];

function morphToStar() {
  const targets = {
    'tri-top':    [[100, 14], [82, 84], [118, 84], [100, 14]],
    'tri-right':  [[186, 100], [116, 82], [116, 118], [186, 100]],
    'tri-bottom': [[100, 186], [118, 116], [82, 116], [100, 186]],
    'tri-left':   [[14, 100], [84, 118], [84, 82], [14, 100]]
  };

  const starts = {
    'tri-top':    [[62, 62], [96, 62], [96, 96], [62, 96]],
    'tri-right':  [[104, 62], [138, 62], [138, 96], [104, 96]],
    'tri-left':   [[62, 104], [96, 104], [96, 138], [62, 138]],
    'tri-bottom': [[104, 104], [138, 104], [138, 138], [104, 138]]
  };

  const duration = 750;
  const startTime = performance.now();

  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);

    Object.keys(targets).forEach(id => {
      const poly = document.getElementById(id);
      const pts = starts[id].map((p, i) => {
        const x = p[0] + (targets[id][i][0] - p[0]) * ease;
        const y = p[1] + (targets[id][i][1] - p[1]) * ease;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      poly.setAttribute('points', pts);
    });

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      bootTitle.classList.add('visible');
      setTimeout(() => bootScreen.classList.add('fade-out'), 950);
    }
  }
  requestAnimationFrame(step);
}

async function runBootSequence() {
  for (const line of bootLines) {
    for (let i = 0; i < line.length; i++) {
      bootTerminal.textContent += line[i];
      await new Promise(r => setTimeout(r, 18));
    }
    bootTerminal.textContent += "\n";
    await new Promise(r => setTimeout(r, 160));
  }

  bootLogo.classList.add('flicker');
  setTimeout(morphToStar, 900);
}

runBootSequence();

// === 2. TOP-LEFT CLOCK & CALENDAR ===
function updateDateTime() {
  const now = new Date();
  document.getElementById('hud-time').textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
  document.getElementById('hud-date').textContent = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
setInterval(updateDateTime, 1000);
updateDateTime();

// === 3. WALLPAPER ENGINE (ANIMATED & NON-ANIMATED) ===
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let currentWallpaper = 'topo-anim';
let phase = 0;
let raindrops = [];

function resizeBg() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  raindrops = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 7 + Math.random() * 6,
    l: 12 + Math.random() * 14
  }));
}
window.addEventListener('resize', resizeBg);
resizeBg();

function drawBlackSquiggles(t) {
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#181c26');
  grad.addColorStop(1, '#0e1118');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#040507';
  ctx.lineWidth = 2.2;

  const spacing = 36;
  for (let y = -40; y < canvas.height + 60; y += spacing) {
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 24) {
      const wave =
        Math.sin(x * 0.006 + t + y * 0.015) * 18 +
        Math.cos(x * 0.014 - t * 0.7) * 9;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
}

function renderWallpaper() {
  if (currentWallpaper === 'topo-anim') {
    phase += 0.015;
    drawBlackSquiggles(phase);
  } else if (currentWallpaper === 'topo-static') {
    drawBlackSquiggles(1.4);
  } else if (currentWallpaper === 'rain-anim') {
    ctx.fillStyle = '#090c14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    raindrops.forEach(d => {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 2, d.y + d.l);
      ctx.stroke();
      d.y += d.s;
      if (d.y > canvas.height) { d.y = -20; d.x = Math.random() * canvas.width; }
    });
  } else if (currentWallpaper === 'grid-anim') {
    phase += 0.02;
    ctx.fillStyle = '#080a0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    const offset = (phase * 20) % 48;
    for (let x = offset; x < canvas.width; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = offset; y < canvas.height; y += 48) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }
  } else if (currentWallpaper === 'obsidian-static') {
    ctx.fillStyle = '#0a0b0e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (currentWallpaper === 'slate-static') {
    const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 60, canvas.width / 2, canvas.height / 2, canvas.width * 0.7);
    g.addColorStop(0, '#1c212c');
    g.addColorStop(1, '#090b10');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  requestAnimationFrame(renderWallpaper);
}
renderWallpaper();

// Wallpaper Menu Controls
const wpToggleBtn = document.getElementById('wp-toggle-btn');
const wpPanel = document.getElementById('wp-panel');

wpToggleBtn.addEventListener('click', () => wpPanel.classList.toggle('hidden'));
document.querySelectorAll('.wp-option').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.wp-option').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentWallpaper = btn.dataset.wp;
  });
});

// === 4. BUBBLE DOCK APPS & DRAGGABLE WINDOWS ===
const windowLayer = document.getElementById('window-layer');
let zIndexCounter = 40;

const APPS = {
  proflix: {
    title: 'Proflix // Stream Hub',
    html: `
      <div class="launch-card">
        <h3>Proflix Media Launcher</h3>
        <p style="color:rgba(255,255,255,0.7);font-size:13px;">Launch Netflix streaming in a clean desktop session.</p>
        <button class="action-btn" onclick="window.open('https://netflix.com', '_blank', 'noopener')">Open Proflix</button>
      </div>
    `
  },
  pbox: {
    title: 'Pbox // Cloud & Console',
    html: `
      <div class="launch-card">
        <h3>Pbox Gaming Hub</h3>
        <p style="color:rgba(255,255,255,0.7);font-size:13px;">Launch Xbox Cloud Gaming & profile dashboard.</p>
        <button class="action-btn" onclick="window.open('https://xbox.com', '_blank', 'noopener')">Open Pbox</button>
      </div>
    `
  },
  pp4: {
    title: 'PP4 // PlayStation Hub',
    html: `
      <div class="launch-card">
        <h3>PP4 Network Launcher</h3>
        <p style="color:rgba(255,255,255,0.7);font-size:13px;">Launch PlayStation Store & Remote Play portal.</p>
        <button class="action-btn" onclick="window.open('https://playstation.com', '_blank', 'noopener')">Open PP4</button>
      </div>
    `
  },
  search: {
    title: 'NOVA // Search',
    html: `
      <div class="launch-card" style="width:100%;">
        <h3>Web Search</h3>
        <div style="display:flex;gap:8px;width:100%;">
          <input id="nova-q" style="flex:1;padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.4);color:#fff;" placeholder="Search Google..." />
          <button id="nova-go" class="action-btn">Go</button>
        </div>
      </div>
    `,
    init: (win) => {
      const inp = win.querySelector('#nova-q');
      const go = () => {
        if (inp.value.trim()) {
          window.open('https://google.com' + encodeURIComponent(inp.value.trim()), '_blank', 'noopener');
        }
      };
      win.querySelector('#nova-go').addEventListener('click', go);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    }
  },
  snake: {
    title: 'Cyber Snake',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
        <div id="snk-score" style="font-size:13px;font-weight:700;">Score: 0 (Use Arrow Keys)</div>
        <canvas id="snk-cv" width="280" height="280" style="background:#050608;border:1px solid rgba(255,255,255,0.25);border-radius:12px;"></canvas>
      </div>
    `,
    init: (win) => {
      const cv = win.querySelector('#snk-cv');
      const c = cv.getContext('2d');
      const sc = win.querySelector('#snk-score');
      let snake = [{ x: 140, y: 140 }], dir = 'RIGHT', food = { x: 60, y: 60 }, score = 0;
      const onKey = e => {
        if (e.key === 'ArrowLeft' && dir !== 'RIGHT') dir = 'LEFT';
        if (e.key === 'ArrowUp' && dir !== 'DOWN') dir = 'UP';
        if (e.key === 'ArrowRight' && dir !== 'LEFT') dir = 'RIGHT';
        if (e.key === 'ArrowDown' && dir !== 'UP') dir = 'DOWN';
      };
      document.addEventListener('keydown', onKey);
      const timer = setInterval(() => {
        if (!document.body.contains(cv)) { clearInterval(timer); document.removeEventListener('keydown', onKey); return; }
        c.fillStyle = '#050608'; c.fillRect(0, 0, 280, 280);
c.fillStyle = '#ffffff'; c.fillRect(food.x, food.y, 14, 14);
snake.forEach((s, i) => { c.fillStyle = i === 0 ? '#ffffff' : 'rgba(255,255,255,0.55)'; c.fillRect(s.x, s.y, 13, 13); });
let nx = snake[0].x + (dir === 'RIGHT' ? 14 : dir === 'LEFT' ? -14 : 0);
let ny = snake[0].y + (dir === 'DOWN' ? 14 : dir === 'UP' ? -14 : 0);
if (nx < 0 || ny < 0 || nx >= 280 || ny >= 280 || snake.some(s => s.x === nx && s.y === ny)) {
snake = [{ x: 140, y: 140 }]; dir = 'RIGHT'; score = 0; sc.textContent = 'Score: 0 (Use Arrow Keys)'; return;
}
snake.unshift({ x: nx, y: ny });
if (nx === food.x && ny === food.y) {
score += 10; sc.textContent = Score: ${score};
food = { x: Math.floor(Math.random() * 20) * 14, y: Math.floor(Math.random() * 20) * 14 };
} else {
snake.pop();
}
}, 115);
}
}
};
function openApp(id) {
const app = APPS[id];
if (!app) return;
const win = document.createElement('div');
win.className = 'app-window';
win.style.top = '110px';
win.style.left = 'calc(50% - 290px)';
win.style.zIndex = ++zIndexCounter;
win.innerHTML = <div class="win-header"><span class="win-title">${app.title}</span><button class="win-close">✕</button></div><div class="win-body">${app.html}</div>;
windowLayer.appendChild(win);
win.addEventListener('mousedown', () => win.style.zIndex = ++zIndexCounter);
win.querySelector('.win-close').addEventListener('click', () => win.remove());
const header = win.querySelector('.win-header');
let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
header.addEventListener('mousedown', e => {
if (e.target.closest('.win-close')) return;
drag = true; sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
});
window.addEventListener('mousemove', e => {
if (!drag) return;
win.style.left = ${ox + (e.clientX - sx)}px;
win.style.top = ${Math.max(0, oy + (e.clientY - sy))}px;
});
window.addEventListener('mouseup', () => drag = false);
if (app.init) app.init(win);
}
document.querySelectorAll('.dock-item').forEach(btn => {
btn.addEventListener('click', () => openApp(btn.dataset.app));
});
