const apps = {
  roblox: {
    name: "ROBLOX",
    color: "#e31a2e",
    glow: "rgba(227,26,46,0.3)",
    url: "roblox://",
    fallback: "https://www.roblox.com",
    sub: "Roblox se abrirá si está instalado en tu dispositivo. Si no, te llevará al sitio oficial.",
    icon: `<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg"><path d="M10 3.5 L40 12 L46.5 40.5 L16.5 47 Z" fill="#fff"/></svg>`
  },
  minecraft: {
    name: "MINECRAFT",
    color: "#5a9a28",
    glow: "rgba(90,154,40,0.3)",
    url: "minecraft://",
    fallback: "https://www.minecraft.net",
    sub: "Minecraft se abrirá si está instalado en tu dispositivo. Si no, te llevará al sitio oficial.",
    icon: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="4" width="48" height="56" rx="4" fill="#fff"/><rect x="16" y="16" width="10" height="10" fill="#0f1318"/><rect x="38" y="16" width="10" height="10" fill="#0f1318"/><rect x="24" y="30" width="16" height="6" fill="#0f1318"/><rect x="18" y="36" width="10" height="8" fill="#0f1318"/><rect x="36" y="36" width="10" height="8" fill="#0f1318"/></svg>`
  },
  discord: {
    name: "DISCORD",
    color: "#5865f2",
    glow: "rgba(88,101,242,0.3)",
    url: "discord://",
    fallback: "https://discord.com/app",
    sub: "Discord se abrirá si está instalado en tu dispositivo. Si no, irás a la versión web.",
    icon: `<svg viewBox="0 0 71 55" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M60.1 4.9A58.5 58.5 0 0 0 45.6.4a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.3 0A37.6 37.6 0 0 0 25.5.5a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 10.8 4.9a.2.2 0 0 0-.1.1C1.6 18.1-.9 31 .3 43.7a.2.2 0 0 0 .1.1 58.8 58.8 0 0 0 17.7 9 .2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.3l1.1-.9a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.6 0a.2.2 0 0 1 .2 0l1.1.9a.2.2 0 0 1 0 .3 36.2 36.2 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47.1 47.1 0 0 0 3.6 5.9.2.2 0 0 0 .2.1 58.6 58.6 0 0 0 17.8-9 .2.2 0 0 0 .1-.1C73 29 70 16.3 60.2 5a.2.2 0 0 0-.1-.1zM23.7 36.3c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2 6.5 3.3 6.4 7.2c0 3.9-2.8 7.2-6.4 7.2zm23.6 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2 6.5 3.3 6.4 7.2c0 3.9-2.8 7.2-6.4 7.2z"/></svg>`
  }
};

let currentApp = null;

function openModal(appKey) {
  currentApp = appKey;
  const app = apps[appKey];

  document.getElementById('modalGlow').style.background = app.color;

  const iconWrap = document.getElementById('modalIcon');
  iconWrap.innerHTML = app.icon;
  iconWrap.style.background = `linear-gradient(135deg, ${app.color}cc, ${app.color})`;
  iconWrap.style.boxShadow = `0 8px 24px ${app.glow}`;

  document.getElementById('modalTitle').textContent = `¿Abrir ${app.name}?`;
  document.getElementById('modalSub').textContent = app.sub;
  document.getElementById('modalUrl').textContent = app.url;

  const openBtn = document.getElementById('modalOpenBtn');
  openBtn.style.background = `linear-gradient(135deg, ${app.color}cc, ${app.color})`;
  openBtn.style.boxShadow = `0 4px 20px ${app.glow}`;

  document.getElementById('modalBox').style.borderColor = `${app.color}33`;

  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
  currentApp = null;
}

function closeOnOverlay(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

function confirmOpen() {
  if (!currentApp) return;
  const app = apps[currentApp];

  const start = Date.now();
  window.location.href = app.url;

  setTimeout(() => {
    if (Date.now() - start < 2000) {
      window.open(app.fallback, '_blank');
    }
  }, 1500);

  closeModal();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
