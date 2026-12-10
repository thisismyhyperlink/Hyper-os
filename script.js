const wpCanvas = document.getElementById('wallpaper-canvas');
const wCtx = wpCanvas.getContext('2d');
let currentTheme = 'cyber';
let drops = [];

function resizeWallpaper() {
  wpCanvas.width = window.innerWidth;
  wpCanvas.height = window.innerHeight;
  drops = Array.from({ length: 70 }, () => ({
    x: Math.random() * wpCanvas.width,
    y: Math.random() * wpCanvas.height,
    r: Math.random() * 2.5 + 1,
    vx: (Math.random() - 0.5) * 0.8,
    vy: Math.random() * 1.2 + 0.4
  }));
}
window.addEventListener('resize', resizeWallpaper);
resizeWallpaper();

function renderWallpaper() {
  wCtx.clearRect(0, 0, wpCanvas.width, wpCanvas.height);

  if (currentTheme === 'cyber') {
    wCtx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
    for (let x = 0; x < wpCanvas.width; x += 60) {
      wCtx.beginPath(); wCtx.moveTo(x, 0); wCtx.lineTo(x, wpCanvas.height); wCtx.stroke();
    }
    wCtx.fillStyle = 'rgba(0, 240, 255, 0.6)';
    drops.forEach(d => {
      d.y += d.vy;
      if (d.y > wpCanvas.height) d.y = 0;
      wCtx.fillRect(d.x, d.y, 2, 10);
    });
  } else if (currentTheme === 'autumn') {
    wCtx.fillStyle = 'rgba(255, 175, 75, 0.65)';
    drops.forEach(d => {
      d.x += Math.sin(d.y * 0.02) * 0.8;
      d.y += d.vy * 0.9;
      if (d.y > wpCanvas.height) d.y = 0;
      wCtx.beginPath(); wCtx.arc(d.x, d.y, d.r + 1.5, 0, Math.PI * 2); wCtx.fill();
    });
  } else if (currentTheme === 'darkwave') {
    wCtx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    const t = Date.now() * 0.0015;
    for (let i = 0; i < 4; i++) {
      wCtx.beginPath();
      for (let x = 0; x <= wpCanvas.width; x += 25) {
        const y = wpCanvas.height * 0.6 + Math.sin(x * 0.005 + t + i) * (35 + i * 12);
        if (x === 0) wCtx.moveTo(x, y); else wCtx.lineTo(x, y);
      }
      wCtx.stroke();
    }
  } else if (currentTheme === 'crimson') {
    wCtx.fillStyle = 'rgba(255, 55, 80, 0.65)';
    drops.forEach(d => {
      d.y -= d.vy;
      d.x += d.vx;
      if (d.y < 0) d.y = wpCanvas.height;
      wCtx.beginPath(); wCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2); wCtx.fill();
    });
  }
  requestAnimationFrame(renderWallpaper);
}
renderWallpaper();

function updateHUDClock() {
  const now = new Date();
  let hrs = now.getHours();
  const ampm = hrs >= 12 ? 'PM' : 'AM';
  hrs = hrs % 12 || 12;
  const mins = String(now.getMinutes()).padStart(2, '0');

  document.getElementById('hud-clock').textContent = `${String(hrs).padStart(2, '0')}:${mins}`;
  document.getElementById('hud-ampm').textContent = ampm;

  const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  const weekdays = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
  const wd = weekdays[now.getDay()];

  document.getElementById('hud-month').textContent = `${months[now.getMonth()]} ${now.getFullYear()}`;
  document.getElementById('hud-daynum').textContent = now.getDate();
  document.getElementById('hud-weekday').textContent = wd;
  document.getElementById('hero-day').textContent = wd.split('').join(' ');
}
setInterval(updateHUDClock, 1000);
updateHUDClock();

