(function setNovaPngFavicon() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#0b0d12";
  ctx.beginPath();
  ctx.roundRect(0, 0, 64, 64, 14);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  const tris = [
    [[32, 7], [26, 26], [38, 26]],
    [[57, 32], [38, 26], [38, 38]],
    [[32, 57], [38, 38], [26, 38]],
    [[7, 32], [26, 38], [26, 26]]
  ];
  tris.forEach(t => {
    ctx.beginPath();
    ctx.moveTo(t[0][0], t[0][1]);
    ctx.lineTo(t[1][0], t[1][1]);
    ctx.lineTo(t[2][0], t[2][1]);
    ctx.closePath();
    ctx.fill();
  });

  const link = document.querySelector("link[rel*='icon']") || document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  link.href = c.toDataURL("image/png");
  document.head.appendChild(link);
})();// === 1. STARTUP TYPING + WINDOWS -> 4-TRIANGLE STAR ANIMATION ===
const bootTerminal = document.getElementById('boot-terminal');
const bootLogo = document.getElementById('boot-logo');
const bootTitle = document.getElementById('boot-title');
const bootScreen = document.getElementById('boot-screen');

const RANDOM_QUOTES = [
  'system kernel initialized // crisp geometry online...',
  'loading bubble glass compositor & black wave engine...',
  'all modules verified // zero bloat, pure speed...',
  'welcome back operator // desktop environment synced...'
];

const randomLine = RANDOM_QUOTES[Math.floor(Math.random() * RANDOM_QUOTES.length)];
const bootLines = [
  '> booting NOVA // DESK...',
  '> welcome to navo desk, have fun with Ts one cause i worked really hard for this',
  '> ' + randomLine,
  '> rendering interface [OK]'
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

    Object.keys(targets).forEach(function(id) {
      const poly = document.getElementById(id);
      const pts = starts[id].map(function(p, i) {
        const x = p[0] + (targets[id][i][0] - p[0]) * ease;
        const y = p[1] + (targets[id][i][1] - p[1]) * ease;
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
      poly.setAttribute('points', pts);
    });

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      bootTitle.classList.add('visible');
      setTimeout(function() { bootScreen.classList.add('fade-out'); }, 950);
    }
  }
  requestAnimationFrame(step);
}

async function runBootSequence() {
  for (let l = 0; l < bootLines.length; l++) {
    const line = bootLines[l];
    for (let i = 0; i < line.length; i++) {
      bootTerminal.textContent += line[i];
      await new Promise(function(r) { setTimeout(r, 18); });
    }
    bootTerminal.textContent += '\n';
    await new Promise(function(r) { setTimeout(r, 160); });
  }
  bootLogo.classList.add('flicker');
  setTimeout(morphToStar, 900);
}
runBootSequence();

// === 2. TOP-LEFT CLOCK & CALENDAR ===
function updateDateTime() {
  const now = new Date();
  document.getElementById('hud-time').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('hud-date').textContent = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}
setInterval(updateDateTime, 1000);
updateDateTime();

// === 3. WALLPAPER ENGINE ===
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let currentWallpaper = 'topo-anim';
let phase = 0;
let raindrops = [];

function resizeBg() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  raindrops = [];
  for (let i = 0; i < 110; i++) {
    raindrops.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: 7 + Math.random() * 6, l: 12 + Math.random() * 14 });
  }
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
  for (let y = -40; y < canvas.height + 60; y += 36) {
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 24) {
      const wave = Math.sin(x * 0.006 + t + y * 0.015) * 18 + Math.cos(x * 0.014 - t * 0.7) * 9;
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
    raindrops.forEach(function(d) {
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 2, d.y + d.l); ctx.stroke();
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
    for (let x = offset; x < canvas.width; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
    for (let y = offset; y < canvas.height; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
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

const wpToggleBtn = document.getElementById('wp-toggle-btn');
const wpPanel = document.getElementById('wp-panel');
wpToggleBtn.addEventListener('click', function() { wpPanel.classList.toggle('hidden'); });
document.querySelectorAll('.wp-option').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.wp-option').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentWallpaper = btn.dataset.wp;
  });
});

// === 4. BUBBLE DOCK APPS & DRAGGABLE WINDOWS ===
const windowLayer = document.getElementById('window-layer');
let zIndexCounter = 40;

function makeLauncher(body, heading, desc, btnLabel, url) {
  const card = document.createElement('div');
  card.className = 'launch-card';
  const h3 = document.createElement('h3');
  h3.textContent = heading;
  const p = document.createElement('p');
  p.style.cssText = 'color:rgba(255,255,255,0.7);font-size:13px;';
  p.textContent = desc;
  const btn = document.createElement('button');
  btn.className = 'action-btn';
  btn.textContent = btnLabel;
  btn.addEventListener('click', function() { window.open(url, '_blank', 'noopener'); });
  card.append(h3, p, btn);
  body.appendChild(card);
}

