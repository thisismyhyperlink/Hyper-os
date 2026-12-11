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
    title: 'NOVA // GAMES',
    build: function(body) {
      const win = body.closest('.app-window');
      if (win) {
        win.style.width = 'min(94vw, 820px)';
        win.style.left = 'calc(50% - min(47vw, 410px))';
        win.style.top = '64px';
      }
      body.style.cssText = 'display:flex;flex-direction:column;padding:14px;gap:12px;height:min(76vh, 540px);overflow:hidden;';

      const gh = '.github' + '.io/';
      const games = [
        { name: 'HexGL 3D', tag: '3D RACING', bg: 'linear-gradient(135deg,#0284c7,#38bdf8)', icon: '🚀', url: 'https://bkcore' + gh + 'HexGL/' },
        { name: 'Astray 3D', tag: '3D WEBGL', bg: 'linear-gradient(135deg,#7c3aed,#c084fc)', icon: '🔮', url: 'https://wwwtyro' + gh + 'Astray/' },
        { name: 'Hextris', tag: 'ARCADE', bg: 'linear-gradient(135deg,#e11d48,#fb7185)', icon: '⬡', url: 'https://hextris' + gh },
        { name: 'Clumsy Bird', tag: 'ACTION', bg: 'linear-gradient(135deg,#059669,#34d399)', icon: '⚡', url: 'https://ellisonleao' + gh + 'clumsy-bird/' },
        { name: '2048 Neon', tag: 'PUZZLE', bg: 'linear-gradient(135deg,#d97706,#fbbf24)', icon: '🔢', url: 'https://play2048.co' },
        { name: 'Tetris JS', tag: 'CLASSIC', bg: 'linear-gradient(135deg,#2563eb,#60a5fa)', icon: '🧱', url: 'https://jakesgordon' + gh + 'javascript-tetris/' }
      ];
      const topBar = document.createElement('div');
      topBar.style.cssText = 'display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;';

      const search = document.createElement('input');
      search.placeholder = 'Search NOVA // GAMES...';
      search.style.cssText = 'flex:1;min-width:180px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#fff;font-size:13px;outline:none;';

      const backBtn = document.createElement('button');
      backBtn.textContent = '← All Games';
      backBtn.style.cssText = 'display:none;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.25);background:rgba(255,255,255,0.12);color:#fff;font-weight:700;font-size:12px;cursor:pointer;';

      const fsBtn = document.createElement('button');
      fsBtn.textContent = '⛶ Fullscreen';
      fsBtn.style.cssText = 'display:none;padding:7px 14px;border-radius:999px;border:1px solid rgba(56,189,248,0.5);background:rgba(56,189,248,0.18);color:#38bdf8;font-weight:700;font-size:12px;cursor:pointer;';

      topBar.append(search, backBtn, fsBtn);

      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:12px;overflow-y:auto;padding-right:4px;flex:1;';

      const frame = document.createElement('iframe');
      frame.style.cssText = 'display:none;width:100%;flex:1;border:1px solid rgba(255,255,255,0.2);border-radius:14px;background:#07090e;';
      frame.allow = 'fullscreen; autoplay; gamepad';

      function openTile(g) {
        grid.style.display = 'none';
        search.style.display = 'none';
        backBtn.style.display = 'inline-block';
        fsBtn.style.display = 'inline-block';
        frame.style.display = 'block';
        frame.src = g.url;
      }

      backBtn.addEventListener('click', () => {
        frame.src = 'about:blank';
        frame.style.display = 'none';
        backBtn.style.display = 'none';
        fsBtn.style.display = 'none';
        grid.style.display = 'grid';
        search.style.display = 'block';
      });

      fsBtn.addEventListener('click', () => {
        if (frame.requestFullscreen) frame.requestFullscreen();
        else if (frame.webkitRequestFullscreen) frame.webkitRequestFullscreen();
      });

      function renderTiles(filter = '') {
        grid.innerHTML = '';
        games.filter(g => g.name.toLowerCase().includes(filter.toLowerCase())).forEach(g => {
          const card = document.createElement('div');
          card.style.cssText = 'display:flex;flex-direction:column;justify-content:space-between;height:135px;padding:14px;border-radius:16px;background:' + g.bg + ';cursor:pointer;position:relative;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.35);transition:transform 0.15s;';
          card.addEventListener('pointerenter', () => card.style.transform = 'scale(1.03)');
          card.addEventListener('pointerleave', () => card.style.transform = 'scale(1)');
          card.addEventListener('click', () => openTile(g));

          const badge = document.createElement('span');
          badge.textContent = g.tag;
          badge.style.cssText = 'align-self:flex-start;padding:3px 8px;border-radius:999px;background:rgba(0,0,0,0.35);color:#fff;font-size:10px;font-weight:800;letter-spacing:0.5px;';

          const icon = document.createElement('div');
          icon.textContent = g.icon;
          icon.style.cssText = 'font-size:34px;align-self:center;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.3));';

          const title = document.createElement('div');
          title.textContent = g.name;
          title.style.cssText = 'font-weight:800;font-size:15px;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,0.4);';

          card.append(badge, icon, title);
          grid.appendChild(card);
        });
      }

      search.addEventListener('input', (e) => renderTiles(e.target.value));
      renderTiles();
      body.append(topBar, grid, frame);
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