let currentEngine = 'Google';
const searchMap = {
  Google: { badge: 'G', url: 'https://google.com' },
  DuckDuckGo: { badge: 'D', url: 'https://duckduckgo.com' },
  Bing: { badge: 'B', url: 'https://bing.com' },
  Brave: { badge: 'Br', url: 'https://brave.com' }
};

document.getElementById('os-search-form').addEventListener('submit', e => {
  e.preventDefault();
  const q = document.getElementById('os-search-input').value.trim();
  if (!q) return;
  const dest = (q.startsWith('http://') || q.startsWith('https://'))
    ? q
    : (q.includes('.') && !q.includes(' '))
      ? 'https://' + q
      : searchMap[currentEngine].url + encodeURIComponent(q);
  window.open(dest, '_blank');
});

let gameInterval = null;
let bestScore = Number(localStorage.getItem('hyper_v11_best') || 0);
document.getElementById('top-score').textContent = `Best: ${bestScore}`;

function recordScore(s) {
  if (s > bestScore) {
    bestScore = s;
    localStorage.setItem('hyper_v11_best', bestScore);
    document.getElementById('top-score').textContent = `Best: ${bestScore}`;
  }
}

function closeAllWindows() {
  clearInterval(gameInterval);
  document.getElementById('os-window').classList.add('hidden');
}

function launchApp(app) {
  clearInterval(gameInterval);
  const overlay = document.getElementById('os-window');
  const title = document.getElementById('window-title');
  const body = document.getElementById('window-body');
  overlay.classList.remove('hidden');

  if (app === 'snake') {
    title.textContent = '🐍 Cyber Snake';
    body.innerHTML = `<div id="snk-score">Score: 0 • Use Arrow Keys or WASD</div><canvas id="snake-canvas" width="300" height="300"></canvas><div style="margin-top:8px;"><button class="pad-btn" onclick="sDir={x:0,y:-1}">⬆️</button> <button class="pad-btn" onclick="sDir={x:-1,y:0}">⬅️</button> <button class="pad-btn" onclick="sDir={x:0,y:1}">⬇️</button> <button class="pad-btn" onclick="sDir={x:1,y:0}">➡️</button></div>`;
    runSnake();
  } else if (app === '2048') {
    title.textContent = '🔢 2048 Neon (Arrow Keys / WASD)';
    body.innerHTML = `<div id="score-2048">Score: 0</div><div class="grid-2048" id="board-2048"></div>`;
    run2048();
  } else if (app === 'aim') {
    title.textContent = '🎯 Aim Lab Reflex';
    body.innerHTML = `<div id="aim-hud">Hits: 0 • 20s Left</div><div id="aim-box"><div id="aim-dot"></div></div>`;
    runAim();
  } else if (app === 'notes') {
    title.textContent = '📝 Cloud Scratchpad (Auto-Saved)';
    const saved = localStorage.getItem('hyper_v11_notes') || '';
    body.innerHTML = `<textarea id="pad-notes" class="os-input" rows="9" placeholder="Write anything here...">${saved}</textarea>`;
    document.getElementById('pad-notes').oninput = e => localStorage.setItem('hyper_v11_notes', e.target.value);
  } else if (app === 'calc') {
    title.textContent = '🧮 Calculator';
    body.innerHTML = `<input id="calc-out" class="os-input" readonly style="text-align:right;font-size:1.2rem;" /><div class="calc-pad">${['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'].map(k => `<button class="pad-btn" onclick="calcKey('${k}')">${k}</button>`).join('')}</div>`;
  } else if (app === 'settings') {
    title.textContent = '⚙️ HYPER-OS Settings';
    body.innerHTML = `
      <div style="text-align:left;display:flex;flex-direction:column;gap:14px;">
        <div>
          <label style="font-size:0.85rem;color:#aaa;">Animated Wallpaper</label>
          <div class="wp-grid">
            <button class="wp-choice ${currentTheme==='cyber'?'active':''}" onclick="setTheme('cyber', this)">Cyber Matrix</button>
            <button class="wp-choice ${currentTheme==='autumn'?'active':''}" onclick="setTheme('autumn', this)">Autumn Breeze</button>
            <button class="wp-choice ${currentTheme==='darkwave'?'active':''}" onclick="setTheme('darkwave', this)">Obsidian Wave</button>
            <button class="wp-choice ${currentTheme==='crimson'?'active':''}" onclick="setTheme('crimson', this)">Crimson Embers</button>
          </div>
        </div>
        <div>
          <label style="font-size:0.85rem;color:#aaa;">Default Search Engine</label>
          <select id="eng-picker" class="os-select" style="margin-top:6px;" onchange="setEngine(this.value)">
            <option value="Google" ${currentEngine==='Google'?'selected':''}>Google</option>
            <option value="DuckDuckGo" ${currentEngine==='DuckDuckGo'?'selected':''}>DuckDuckGo</option>
            <option value="Bing" ${currentEngine==='Bing'?'selected':''}>Bing</option>
            <option value="Brave" ${currentEngine==='Brave'?'selected':''}>Brave Search</option>
          </select>
        </div>
      </div>`;
  }
}

