// 1. Japanese Matrix Boot Screen
const mCanvas = document.getElementById('matrix-canvas');
const mCtx = mCanvas.getContext('2d');
mCanvas.width = window.innerWidth;
mCanvas.height = window.innerHeight;

const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01';
const cols = Math.floor(mCanvas.width / 16);
const drops = new Array(cols).fill(1);

const mLoop = setInterval(() => {
  mCtx.fillStyle = 'rgba(2, 4, 8, 0.1)';
  mCtx.fillRect(0, 0, mCanvas.width, mCanvas.height);
  mCtx.fillStyle = '#00ff9d';
  mCtx.font = '16px monospace';
  for (let i = 0; i < drops.length; i++) {
    const ch = chars[Math.floor(Math.random() * chars.length)];
    mCtx.fillText(ch, i * 16, drops[i] * 16);
    if (drops[i] * 16 > mCanvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}, 35);

const word = 'XANDAND';
let idx = 0;
const typedEl = document.getElementById('typed-brand');
const tLoop = setInterval(() => {
  if (idx < word.length) {
    typedEl.textContent += word[idx];
    idx++;
  } else {
    clearInterval(tLoop);
    setTimeout(hideIntro, 1000);
  }
}, 170);

function hideIntro() {
  const el = document.getElementById('intro-overlay');
  if (!el.classList.contains('hide')) {
    el.classList.add('hide');
    setTimeout(() => clearInterval(mLoop), 900);
  }
}

// 2. Animated Scenery Wallpapers (Rainy Night OR Midnight Driving Car)
const sCanvas = document.getElementById('scenery-canvas');
const sCtx = sCanvas.getContext('2d');
let scenery = 'rain';
let rainLines = [];
let roadOffset = 0;

function resizeScenery() {
  sCanvas.width = window.innerWidth;
  sCanvas.height = window.innerHeight;
  rainLines = Array.from({ length: 120 }, () => ({
    x: Math.random() * sCanvas.width,
    y: Math.random() * sCanvas.height,
    len: Math.random() * 18 + 10,
    spd: Math.random() * 6 + 6
  }));
}
window.addEventListener('resize', resizeScenery);
resizeScenery();

function drawScenery() {
  const w = sCanvas.width;
  const h = sCanvas.height;
  sCtx.clearRect(0, 0, w, h);

  if (scenery === 'rain') {
    // Distant city silhouette
    sCtx.fillStyle = 'rgba(10, 18, 36, 0.85)';
    for (let x = 0; x < w; x += 55) {
      const bh = 80 + ((x * 37) % 140);
      sCtx.fillRect(x, h - bh, 48, bh);
    }
    // Falling rain streaks
    sCtx.strokeStyle = 'rgba(130, 210, 255, 0.45)';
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
    // Midnight Highway Driving Scene
    const horizon = h * 0.58;
    // Synthwave Moon
    sCtx.fillStyle = 'rgba(255, 80, 120, 0.25)';
    sCtx.beginPath();
    sCtx.arc(w / 2, horizon - 30, 90, 0, Math.PI * 2);
    sCtx.fill();

    // Perspective Road
    sCtx.fillStyle = '#0c0a14';
    sCtx.beginPath();
    sCtx.moveTo(w * 0.42, horizon);
    sCtx.lineTo(w * 0.58, horizon);
    sCtx.lineTo(w * 0.95, h);
    sCtx.lineTo(w * 0.05, h);
    sCtx.closePath();
    sCtx.fill();

    // Moving Center Highway Lines
    roadOffset = (roadOffset + 4) % 40;
    sCtx.strokeStyle = '#00f0ff';
    sCtx.lineWidth = 3;
    for (let y = horizon + roadOffset; y < h; y += 40) {
      const progress = (y - horizon) / (h - horizon);
      sCtx.beginPath();
      sCtx.moveTo(w / 2, y);
      sCtx.lineTo(w / 2, y + 18 * progress);
      sCtx.stroke();
    }

    // Rear Car Silhouette & Glowing Taillights
    const cw = 130;
    const ch = 44;
    const cx = w / 2 - cw / 2;
    const cy = h - 95;
    sCtx.fillStyle = '#14121d';
    sCtx.fillRect(cx, cy, cw, ch);
    sCtx.fillRect(cx + 22, cy - 22, cw - 44, 24);
    // Red Taillights
    sCtx.fillStyle = '#ff2a4b';
    sCtx.shadowColor = '#ff2a4b';
    sCtx.shadowBlur = 14;
    sCtx.fillRect(cx + 8, cy + 14, 26, 8);
    sCtx.fillRect(cx + cw - 34, cy + 14, 26, 8);
    sCtx.shadowBlur = 0;
  }

  requestAnimationFrame(drawScenery);
}
drawScenery();

function setScenery(type, btn) {
  scenery = type;
  document.body.className = 'bg-' + type;
  document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// 3. Live Real-Time Clock & Rainmeter Date
function updateTime() {
  const now = new Date();
  const days = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
  const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  const dName = days[now.getDay()];
  document.getElementById('rm-day').textContent = dName.split('').join(' ');
  document.getElementById('rm-clock').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('rm-date').textContent = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
}
setInterval(updateTime, 1000);
updateTime();
const engines = [
  { name: 'Google', url: 'https://google.com' + '/search?q=' },
  { name: 'DuckDuckGo', url: 'https://duckduckgo.com' + '/?q=' },
  { name: 'Bing', url: 'https://bing.com' + '/search?q=' },
  { name: 'Brave', url: 'https://brave.com' + '/search?q=' }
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

// 5. Console & Arcade Launchers
const libraries = {
  xbox: [
    { title: 'Grand Theft Auto V', url: 'https://xbox.com' },
    { title: 'Call of Duty: Warzone', url: 'https://xbox.com' },
    { title: 'NBA 2K24', url: 'https://xbox.com' }
  ],
  ps4: [
    { title: 'God of War Ragnarök (PS4)', url: 'https://playstation.com' },
    { title: 'Fortnite (PS4)', url: 'https://fortnite.com' }
  ],
  roblox: [
    { title: 'Blox Fruits', url: 'https://roblox.com' },
    { title: 'Da Hood', url: 'https://roblox.com' },
    { title: 'Brookhaven RP', url: 'https://roblox.com' }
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

  if (key === 'snake') {
    title.textContent = '🐍 Instant Arcade: Cyber Snake';
    box.innerHTML = `<div id="snk-sc">Score: 0 (Arrow Keys / WASD)</div><canvas id="snk-box" width="260" height="260"></canvas>`;
    runSnakeGame();
    return;
  }

  const labels = { xbox: '🎮 Xbox Cloud', ps4: '🕹️ PS4 Library', roblox: '🟥 Roblox' };
  title.textContent = labels[key];
  box.innerHTML = `<div class="game-list">${libraries[key].map(g => `
    <div class="game-row" onclick="window.open('${g.url}', '_blank')">
      <span>${g.title}</span>
      <span class="play-pill">LAUNCH ↗</span>
    </div>`).join('')}</div>`;
}

let sVec = { x: 1, y: 0 };
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if ((k === 'arrowup' || k === 'w') && sVec.y !== 1) sVec = { x: 0, y: -1 };
  if ((k === 'arrowdown' || k === 's') && sVec.y !== -1) sVec = { x: 0, y: 1 };
  if ((k === 'arrowleft' || k === 'a') && sVec.x !== 1) sVec = { x: -1, y: 0 };
  if ((k === 'arrowright' || k === 'd') && sVec.x !== -1) sVec = { x: 1, y: 0 };
});

function runSnakeGame() {
  const c = document.getElementById('snk-box');
  const cx = c.getContext('2d');
  let snk = [{ x: 6, y: 6 }];
  let fd = { x: 10, y: 6 };
  let sc = 0;
  sVec = { x: 1, y: 0 };

  snkTimer = setInterval(() => {
    const hd = { x: snk[0].x + sVec.x, y: snk[0].y + sVec.y };
    if (hd.x < 0 || hd.x >= 13 || hd.y < 0 || hd.y >= 13 || snk.some(p => p.x === hd.x && p.y === hd.y)) {
      clearInterval(snkTimer);
      document.getElementById('snk-sc').textContent = `Game Over • Score: ${sc}`;
      return;
    }
    snk.unshift(hd);
    if (hd.x === fd.x && hd.y === fd.y) {
      sc += 10;
      document.getElementById('snk-sc').textContent = `Score: ${sc}`;
      fd = { x: Math.floor(Math.random() * 13), y: Math.floor(Math.random() * 13) };
    } else {
      snk.pop();
    }
    cx.fillStyle = '#050811';
    cx.fillRect(0, 0, 260, 260);
    cx.fillStyle = '#ff3b30';
    cx.fillRect(fd.x * 20, fd.y * 20, 18, 18);
    cx.fillStyle = '#00f0ff';
    snk.forEach(p => cx.fillRect(p.x * 20, p.y * 20, 18, 18));
  }, 130);
}

function cloakPage() {
  const w = window.open('about:blank', '_blank');
  if (!w) { alert('Allow pop-ups to use about:blank cloak!'); return; }
  w.document.write(`<iframe src="${window.location.href}" style="position:fixed;inset:0;width:100%;height:100%;border:none;"></iframe>`);
  w.document.title = 'Untitled document - Google Docs';
}
