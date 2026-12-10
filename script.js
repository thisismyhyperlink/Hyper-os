// 1. Live Animated Particle System (Changes color with wallpaper theme)
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let particleColor = 'rgba(0, 240, 255, 0.55)';

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 65; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.6 + 1,
    dx: (Math.random() - 0.5) * 0.9,
    dy: (Math.random() - 0.5) * 0.9
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = particleColor;
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 2. Live Clock, Day Banner & Fake Ping
function updateClock() {
  const now = new Date();
  const days = ['S U N D A Y', 'M O N D A Y', 'T U E S D A Y', 'W E D N E S D A Y', 'T H U R S D A Y', 'F R I D A Y', 'S A T U R D A Y'];
  document.getElementById('day-banner').textContent = days[now.getDay()];
  document.getElementById('live-clock').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  document.getElementById('cal-date').textContent = now.getDate();

  const ping = (Math.random() * (0.5 - 0.2) + 0.2).toFixed(1);
  document.getElementById('node-ping').textContent = `${ping}ms // TOKYO-X9 QUANTUM TUNNEL`;
}
setInterval(updateClock, 1000);
updateClock();

// 3. Tab Switching (Tab 1: Home, Tab 2: Settings)
function switchTab(tabName) {
  document.getElementById('tab-home').classList.toggle('hidden', tabName !== 'home');
  document.getElementById('tab-settings').classList.toggle('hidden', tabName !== 'settings');
  document.getElementById('dock-home').classList.toggle('active', tabName === 'home');
  document.getElementById('dock-settings').classList.toggle('active', tabName === 'settings');
}

// 4. Console Apps Data with REAL Direct URLs (So the school filter blocks them!)
const consoleGames = {
  xbox: [
    { name: 'Grand Theft Auto V', url: 'https://xbox.com' },
    { name: 'Call of Duty: Warzone', url: 'https://xbox.com' },
    { name: 'NBA 2K24', url: 'https://xbox.com' }
  ],
  ps4: [
    { name: 'God of War Ragnarök', url: 'https://playstation.com' },
    { name: 'Fortnite', url: 'https://fortnite.com' }
  ],
  roblox: [
    { name: 'Blox Fruits', url: 'https://roblox.com' },
    { name: 'Da Hood', url: 'https://roblox.com' },
    { name: 'Brookhaven RP', url: 'https://roblox.com' }
  ]
};

function openConsole(type) {
  switchTab('home');
  const drawer = document.getElementById('game-drawer');
  const title = document.getElementById('drawer-title');
  const grid = document.getElementById('drawer-games');

  const names = { xbox: '🎮 Xbox Cloud Library', ps4: '🕹️ PS4 Remote Play', roblox: '🟥 Roblox EVO Client' };
  title.textContent = names[type];
  grid.innerHTML = '';

  consoleGames[type].forEach(game => {
    const tile = document.createElement('div');
    tile.className = 'game-tile';
    tile.textContent = game.name;
    tile.onclick = () => launchRealUrl(game.name, game.url);
    grid.appendChild(tile);
  });

  drawer.classList.remove('hidden');
}

function closeDrawer() {
  document.getElementById('game-drawer').classList.add('hidden');
}

// 5. Settings: Live Wallpaper & Search Engine
function setWallpaper(wpClass, themeKey, btn) {
  document.body.className = wpClass;
  document.querySelectorAll('.wp-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const colors = {
    cyber: 'rgba(0, 240, 255, 0.55)',
    autumn: 'rgba(255, 175, 80, 0.65)',
    darkwave: 'rgba(255, 255, 255, 0.45)',
    crimson: 'rgba(255, 50, 75, 0.6)'
  };
  particleColor = colors[themeKey] || 'rgba(255,255,255,0.5)';
}

function changeEngine() {
  const engine = document.getElementById('engine-select').value;
  document.getElementById('active-engine-label').textContent = engine;
  document.getElementById('proxy-search').placeholder = `Search with ${engine} or enter any URL (e.g. youtube.com)...`;
}

// 6. Real Working Search Bar & URL Redirect
document.getElementById('search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const raw = document.getElementById('proxy-search').value.trim();
  if (!raw) return;

  const engine = document.getElementById('engine-select').value;
  const searchUrls = {
    Google: 'https://google.com',
    DuckDuckGo: 'https://duckduckgo.com',
    Bing: 'https://bing.com',
    Brave: 'https://brave.com'
  };

  let targetUrl = '';
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    targetUrl = raw;
  } else if (raw.includes('.') && !raw.includes(' ')) {
    targetUrl = 'https://' + raw;
  } else {
    targetUrl = searchUrls[engine] + encodeURIComponent(raw);
  }

  launchRealUrl(raw, targetUrl);
});

// Brief "Quantum Tunnel" bar before opening the real destination
function launchRealUrl(label, url) {
  const modal = document.getElementById('connect-modal');
  const fill = document.getElementById('progress-fill');
  const heading = document.getElementById('modal-heading');

  modal.classList.remove('hidden');
  fill.style.width = '0%';
  heading.textContent = `TUNNELING TO: ${label.toUpperCase()}`;

  let progress = 0;
  const interval = setInterval(() => {
    progress += 25;
    fill.style.width = `${progress}%`;
    if (progress >= 100) {
      clearInterval(interval);
      modal.classList.add('hidden');
      window.open(url, '_blank');
    }
  }, 180);
}

// 7. Working Tab Cloak (Changes tab title to Google Docs)
function cloakTab() {
  document.title = 'Untitled document - Google Docs';
  alert('Tab Cloaked as Google Docs!');
}