function setTheme(theme, btn) {
  currentTheme = theme;
  document.body.className = `wp-${theme}`;
  document.querySelectorAll('.wp-choice').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function setEngine(eng) {
  currentEngine = eng;
  document.getElementById('top-engine').textContent = `Engine: ${eng}`;
  document.getElementById('search-badge').textContent = searchMap[eng].badge;
  document.getElementById('os-search-input').placeholder = `Search with ${eng} or type a URL...`;
}

let sDir = { x: 1, y: 0 };
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if ((k === 'arrowup' || k === 'w') && sDir.y !== 1) sDir = { x: 0, y: -1 };
  if ((k === 'arrowdown' || k === 's') && sDir.y !== -1) sDir = { x: 0, y: 1 };
  if ((k === 'arrowleft' || k === 'a') && sDir.x !== 1) sDir = { x: -1, y: 0 };
  if ((k === 'arrowright' || k === 'd') && sDir.x !== -1) sDir = { x: 1, y: 0 };
});

function runSnake() {
  const c = document.getElementById('snake-canvas');
  const cx = c.getContext('2d');
  let body = [{ x: 7, y: 7 }];
  let food = { x: 11, y: 7 };
  let score = 0;
  sDir = { x: 1, y: 0 };

  gameInterval = setInterval(() => {
    const head = { x: body[0].x + sDir.x, y: body[0].y + sDir.y };
    if (head.x < 0 || head.x >= 15 || head.y < 0 || head.y >= 15 || body.some(p => p.x === head.x && p.y === head.y)) {
      clearInterval(gameInterval);
      document.getElementById('snk-score').textContent = `Game Over • Final Score: ${score}`;
      return;
    }
    body.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      recordScore(score);
      document.getElementById('snk-score').textContent = `Score: ${score}`;
      food = { x: Math.floor(Math.random() * 15), y: Math.floor(Math.random() * 15) };
    } else {
      body.pop();
    }
    cx.fillStyle = '#060912'; cx.fillRect(0, 0, 300, 300);
    cx.fillStyle = '#ff3b30'; cx.fillRect(food.x * 20, food.y * 20, 18, 18);
    cx.fillStyle = '#00f0ff'; body.forEach(p => cx.fillRect(p.x * 20, p.y * 20, 18, 18));
  }, 120);
  function run2048() {
let grid = Array(16).fill(0);
let score = 0;
function addTile() {
const empty = grid.map((v, i) => v === 0 ? i : -1).filter(i => i !== -1);
if (empty.length) grid[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
}
function draw() {
const board = document.getElementById('board-2048');
if (!board) return;
board.innerHTML = grid.map(v => <div class="cell-2048" style="color:${v >= 8 ? '#00f0ff' : '#fff'}">${v || ''}</div>).join('');
document.getElementById('score-2048').textContent = Score: ${score};
}
function slide(row) {
let arr = row.filter(v => v);
for (let i = 0; i < arr.length - 1; i++) {
if (arr[i] === arr[i + 1]) { arr[i] *= 2; score += arr[i]; recordScore(score); arr[i + 1] = 0; }
}
arr = arr.filter(v => v);
while (arr.length < 4) arr.push(0);
return arr;
}
function move(dir) {
const old = grid.join(',');
for (let i = 0; i < 4; i++) {
let row = new Array();
for (let j = 0; j < 4; j++) {
const idx = dir === 'L' ? i * 4 + j : dir === 'R' ? i * 4 + (3 - j) : dir === 'U' ? j * 4 + i : (3 - j) * 4 + i;
row.push(grid[idx]);
}
const res = slide(row);
for (let j = 0; j < 4; j++) {
const idx = dir === 'L' ? i * 4 + j : dir === 'R' ? i * 4 + (3 - j) : dir === 'U' ? j * 4 + i : (3 - j) * 4 + i;
grid[idx] = res[j];
}
}
if (old !== grid.join(',')) { addTile(); draw(); }
}
window.onkeydown = e => {
if (!document.getElementById('board-2048')) return;
if (e.key === 'ArrowLeft') move('L');
if (e.key === 'ArrowRight') move('R');
if (e.key === 'ArrowUp') move('U');
if (e.key === 'ArrowDown') move('D');
};
addTile(); addTile(); draw();
}
function runAim() {
const box = document.getElementById('aim-box');
const dot = document.getElementById('aim-dot');
let hits = 0, sec = 20;
function hop() {
dot.style.left = Math.floor(Math.random() * (box.clientWidth - 40)) + 'px';
dot.style.top = Math.floor(Math.random() * (box.clientHeight - 40)) + 'px';
}
hop();
dot.onclick = () => {
if (sec <= 0) return;
hits++;
recordScore(hits * 10);
document.getElementById('aim-hud').textContent = Hits: ${hits} • ${sec}s Left;
hop();
};
gameInterval = setInterval(() => {
sec--;
document.getElementById('aim-hud').textContent = Hits: ${hits} • ${sec}s Left;
if (sec <= 0) { clearInterval(gameInterval); dot.style.display = 'none'; }
}, 1000);
}
function calcKey(k) {
const out = document.getElementById('calc-out');
if (k === 'C') out.value = '';
else if (k === '=') { try { out.value = Function('"use strict";return (' + out.value + ')')(); } catch { out.value = 'Error'; } }
else out.value += k;
}
let actx = null, playing = false, synthLoop = null;
function toggleSynth() {
const lbl = document.getElementById('synth-label');
if (playing) { clearInterval(synthLoop); playing = false; lbl.textContent = 'Click to Play'; return; }
actx = actx || new (window.AudioContext || window.webkitAudioContext)();
playing = true; lbl.textContent = 'Playing Chords...';
const freqs = new Array(220, 261.63, 329.63, 392.00, 293.66, 349.23);
let i = 0;
synthLoop = setInterval(() => {
const o = actx.createOscillator(), g = actx.createGain();
o.type = 'sine'; o.frequency.value = freqs[i % freqs.length];
g.gain.setValueAtTime(0.05, actx.currentTime);
g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 1.4);
o.connect(g); g.connect(actx.destination);
o.start(); o.stop(actx.currentTime + 1.4); i++;
}, 1500);
}
function openCloaked() {
const win = window.open('about:blank', '_blank');
if (!win) { alert('Allow pop-ups to open in about:blank cloak mode!'); return; }
win.document.write(<iframe src="${window.location.href}" style="position:fixed;inset:0;width:100%;height:100%;border:none;"></iframe>);
win.document.title = 'Untitled document - Google Docs';
}
