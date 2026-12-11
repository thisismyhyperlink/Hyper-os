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
    title: 'NOVA // ARCADE',
    build: function(body) {
      let activeCleanup = null;
      const cleanup = () => { if (activeCleanup) { activeCleanup(); activeCleanup = null; } };

      const root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;color:#fff;font-family:inherit;';

      const tabs = document.createElement('div');
      tabs.style.cssText = 'display:flex;gap:8px;width:100%;justify-content:center;';
      const stage = document.createElement('div');
      stage.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;';

      const games = [
        { id: 'snake', label: 'Cyber Snake' },
        { id: '2048', label: '2048' },
        { id: 'breakout', label: 'Breakout' }
      ];

      function switchGame(id) {
        cleanup();
        stage.innerHTML = '';
        Array.from(tabs.children).forEach(b => {
          const active = b.dataset.g === id;
          b.style.background = active ? '#ffffff' : 'rgba(255,255,255,0.1)';
          b.style.color = active ? '#0b0d12' : '#ffffff';
        });
        if (id === 'snake') startSnake();
        if (id === '2048') start2048();
        if (id === 'breakout') startBreakout();
      }

      games.forEach(g => {
        const btn = document.createElement('button');
        btn.dataset.g = g.id;
        btn.textContent = g.label;
        btn.style.cssText = 'padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.25);font-weight:600;font-size:12px;cursor:pointer;transition:0.2s;';
        btn.addEventListener('click', () => switchGame(g.id));
        tabs.appendChild(btn);
      });

      root.append(tabs, stage);
      body.appendChild(root);

      // --- GAME 1: CYBER SNAKE (Touch D-Pad + Swipe + Keys) ---
      function startSnake() {
        const info = document.createElement('div');
        info.style.cssText = 'font-size:13px;opacity:0.85;';
        info.textContent = 'Score: 0 (Swipe or use D-Pad)';
        const canvas = document.createElement('canvas');
        canvas.width = 252; canvas.height = 252;
        canvas.style.cssText = 'background:rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.2);border-radius:12px;touch-action:none;';
        const ctx = canvas.getContext('2d');

        let snake = [{ x: 126, y: 126 }], dir = 'RIGHT', nextDir = 'RIGHT', score = 0;
        let food = { x: Math.floor(Math.random() * 18) * 14, y: Math.floor(Math.random() * 18) * 14 };

        const setDir = (d) => {
          if (d === 'UP' && dir !== 'DOWN') nextDir = 'UP';
          if (d === 'DOWN' && dir !== 'UP') nextDir = 'DOWN';
          if (d === 'LEFT' && dir !== 'RIGHT') nextDir = 'LEFT';
          if (d === 'RIGHT' && dir !== 'LEFT') nextDir = 'RIGHT';
        };

        const pad = document.createElement('div');
        pad.style.cssText = 'display:grid;grid-template-columns:repeat(3,44px);gap:4px;margin-top:2px;';
        const mkBtn = (txt, d) => {
          const b = document.createElement('button');
          b.textContent = txt;
          b.style.cssText = 'height:36px;border-radius:8px;border:1px solid rgba(255,255,255,0.25);background:rgba(255,255,255,0.12);color:#fff;font-size:14px;cursor:pointer;';
          b.addEventListener('pointerdown', (e) => { e.preventDefault(); setDir(d); });
          return b;
        };
        pad.append(document.createElement('div'), mkBtn('▲', 'UP'), document.createElement('div'), mkBtn('◀', 'LEFT'), mkBtn('▼', 'DOWN'), mkBtn('▶', 'RIGHT'));

        const onKey = (e) => {
          if (e.key === 'ArrowUp' || e.key === 'w') setDir('UP');
          if (e.key === 'ArrowDown' || e.key === 's') setDir('DOWN');
          if (e.key === 'ArrowLeft' || e.key === 'a') setDir('LEFT');
          if (e.key === 'ArrowRight' || e.key === 'd') setDir('RIGHT');
        };
        window.addEventListener('keydown', onKey);

        const loop = setInterval(() => {
          if (!document.body.contains(canvas)) { cleanup(); return; }
          dir = nextDir;
          const head = { ...snake[0] };
          if (dir === 'UP') head.y -= 14;
          if (dir === 'DOWN') head.y += 14;
          if (dir === 'LEFT') head.x -= 14;
          if (dir === 'RIGHT') head.x += 14;

          if (head.x < 0 || head.y < 0 || head.x >= 252 || head.y >= 252 || snake.some(s => s.x === head.x && s.y === head.y)) {
            snake = [{ x: 126, y: 126 }]; dir = 'RIGHT'; nextDir = 'RIGHT'; score = 0;
            info.textContent = 'Game Over! Score: 0';
            return;
          }
          snake.unshift(head);
          if (head.x === food.x && head.y === food.y) {
            score += 10; info.textContent = 'Score: ' + score;
            food = { x: Math.floor(Math.random() * 18) * 14, y: Math.floor(Math.random() * 18) * 14 };
          } else {
            snake.pop();
          }

          ctx.clearRect(0, 0, 252, 252);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(food.x + 1, food.y + 1, 12, 12);
          snake.forEach((s, idx) => {
            ctx.fillStyle = idx === 0 ? '#ffffff' : 'rgba(255,255,255,0.65)';
            ctx.fillRect(s.x + 1, s.y + 1, 12, 12);
          });
        }, 125);

        stage.append(info, canvas, pad);
        activeCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', onKey); };
      }

      // --- GAME 2: 2048 (Touch Swipe + Keys) ---
      function start2048() {
        let grid = Array(16).fill(0), score = 0, sx = 0, sy = 0;
        const info = document.createElement('div');
        info.style.cssText = 'font-size:13px;opacity:0.85;';
        const board = document.createElement('div');
        board.style.cssText = 'display:grid;grid-template-columns:repeat(4,56px);gap:6px;padding:8px;background:rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.2);border-radius:12px;touch-action:none;';

        const addTile = () => {
          const empty = grid.map((v, i) => v === 0 ? i : -1).filter(i => i !== -1);
          if (empty.length) grid[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
        };
        const render = () => {
          info.textContent = '2048 Score: ' + score + ' (Swipe board)';
          board.innerHTML = '';
          grid.forEach(v => {
            const cell = document.createElement('div');
            cell.textContent = v || '';
            cell.style.cssText = `width:56px;height:56px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:${v >= 100 ? 16 : 20}px;background:${v ? 'rgba(255,255,255,' + Math.min(0.15 + Math.log2(v) * 0.08, 0.9) + ')' : 'rgba(255,255,255,0.06)'};color:${v >= 64 ? '#0b0d12' : '#ffffff'};`;
            board.appendChild(cell);
          });
        };
        const slide = (row) => {
          let arr = row.filter(v => v);
          for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] === arr[i + 1]) { arr[i] *= 2; score += arr[i]; arr.splice(i + 1, 1); }
          }
          while (arr.length < 4) arr.push(0);
          return arr;
        };
        const move = (dir) => {
          const prev = grid.join(',');
          for (let i = 0; i < 4; i++) {
            let line = [];
            for (let j = 0; j < 4; j++) {
              const idx = dir === 'L' ? i * 4 + j : dir === 'R' ? i * 4 + (3 - j) : dir === 'U' ? j * 4 + i : (3 - j) * 4 + i;
              line.push(grid[idx]);
            }
            line = slide(line);
            for (let j = 0; j < 4; j++) {
              const idx = dir === 'L' ? i * 4 + j : dir === 'R' ? i * 4 + (3 - j) : dir === 'U' ? j * 4 + i : (3 - j) * 4 + i;
              grid[idx] = line[j];
            }
          }
          if (grid.join(',') !== prev) { addTile(); render(); }
        };

        board.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
        board.addEventListener('pointerup', (e) => {
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
          if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'R' : 'L');
          else move(dy > 0 ? 'D' : 'U');
        });
        const onKey = (e) => {
          if (e.key === 'ArrowLeft') move('L');
          if (e.key === 'ArrowRight') move('R');
          if (e.key === 'ArrowUp') move('U');
          if (e.key === 'ArrowDown') move('D');
        };
        window.addEventListener('keydown', onKey);

        addTile(); addTile(); render();
        stage.append(info, board);
        activeCleanup = () => window.removeEventListener('keydown', onKey);
      }

      // --- GAME 3: NEON BREAKOUT (Drag Touch + Mouse) ---
      function startBreakout() {
        const info = document.createElement('div');
        info.style.cssText = 'font-size:13px;opacity:0.85;';
        info.textContent = 'Drag finger to move paddle';
        const canvas = document.createElement('canvas');
        canvas.width = 260; canvas.height = 260;
        canvas.style.cssText = 'background:rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.2);border-radius:12px;touch-action:none;';
        const ctx = canvas.getContext('2d');

        let px = 100, bx = 130, by = 180, vx = 2.4, vy = -2.4, score = 0;
        const bricks = [];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) bricks.push({ x: 12 + c * 48, y: 24 + r * 20, alive: true });

        const movePaddle = (clientX) => {
          const rect = canvas.getBoundingClientRect();
          px = Math.max(0, Math.min(200, clientX - rect.left - 30));
        };
        canvas.addEventListener('pointermove', (e) => movePaddle(e.clientX));
        canvas.addEventListener('pointerdown', (e) => movePaddle(e.clientX));

        const loop = setInterval(() => {
          if (!document.body.contains(canvas)) { cleanup(); return; }
          bx += vx; by += vy;
          if (bx < 6 || bx > 254) vx = -vx;
if (by < 6) vy = -vy;
if (by > 236 && bx > px && bx < px + 60) { vy = -Math.abs(vy); }
if (by > 260) { bx = 130; by = 180; vy = -2.4; score = 0; bricks.forEach(b => b.alive = true); info.textContent = 'Missed! Score reset to 0'; }
bricks.forEach(b => {
if (b.alive && bx > b.x && bx < b.x + 42 && by > b.y && by < b.y + 14) {
b.alive = false; vy = -vy; score += 10; info.textContent = 'Breakout Score: ' + score;
}
});
ctx.clearRect(0, 0, 260, 260);
ctx.fillStyle = '#ffffff';
ctx.fillRect(px, 242, 60, 8);
ctx.beginPath(); ctx.arc(bx, by, 5, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill();
bricks.forEach(b => {
if (!b.alive) return;
ctx.fillStyle = 'rgba(255,255,255,0.8)';
ctx.fillRect(b.x, b.y, 42, 12);
});
}, 16);
stage.append(info, canvas);
activeCleanup = () => clearInterval(loop);
}
switchGame('snake');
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
