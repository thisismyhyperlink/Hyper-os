// 1. Custom Vector Icons (Xbox, PS4, Games, Arcade, Cloak)
const icons = {
  xbox: '<svg viewBox="0 0 24 24" fill="#107c10"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.85 3.63c1.05.94 1.9 2.1 2.48 3.41-1.39-1.42-3.27-2.46-5.26-3.04.88-.47 1.84-.6 2.78-.37zm-9.7 0c.94-.23 1.9-.1 2.78.37-1.99.58-3.87 1.62-5.26 3.04.58-1.31 1.43-2.47 2.48-3.41zM12 8.75c2.25 1.98 4.86 5.14 5.58 8.37-1.46 1.76-3.66 2.88-6.08 2.88s-4.62-1.12-6.08-2.88c.72-3.23 3.33-6.39 5.58-8.37h1z"/></svg>',
  ps4: '<svg viewBox="0 0 24 24" fill="#0070d1"><path d="M9.5 4.2v15.1l3.4 1.1V8.4c0-.6.3-1 .8-.8.6.2.7.7.7 1.3v4.8c2.2 1.1 3.9 0 3.9-3.1 0-3.2-1.1-4.6-4.4-5.7-1.1-.4-3.1-1-4.4-.7zm-1.2 11.4l-4.5 1.6c-1.3.5-1.5 1.2-.4 1.6 1.1.4 3 .5 4.3 0l.6-.2v-1.5l-.8.3c-.7.2-1.5.2-1.9 0-.4-.2-.2-.5.5-.8l2.2-.8v-.2zm11.8.3c-1.2-.4-3.1-.5-4.5-.1l-.6.2v1.5l1.2-.4c.7-.2 1.5-.2 1.9 0 .4.2.2.5-.5.8l-2.6.9v1.5l4.9-1.8c1.3-.5 1.5-1.2.2-1.6z"/></svg>',
  games: '<svg viewBox="0 0 24 24" fill="none" stroke="#00e5ff" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4M8 10v4"/><circle cx="15" cy="11" r="1" fill="#00e5ff"/><circle cx="18" cy="13" r="1" fill="#00e5ff"/></svg>',
  arcade: '<svg viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8v5H8z"/><circle cx="9" cy="16" r="1" fill="#a855f7"/><path d="M13 16h3"/></svg>',
  cloak: '<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
};

const dockItems = [
  { id: 'xbox', label: 'Xbox', action: () => openLauncher('xbox') },
  { id: 'ps4', label: 'PS4', action: () => openLauncher('ps4') },
  { id: 'games', label: 'Games', action: () => openLauncher('games') },
  { id: 'arcade', label: 'Arcade', action: () => openLauncher('arcade') },
  { id: 'cloak', label: 'Cloak', action: () => cloakPage() }
];

const dockEl = document.getElementById('main-dock');
dockItems.forEach(item => {
  const btn = document.createElement('div');
  btn.className = 'dock-item';
  btn.innerHTML = icons[item.id] + '<span>' + item.label + '</span>';
  btn.onclick = item.action;
  dockEl.appendChild(btn);
});

// 2. Scenery Animation
const sCanvas = document.getElementById('scenery');
const sCtx = sCanvas.getContext('2d');
let scenery = 'rain';
let rainLines = [];
let roadOffset = 0;

function resizeScenery() {
  sCanvas.width = window.innerWidth;
  sCanvas.height = window.innerHeight;
  rainLines = Array.from({ length: 90 }, () => ({
    x: Math.random() * sCanvas.width,
    y: Math.random() * sCanvas.height,
    len: 14 + Math.random() * 18,
    spd: 7 + Math.random() * 6
  }));
}
window.addEventListener('resize', resizeScenery);
resizeScenery();

function drawScenery() {
  const w = sCanvas.width, h = sCanvas.height;
  sCtx.clearRect(0, 0, w, h);

  if (scenery === 'rain') {
    sCtx.fillStyle = 'rgba(10, 18, 36, 0.85)';
    for (let x = 0; x < w; x += 55) {
      const bh = 80 + ((x * 37) % 140);
      sCtx.fillRect(x, h - bh, 48, bh);
    }
    sCtx.strokeStyle = 'rgba(130, 210, 255, 0.42)';
    sCtx.lineWidth = 1.2;
    rainLines.forEach(r => {
      sCtx.beginPath();
      sCtx.moveTo(r.x, r.y);
      sCtx.lineTo(r.x - 3, r.y + r.len);
      sCtx.stroke();
      r.y += r.spd;
      r.x -= 1.2;
      if (r.y > h) { r.y = -20; r.x = Math.random() * w; }
    });
  } else {
    const horizon = h * 0.58;
    sCtx.fillStyle = 'rgba(0, 229, 255, 0.16)';
    sCtx.beginPath();
    sCtx.arc(w / 2, horizon - 30, 90, 0, Math.PI * 2);
    sCtx.fill();

    sCtx.fillStyle = '#0c111d';
    sCtx.beginPath();
    sCtx.moveTo(w * 0.42, horizon);
    sCtx.lineTo(w * 0.58, horizon);
    sCtx.lineTo(w * 0.95, h);
    sCtx.lineTo(w * 0.05, h);
    sCtx.closePath();
    sCtx.fill();

    roadOffset = (roadOffset + 4) % 40;
    sCtx.strokeStyle = '#00e5ff';
    sCtx.lineWidth = 3;
    for (let y = horizon + roadOffset; y < h; y += 40) {
      const progress = (y - horizon) / (h - horizon);
      sCtx.beginPath();
      sCtx.moveTo(w / 2, y);
      sCtx.lineTo(w / 2, y + 18 * progress);
      sCtx.stroke();
    }
  }
  requestAnimationFrame(drawScenery);
}
drawScenery();