const APPS = {
  proflix: {
    title: 'Proflix // Stream Hub',
    build: function(body) { makeLauncher(body, 'Proflix Media Launcher', 'Launch Netflix streaming in a clean desktop session.', 'Open Proflix', 'https://netflix.com'); }
  },
  pbox: {
    title: 'Pbox // Cloud & Console',
    build: function(body) { makeLauncher(body, 'Pbox Gaming Hub', 'Launch Xbox Cloud Gaming & profile dashboard.', 'Open Pbox', 'https://xbox.com'); }
  },
  pp4: {
    title: 'PP4 // PlayStation Hub',
    build: function(body) { makeLauncher(body, 'PP4 Network Launcher', 'Launch PlayStation Store & Remote Play portal.', 'Open PP4', 'https://playstation.com'); }
  },
  search: {
    title: 'NOVA // Search',
    build: function(body) {
      const card = document.createElement('div');
      card.className = 'launch-card';
      card.style.width = '100%';
      const h3 = document.createElement('h3');
      h3.textContent = 'Web Search';
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:8px;width:100%;';
      const inp = document.createElement('input');
      inp.placeholder = 'Search Google...';
      inp.style.cssText = 'flex:1;padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.4);color:#fff;';
      const btn = document.createElement('button');
      btn.className = 'action-btn';
      btn.textContent = 'Go';
      const go = function() {
      if (inp.value.trim()) window.open('https://google.com/search?q=' + encodeURIComponent(inp.value.trim()), '_blank', 'noopener');
      };
      btn.addEventListener('click', go);
      inp.addEventListener('keydown', function(e) { if (e.key === 'Enter') go(); });
      row.append(inp, btn);
      card.append(h3, row);
      body.appendChild(card);
    }
  },
  snake: {
    title: 'Cyber Snake',
    build: function(body) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;';
      const sc = document.createElement('div');
      sc.style.cssText = 'font-size:13px;font-weight:700;';
      sc.textContent = 'Score: 0 (Use Arrow Keys)';
      const cv = document.createElement('canvas');
      cv.width = 280; cv.height = 280;
      cv.style.cssText = 'background:#050608;border:1px solid rgba(255,255,255,0.25);border-radius:12px;';
      wrap.append(sc, cv);
      body.appendChild(wrap);

      const c = cv.getContext('2d');
      let snake = [{ x: 140, y: 140 }], dir = 'RIGHT', food = { x: 60, y: 60 }, score = 0;
      const onKey = function(e) {
        if (e.key === 'ArrowLeft' && dir !== 'RIGHT') dir = 'LEFT';
        if (e.key === 'ArrowUp' && dir !== 'DOWN') dir = 'UP';
        if (e.key === 'ArrowRight' && dir !== 'LEFT') dir = 'RIGHT';
        if (e.key === 'ArrowDown' && dir !== 'UP') dir = 'DOWN';
      };
      document.addEventListener('keydown', onKey);
      const timer = setInterval(function() {
        if (!document.body.contains(cv)) { clearInterval(timer); document.removeEventListener('keydown', onKey); return; }
        c.fillStyle = '#050608'; c.fillRect(0, 0, 280, 280);
        c.fillStyle = '#ffffff'; c.fillRect(food.x, food.y, 14, 14);
        snake.forEach(function(s, i) { c.fillStyle = i === 0 ? '#ffffff' : 'rgba(255,255,255,0.55)'; c.fillRect(s.x, s.y, 13, 13); });
        let nx = snake[0].x + (dir === 'RIGHT' ? 14 : dir === 'LEFT' ? -14 : 0);
        let ny = snake[0].y + (dir === 'DOWN' ? 14 : dir === 'UP' ? -14 : 0);
        if (nx < 0 || ny < 0 || nx >= 280 || ny >= 280 || snake.some(function(s) { return s.x === nx && s.y === ny; })) {
          snake = [{ x: 140, y: 140 }]; dir = 'RIGHT'; score = 0; sc.textContent = 'Score: 0 (Use Arrow Keys)'; return;
        }
        snake.unshift({ x: nx, y: ny });
        if (nx === food.x && ny === food.y) {
          score += 10; sc.textContent = 'Score: ' + score;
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

  const header = document.createElement('div');
  header.className = 'win-header';
  const titleSpan = document.createElement('span');
  titleSpan.className = 'win-title';
  titleSpan.textContent = app.title;
  const closeBtn = document.createElement('button');
  closeBtn.className = 'win-close';
  closeBtn.textContent = '✕';
  closeBtn.addEventListener('click', function() { win.remove(); });
  header.append(titleSpan, closeBtn);

  const body = document.createElement('div');
  body.className = 'win-body';
  app.build(body);

  win.append(header, body);
  windowLayer.appendChild(win);
  win.addEventListener('mousedown', function() { win.style.zIndex = ++zIndexCounter; });

  let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
  header.addEventListener('mousedown', function(e) {
    if (e.target === closeBtn) return;
    drag = true; sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
  });
  window.addEventListener('mousemove', function(e) {
    if (!drag) return;
    win.style.left = (ox + (e.clientX - sx)) + 'px';
    win.style.top = Math.max(0, oy + (e.clientY - sy)) + 'px';
  });
  window.addEventListener('mouseup', function() { drag = false; });
}

document.querySelectorAll('.dock-item').forEach(function(btn) {
  btn.addEventListener('click', function() { openApp(btn.dataset.app); });
});
