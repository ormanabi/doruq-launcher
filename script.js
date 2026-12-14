const SERVER_IP = 'Oyna.doruqmc.site';
const GITHUB_REPO = 'ormanabi/doruq-launcher';

const FALLBACK_ICON =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#0c0c0f"/>
      <rect x="3" y="3" width="58" height="58" rx="12" fill="none" stroke="#ffffff" stroke-opacity="0.24" stroke-width="2"/>
      <path d="M18 16H26V48H18V16Z" fill="#ffffff"/>
      <path d="M29 16H34C43.2 16 49.5 22.5 49.5 32C49.5 41.5 43.2 48 34 48H29V40.5H33.5C38.6 40.5 41.6 37.1 41.6 32C41.6 26.9 38.6 23.5 33.5 23.5H29V16Z" fill="#ffffff"/>
    </svg>
  `);

const FALLBACK_HEAD =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" fill="#141418"/>
      <rect x="8" y="8" width="48" height="16" fill="#f4f4f6"/>
      <rect x="16" y="24" width="32" height="28" fill="#9d9da8"/>
      <rect x="16" y="32" width="8" height="6" fill="#050506"/>
      <rect x="40" y="32" width="8" height="6" fill="#050506"/>
    </svg>
  `);

let toastTimeout = null;
function showToast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('visible');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.remove('visible'), 2400);
}

async function copyText(val, message) {
  try {
    await navigator.clipboard.writeText(val);
    showToast(message);
  } catch (_) {
    const area = document.createElement('textarea');
    area.value = val;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
    showToast(message);
  }
}

function initPreviewTabs() {
  const buttons = document.querySelectorAll('.mock-nav');
  const panes = document.querySelectorAll('.mock-pane');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.preview;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      panes.forEach((p) => p.classList.toggle('active', p.id === `preview-${target}`));
    });
  });
}

async function fetchLiveServerStatus() {
  const navDot = document.getElementById('navLiveDot');
  const navCount = document.getElementById('navPlayerCount');
  const mockDot = document.getElementById('mockStatusDot');
  const mockStatusText = document.getElementById('mockStatusText');
  const mockPlayersVal = document.getElementById('mockPlayersVal');
  const mockServerIcon = document.getElementById('mockServerIcon');
  const mockServerMotd = document.getElementById('mockServerMotd');
  const mockHeads = document.getElementById('mockPlayerHeads');
  const mockUserAvatar = document.getElementById('mockUserAvatar');
  const mockUserName = document.getElementById('mockUserName');

  mockServerIcon.src = FALLBACK_ICON;
  mockUserAvatar.src = FALLBACK_HEAD;

  try {
    const res = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(SERVER_IP)}`);
    if (!res.ok) throw new Error('status error');
    const data = await res.json();

    if (data && data.online) {
      const online = data.players?.online ?? 0;
      const max = data.players?.max ?? 0;
      navDot.classList.add('online');
      mockDot.classList.add('online');
      navCount.textContent = `${online} Aktif`;
      mockStatusText.textContent = 'SUNUCU AÇIK';
      mockPlayersVal.textContent = `${online} / ${max}`;

      if (data.icon) mockServerIcon.src = data.icon;
      if (Array.isArray(data.motd?.clean) && data.motd.clean.length) {
        mockServerMotd.textContent = `${data.motd.clean.join(' • ').trim()} • ${SERVER_IP}`;
      }

      const list = Array.isArray(data.players?.list) ? data.players.list : [];
      mockHeads.innerHTML = '';
      for (const p of list.slice(0, 5)) {
        if (!p.name) continue;
        const img = document.createElement('img');
        img.alt = p.name;
        img.title = p.name;
        img.src = `https://mc-heads.net/avatar/${encodeURIComponent(p.name)}/32`;
        img.onerror = () => { img.src = FALLBACK_HEAD; };
        mockHeads.appendChild(img);
      }

      if (list[0]?.name) {
        mockUserName.textContent = list[0].name;
        mockUserAvatar.src = `https://mc-heads.net/avatar/${encodeURIComponent(list[0].name)}/56`;
        mockUserAvatar.onerror = () => { mockUserAvatar.src = FALLBACK_HEAD; };
      }
    } else {
      navCount.textContent = 'Kapalı';
      mockStatusText.textContent = 'SUNUCU BAKIMDA';
      mockPlayersVal.textContent = '0 / 0';
    }
  } catch (_) {
    navCount.textContent = '1.21.11';
    mockStatusText.textContent = 'OYNA.DORUQMC.SITE';
    mockPlayersVal.textContent = 'Aktif';
  }
}

async function fetchLatestRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    if (!res.ok) return;
    const rel = await res.json();

    if (rel.tag_name) {
      document.getElementById('releaseVersionLabel').textContent = rel.tag_name;
    }

    const exeAsset = (rel.assets || []).find((a) => a.name.toLowerCase().endsWith('.exe'));
    if (exeAsset) {
      const sizeMb = (exeAsset.size / (1024 * 1024)).toFixed(1);
      document.getElementById('releaseSizeLabel').textContent = `Kurulum Sihirbazı (.exe) • ${sizeMb} MB`;
      document.getElementById('mainDownloadBtn').href = exeAsset.browser_download_url;

      if (typeof exeAsset.download_count === 'number' && exeAsset.download_count > 0) {
        document.getElementById('downloadCountBadge').textContent =
          `${exeAsset.download_count.toLocaleString('tr-TR')} kez indirildi`;
      }
    }
  } catch (_) {}
}

function initAmbientParticles() {
  const canvas = document.getElementById('ambientCanvas');
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const dots = Array.from({ length: 32 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.4 + 0.5,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -Math.random() * 0.24 - 0.05,
    a: Math.random() * 0.32 + 0.08
  }));

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -8) { d.y = h + 8; d.x = Math.random() * w; }
      if (d.x < -8) d.x = w + 8;
      if (d.x > w + 8) d.x = -8;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${d.a})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  initAmbientParticles();
  initPreviewTabs();
  fetchLiveServerStatus();
  fetchLatestRelease();

  document.getElementById('navCopyIp').addEventListener('click', () => {
    copyText(SERVER_IP, `Sunucu adresi kopyalandı: ${SERVER_IP}`);
  });
  document.getElementById('heroCopyIp').addEventListener('click', () => {
    copyText(SERVER_IP, `Sunucu adresi kopyalandı: ${SERVER_IP}`);
  });
  document.getElementById('btnCopySha').addEventListener('click', () => {
    const sha = document.getElementById('sha256Value').textContent.trim();
    copyText(sha, 'SHA-256 doğrulama özeti kopyalandı.');
  });
});