function setScenery(type, btn) {
  scenery = type;
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// 3. Live Clock & Date
function updateTime() {
  const now = new Date();
  const days = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
  const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  document.getElementById('rm-day').textContent = days[now.getDay()].split('').join(' ');
  document.getElementById('rm-clock').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('rm-date').textContent = months[now.getMonth()] + ' ' + now.getDate() + ', ' + now.getFullYear();
}
setInterval(updateTime, 1000);
updateTime();
// 4. Working Multi-Engine Search Bar
const p1 = ['/', 's', 'e', 'a', 'r', 'c', 'h', '?', 'q', '='].join('');
const p2 = ['/', '?', 'q', '='].join('');
const engines = [
  { name: 'Google', url: 'https://google.com' + p1 },
  { name: 'DuckDuckGo', url: 'https://duckduckgo.com' + p2 },
  { name: 'Bing', url: 'https://bing.com' + p1 },
  { name: 'Brave', url: 'https://brave.com' + p1 }
];
let engIndex = 0;

function nextEngine() {
  engIndex = (engIndex + 1) % engines.length;
  document.getElementById('eng-btn').textContent = engines[engIndex].name;
}

document.getElementById('web-search').addEventListener('submit', e => {
  e.preventDefault();
  const q = document.getElementById('web-input').value.trim();
  if (!q) return;
  const link = (q.startsWith('http://') || q.startsWith('https://'))
    ? q
    : (q.includes('.') && !q.includes(' '))
      ? 'https://' + q
      : engines[engIndex].url + encodeURIComponent(q);
  window.open(link, '_blank');
});

// 5. Game & Console Libraries (Poki, CrazyGames, Xbox, PS4)
const libraries = {
  xbox: [
    { title: 'Xbox Cloud Gaming', src: 'Official Cloud', url: 'https://xbox.com' },
    { title: 'Fortnite (Cloud)', src: 'Free Xbox Cloud', url: 'https://xbox.com' },
    { title: 'Halo Infinite', src: 'Xbox Cloud', url: 'https://xbox.com' },
    { title: 'Forza Horizon 5', src: 'Xbox Cloud', url: 'https://xbox.com' }
  ],
  ps4: [
    { title: 'PlayStation Store', src: 'PS4 / PS5 Hub', url: 'https://playstation.com' },
    { title: 'God of War Ragnarok', src: 'PlayStation', url: 'https://playstation.com' },
    { title: 'Marvel Spider-Man', src: 'PlayStation', url: 'https://playstation.com' },
    { title: 'Gran Turismo 7', src: 'PlayStation', url: 'https://playstation.com' }
  ],
  games: [
    { title: 'Subway Surfers', src: 'Poki', url: 'https://poki.com' },
    { title: 'Temple Run 2', src: 'Poki', url: 'https://poki.com' },
    { title: 'Moto X3M', src: 'Poki', url: 'https://poki.com' },
    { title: 'Stickman Hook', src: 'Poki', url: 'https://poki.com' },
    { title: 'Shell Shockers', src: 'CrazyGames', url: 'https://crazygames.com' },
    { title: 'Smash Karts', src: 'CrazyGames', url: 'https://crazygames.com' },
    { title: 'Ragdoll Archers', src: 'CrazyGames', url: 'https://crazygames.com' },
    { title: 'Bloxd.io', src: 'CrazyGames', url: 'https://crazygames.com' }
  ]
};

let snkTimer = null;

function closeLauncher() {
  clearInterval(snkTimer);
  document.getElementById('win-backdrop').classList.add('hidden');
}

function openLauncher(key) {
  clearInterval(snkTimer);
  const wrap = document.getElementById('win-backdrop');
  const title = document.getElementById('modal-title');
  const box = document.getElementById('modal-content');
  wrap.classList.remove('hidden');

  if (key === 'arcade') {
    title.textContent = 'BUILT-IN ARCADE // CYBER SNAKE';
    box.innerHTML = `
      <div class="arcade-wrap">
        <div id="snk-sc" style="font-family:monospace;font-size:0.85rem;color:#00e5ff;">Score: 0</div>
        <canvas id="snk-box" width="260" height="260"></canvas>
        <div style="display:grid;grid-template-columns:repeat(3,48px);gap:6px;margin-top:4px;">
          <div></div><button class="pill-btn" style="justify-content:center;padding:10px;" onclick="setDir(0,-1)">W</button><div></div>
          <button class="pill-btn" style="justify-content:center;padding:10px;" onclick="setDir(-1,0)">A</button>
          <button class="pill-btn" style="justify-content:center;padding:10px;" onclick="setDir(0,1)">S</button>
          <button class="pill-btn" style="justify-content:center;padding:10px;" onclick="setDir(1,0)">D</button>
        </div>
        <button class="pill-btn" onclick="runSnakeGame()">Restart Game</button>
      </div>`;
    runSnakeGame();
    return;
  }

  const names = { xbox: 'XBOX CLOUD LIBRARY', ps4: 'PLAYSTATION 4 HUB', games: 'POKI & CRAZYGAMES HUB' };
  title.textContent = names[key];

  const grid = document.createElement('div');
  grid.className = 'game-grid';
  libraries[key].forEach(g => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = '<div class="game-info"><span class="game-name">' + g.title + '</span><span class="game-src">' + g.src + '</span></div><span class="launch-tag">PLAY</span>';
    card.onclick = () => launchInsideHud(g.title, g.url);
    grid.appendChild(card);
  });
  box.innerHTML = '';
  box.appendChild(grid);
}

