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
      body.style.cssText = 'display:flex;flex-direction:column;align-items:center;padding:12px 14px 16px;gap:10px;overflow-y:auto;';
      let activeCleanup = null;
      const cleanup = () => { if (activeCleanup) { activeCleanup(); activeCleanup = null; } };

      const tabs = document.createElement('div');
      tabs.style.cssText = 'display:flex;gap:8px;width:100%;justify-content:center;flex-wrap:wrap;z-index:2;';
      const stage = document.createElement('div');
      stage.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;';

      const games = [
        { id: 'racer', label: '3D Cyber Racer' },
        { id: 'fps', label: '3D Raycaster FPS' },
        { id: 'pulse', label: 'Geometry Pulse' }
      ];

      function switchGame(id) {
        cleanup();
        stage.innerHTML = '';
        Array.from(tabs.children).forEach(b => {
          const active = b.dataset.g === id;
          b.style.background = active ? '#ffffff' : 'rgba(255,255,255,0.12)';
          b.style.color = active ? '#0b0d12' : '#ffffff';
        });
        if (id === 'racer') startRacer();
        if (id === 'fps') startFPS();
        if (id === 'pulse') startPulse();
      }

      games.forEach(g => {
        const btn = document.createElement('button');
        btn.dataset.g = g.id;
        btn.textContent = g.label;
        btn.style.cssText = 'padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.28);font-weight:700;font-size:12px;cursor:pointer;transition:0.2s;';
        btn.addEventListener('click', () => switchGame(g.id));
        tabs.appendChild(btn);
      });

      body.append(tabs, stage);

      // --- GAME 1: 3D CYBER RACER ---
      function startRacer() {
        const info = document.createElement('div');
        info.style.cssText = 'font-size:12px;font-weight:600;color:#38bdf8;';
        const canvas = document.createElement('canvas');
        canvas.width = 320; canvas.height = 210;
        canvas.style.cssText = 'background:#07090e;border:1px solid rgba(255,255,255,0.25);border-radius:12px;touch-action:none;';
        const ctx = canvas.getContext('2d');

        let px = 0, speed = 5, score = 0, stripe = 0, leftHeld = false, rightHeld = false;
        let cars = [{ lane: -0.55, z: 1 }, { lane: 0.55, z: 0.55 }];

        const controls = document.createElement('div');
        controls.style.cssText = 'display:flex;gap:14px;width:100%;justify-content:center;';
        const mkHold = (txt, setFn) => {
          const b = document.createElement('button');
          b.textContent = txt;
          b.style.cssText = 'padding:8px 26px;border-radius:10px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.12);color:#fff;font-weight:700;font-size:14px;cursor:pointer;user-select:none;';
          b.addEventListener('pointerdown', (e) => { e.preventDefault(); setFn(true); });
          b.addEventListener('pointerup', () => setFn(false));
          b.addEventListener('pointerleave', () => setFn(false));
          return b;
        };
        controls.append(mkHold('◀ STEER', v => leftHeld = v), mkHold('STEER ▶', v => rightHeld = v));

        const onKey = (e, down) => {
          if (e.key === 'ArrowLeft' || e.key === 'a') leftHeld = down;
          if (e.key === 'ArrowRight' || e.key === 'd') rightHeld = down;
        };
        const kd = e => onKey(e, true), ku = e => onKey(e, false);
        window.addEventListener('keydown', kd);
        window.addEventListener('keyup', ku);

        const loop = setInterval(() => {
          if (!document.body.contains(canvas)) { cleanup(); return; }
          if (leftHeld) px = Math.max(-0.82, px - 0.055);
          if (rightHeld) px = Math.min(0.82, px + 0.055);
          score += 1;
          speed = Math.min(11, 5 + score * 0.002);
          stripe = (stripe + speed * 0.03) % 1;
          info.textContent = `SPEED: ${Math.floor(speed * 24)} MPH  |  DIST: ${score}m`;

          ctx.fillStyle = '#07090e';
          ctx.fillRect(0, 0, 320, 210);
          // Horizon glow
          const grad = ctx.createLinearGradient(0, 50, 0, 105);
          grad.addColorStop(0, 'rgba(56,189,248,0)');
          grad.addColorStop(1, 'rgba(56,189,248,0.35)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 50, 320, 55);

          // 3D Road trapezoid
          ctx.fillStyle = '#111622';
          ctx.beginPath();
          ctx.moveTo(135, 100); ctx.lineTo(185, 100);
          ctx.lineTo(310, 210); ctx.lineTo(10, 210);
          ctx.closePath(); ctx.fill();

          // Neon road edges
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(135, 100); ctx.lineTo(10, 210); ctx.moveTo(185, 100); ctx.lineTo(310, 210); ctx.stroke();

          // Moving lane dashes
          for (let i = 0; i < 6; i++) {
            const t = ((i + stripe) / 6);
            const y = 100 + Math.pow(t, 1.7) * 110;
            const h = 3 + t * 10;
            ctx.fillStyle = 'rgba(255,255,255,0.7)';
            ctx.fillRect(159, y, 2, h);
          }

          // Traffic cars
          cars.forEach(c => {
            c.z -= speed * 0.0032;
            if (c.z <= 0.05) {
              c.z = 1;
              c.lane = [-0.55, 0, 0.55][Math.floor(Math.random() * 3)];
            }
            const p = 1 - c.z;
            const scale = 0.15 + Math.pow(p, 1.6) * 0.95;
            const cy = 100 + Math.pow(p, 1.6) * 105;
            const roadHalfW = 25 + Math.pow(p, 1.6) * 125;
            const cx = 160 + c.lane * roadHalfW;
            const w = 44 * scale, h = 24 * scale;

            ctx.fillStyle = '#f43f5e';
            ctx.fillRect(cx - w / 2, cy - h, w, h);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(cx - w * 0.35, cy - h * 0.85, w * 0.7, h * 0.35);

            if (p > 0.86 && p < 0.98 && Math.abs(c.lane - px) < 0.32) {
              score = 0; speed = 5; c.z = 1;
              info.textContent = 'CRASHED! Restarting...';
            }
          });

          // Player Cyber Car
          const playerX = 160 + px * 130;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(playerX - 24, 182, 48, 20);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(playerX - 18, 174, 36, 10);
          ctx.fillStyle = '#f43f5e';
          ctx.fillRect(playerX - 20, 194, 10, 4);
          ctx.fillRect(playerX + 10, 194, 10, 4);
        }, 16);

        stage.append(info, canvas, controls);
        activeCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
      }

      // --- GAME 2: 3D RAYCASTER FPS ---
      function startFPS() {
        const info = document.createElement('div');
        info.style.cssText = 'font-size:12px;font-weight:600;color:#38bdf8;';
        const canvas = document.createElement('canvas');
        canvas.width = 320; canvas.height = 195;
        canvas.style.cssText = 'background:#07090e;border:1px solid rgba(255,255,255,0.25);border-radius:12px;touch-action:none;';
        const ctx = canvas.getContext('2d');

        const map = [,
 ,
 ,
 ,
 ,
 ,
          [1,1,1,1,1,1,1,1]
        ];
        let posX = 3.5, posY = 3.5, angle = 0, flash = 0, hits = 0;
        let target = { x: 5.5, y: 1.5 };
        const keys = {};

        const shoot = () => {
          flash = 6;
          const dx = target.x - posX, dy = target.y - posY;
          const dist = Math.hypot(dx, dy);
          let diff = Math.atan2(dy, dx) - angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          if (Math.abs(diff) < 0.25 && dist < 6) {
            hits++;
            const spots = [[1.5,1.5],[5.5,1.5],[1.5,5.5],[5.5,5.5],[3.5,1.5]];
            const pick = spots[Math.floor(Math.random() * spots.length)];
            target = { x: pick[0], y: pick[1] };
          }
        };

        const bar = document.createElement('div');
        bar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center;';
        const mkCtrl = (txt, k, isFire) => {
          const b = document.createElement('button');
          b.textContent = txt;
          b.style.cssText = `padding:7px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.28);background:${isFire ? '#f43f5e' : 'rgba(255,255,255,0.12)'};color:#fff;font-weight:700;font-size:12px;cursor:pointer;user-select:none;`;
          if (isFire) b.addEventListener('pointerdown', (e) => { e.preventDefault(); shoot(); });
          else {
            b.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[k] = true; });
            b.addEventListener('pointerup', () => keys[k] = false);
            b.addEventListener('pointerleave', () => keys[k] = false);
          }
          return b;
        };
        bar.append(mkCtrl('◀ TURN', 'L'), mkCtrl('▲ MOVE', 'F'), mkCtrl('TURN ▶', 'R'), mkCtrl('FIRE', '', true));

        const kd = e => {
          if (e.key === 'ArrowLeft' || e.key === 'a') keys.L = true;
          if (e.key === 'ArrowRight' || e.key === 'd') keys.R = true;
          if (e.key === 'ArrowUp' || e.key === 'w') keys.F = true;
          if (e.key === ' ') shoot();
        };
        const ku = e => {
          if (e.key === 'ArrowLeft' || e.key === 'a') keys.L = false;
          if (e.key === 'ArrowRight' || e.key === 'd') keys.R = false;
          if (e.key === 'ArrowUp' || e.key === 'w') keys.F = false;
        };
        window.addEventListener('keydown', kd);
        window.addEventListener('keyup', ku);

        const loop = setInterval(() => {
          if (!document.body.contains(canvas)) { cleanup(); return; }
          if (keys.L) angle -= 0.065;
          if (keys.R) angle += 0.065;

         if (keys.F) {
            const nx = posX + Math.cos(angle) * 0.08;
            const ny = posY + Math.sin(angle) * 0.08;
            if (map[Math.floor(ny)][Math.floor(nx)] === 0) { posX = nx; posY = ny; }
          }
          info.textContent = '3D ARENA  |  DRONES BLASTED: ' + hits;

          ctx.fillStyle = '#090c14'; ctx.fillRect(0, 0, 320, 97);
          ctx.fillStyle = '#141926'; ctx.fillRect(0, 97, 320, 98);

          const rays = 80, fov = 1.05;
          for (let i = 0; i < rays; i++) {
            const ra = angle - fov / 2 + (i / rays) * fov;
            let dist = 0, hit = false;
            const cos = Math.cos(ra), sin = Math.sin(ra);
            while (!hit && dist < 8) {
              dist += 0.05;
              const tx = Math.floor(posX + cos * dist), ty = Math.floor(posY + sin * dist);
              if (map[ty] && map[ty][tx] === 1) hit = true;
            }
            const corr = dist * Math.cos(ra - angle);
            const h = Math.min(195, 165 / Math.max(0.2, corr));
            const shade = Math.max(35, Math.floor(230 - corr * 28));
            ctx.fillStyle = 'rgb(' + Math.floor(shade * 0.3) + ',' + Math.floor(shade * 0.75) + ',' + shade + ')';
            ctx.fillRect(i * 4, 97 - h / 2, 4, h);
          }

          const dx = target.x - posX, dy = target.y - posY;
          const dist = Math.hypot(dx, dy);
          let diff = Math.atan2(dy, dx) - angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          if (Math.abs(diff) < 0.6) {
            const sx = 160 + (diff / 0.52) * 160;
            const size = Math.min(90, 95 / Math.max(0.3, dist));
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath(); ctx.arc(sx, 97, size / 2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(sx, 97, size / 5, 0, Math.PI * 2); ctx.fill();
          }

          ctx.fillStyle = flash > 0 ? '#38bdf8' : '#ffffff';
          ctx.fillRect(148, 152, 24, 43);
          if (flash > 0) {
            ctx.fillStyle = 'rgba(56,189,248,0.65)';
            ctx.beginPath(); ctx.arc(160, 145, 16, 0, Math.PI * 2); ctx.fill();
            flash--;
          }
        }, 16);

        stage.append(info, canvas, bar);
        activeCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
      }

      // --- GAME 3: GEOMETRY PULSE RUNNER ---
      function startPulse() {
        const info = document.createElement('div');
        info.style.cssText = 'font-size:12px;font-weight:600;color:#38bdf8;';
        const canvas = document.createElement('canvas');
        canvas.width = 320; canvas.height = 195;
        canvas.style.cssText = 'background:#07090e;border:1px solid rgba(255,255,255,0.25);border-radius:12px;touch-action:none;';
        const ctx = canvas.getContext('2d');

        let py = 136, vy = 0, jumps = 0, rot = 0, score = 0, speed = 4.6;
        let spikes = [{ x: 340 }, { x: 540 }];

        const jump = () => {
          if (jumps < 2) { vy = -8.6; jumps++; }
        };
        canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); jump(); });
        const kd = e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') jump(); };
        window.addEventListener('keydown', kd);

        const loop = setInterval(() => {
          if (!document.body.contains(canvas)) { cleanup(); return; }
          vy += 0.52;
          py += vy;
          if (py >= 136) { py = 136; vy = 0; jumps = 0; rot = Math.round(rot / (Math.PI / 2)) * (Math.PI / 2); }
          else { rot += 0.14; }

          score++;
          speed = Math.min(8.5, 4.6 + score * 0.0015);
          info.textContent = 'TAP SCREEN OR SPACE TO JUMP  |  SCORE: ' + Math.floor(score / 5);

          ctx.fillStyle = '#07090e'; ctx.fillRect(0, 0, 320, 195);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(0, 160); ctx.lineTo(320, 160); ctx.stroke();

          spikes.forEach(s => {
            s.x -= speed;
            if (s.x < -30) s.x = 340 + Math.random() * 140;
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.moveTo(s.x, 160); ctx.lineTo(s.x + 12, 134); ctx.lineTo(s.x + 24, 160);
            ctx.closePath(); ctx.fill();

            if (s.x < 72 && s.x + 20 > 52 && py + 22 > 138) {
              score = 0; speed = 4.6; s.x = 360;
              info.textContent = 'SHATTERED! Tap to keep running';
            }
          });

          ctx.save();
          ctx.translate(62, py + 12);
          ctx.rotate(rot);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(-12, -12, 24, 24);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.strokeRect(-8, -8, 16, 16);
          ctx.restore();
        }, 16);

        stage.append(info, canvas);
        activeCleanup = () => { clearInterval(loop); window.removeEventListener('keydown', kd); };
      }

      switchGame('racer');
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