// 6. Built-In Snake Game (Keyboard + Touch D-Pad)
let sVec = { x: 1, y: 0 };
function setDir(x, y) {
  if (x !== 0 && sVec.x !== -x) sVec = { x, y: 0 };
  if (y !== 0 && sVec.y !== -y) sVec = { x: 0, y };
}

window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'arrowup' || k === 'w') setDir(0, -1);
  if (k === 'arrowdown' || k === 's') setDir(0, 1);
  if (k === 'arrowleft' || k === 'a') setDir(-1, 0);
  if (k === 'arrowright' || k === 'd') setDir(1, 0);
});

function runSnakeGame() {
  clearInterval(snkTimer);
  const c = document.getElementById('snk-box');
  if (!c) return;
  const cx = c.getContext('2d');
  let snk = [{ x: 6, y: 6 }];
  let fd = { x: 10, y: 6 };
  let sc = 0;
  sVec = { x: 1, y: 0 };

  snkTimer = setInterval(() => {
    const hd = { x: snk[0].x + sVec.x, y: snk[0].y + sVec.y };
    if (hd.x < 0 || hd.x >= 13 || hd.y < 0 || hd.y >= 13 || snk.some(p => p.x === hd.x && p.y === hd.y)) {
      clearInterval(snkTimer);
      document.getElementById('snk-sc').textContent = 'Game Over • Final Score: ' + sc;
      return;
    }
    snk.unshift(hd);
    if (hd.x === fd.x && hd.y === fd.y) {
      sc += 10;
      document.getElementById('snk-sc').textContent = 'Score: ' + sc;
      fd = { x: Math.floor(Math.random() * 13), y: Math.floor(Math.random() * 13) };
    } else {
      snk.pop();
    }
    cx.fillStyle = '#050811';
    cx.fillRect(0, 0, 260, 260);
    cx.fillStyle = '#ff3b30';
    cx.fillRect(fd.x * 20, fd.y * 20, 18, 18);
    cx.fillStyle = '#00e5ff';
    snk.forEach(p => cx.fillRect(p.x * 20, p.y * 20, 18, 18));
  }, 130);
}
// 7. Cloak Tab
function cloakPage() {
  const w = window.open('about:blank', '_blank');
  if (!w) { alert('Allow pop-ups to open in an about:blank tab.'); return; }
  w.document.write('<iframe src="' + window.location.href + '" style="position:fixed;inset:0;width:100%;height:100%;border:none;"></iframe>');
  w.document.title = 'Untitled document - Google Docs';
}

// 8. Launch Inside HUD Frame
function launchInsideHud(titleText, gameUrl) {
  const title = document.getElementById('modal-title');
  const box = document.getElementById('modal-content');
  title.textContent = titleText.toUpperCase();
  box.innerHTML =
    '<div style="display:flex;flex-direction:column;gap:10px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<button class="pill-btn" onclick="openLauncher(\'games\')">Back to Library</button>' +
        '<button class="pill-btn" onclick="document.getElementById(\'hud-frame\').requestFullscreen()">Fullscreen</button>' +
      '</div>' +
      '<iframe id="hud-frame" src="' + gameUrl + '" style="width:100%;height:420px;border:1px solid rgba(0,229,255,0.3);border-radius:12px;background:#050811;" allowfullscreen></iframe>' +
    '</div>';
}
