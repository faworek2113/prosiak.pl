'use strict';

// Lokalna, bezpieczna wersja: wyłącznie animowanie dostarczonych multimediów.
// Nie ma wylogowywania, drukowania, pobierania plików, popupów ani przejmowania sterowania.

const IMAGES = ["media/images/77ad9ba7c9f3afd4c5a02dc2823c8e7e.jpg", "media/images/79c71c39a9aa3cbceda3b2e941ed003b.jpg", "media/images/7bd02efd3f07563f561fdb94d4744a75.jpg", "media/images/8a7185158e470db6b499af3f8ec8672b.jpg", "media/images/bceb2df41cb9d2263c460d88e549c0cf.jpg", "media/images/fcc5ce7097ee84716887e01bebd93dd6.jpg"];
const VIDEOS = ["media/videos/19f65a85a2df7f8008172af6bfabf977(1).mp4", "media/videos/19f65a85a2df7f8008172af6bfabf977.mp4", "media/videos/522b4c9240f0278030ff84f6d79448af.mp4", "media/videos/att.PZxdgdS6t93ct5HJoVG6IlZWDsuE5aw9aoVuSjGkrgw.mov"];

const intro = document.getElementById('intro');
const startButton = document.getElementById('start');
const status = document.getElementById('status');
const active = [];
let running = false;
let raf = 0;
let spawnTimer = 0;
let lastSpawn = 0;
let mediaIndex = 0;

const rand = (min, max) => Math.random() * (max - min) + min;

function makeMedia() {
  if (!running) return;
  const useVideo = VIDEOS.length && (mediaIndex % 3 === 2);
  const list = useVideo ? VIDEOS : IMAGES;
  if (!list.length) return;
  const src = list[Math.floor(Math.random() * list.length)];
  const el = document.createElement(useVideo ? 'video' : 'img');
  el.className = 'media';
  el.alt = useVideo ? 'Nagranie' : 'Zdjęcie';
  if (useVideo) {
    el.src = src;
    el.autoplay = true;
    el.loop = true;
    el.muted = false;
    el.playsInline = true;
    el.controls = false;
    el.preload = 'auto';
    el.addEventListener('error', () => removeMedia(item), {once:true});
  } else {
    el.src = src;
    el.draggable = false;
    el.addEventListener('error', () => removeMedia(item), {once:true});
  }
  const w = Math.min(window.innerWidth * (useVideo ? .29 : .23), useVideo ? 360 : 300);
  const x = rand(0, Math.max(0, window.innerWidth - w));
  const y = rand(0, Math.max(0, window.innerHeight - 190));
  const item = {
    el, x, y, vx:rand(-2.8,2.8) || 1.4, vy:rand(-2.3,2.3) || 1.2,
    angle:rand(-12,12), spin:rand(-.45,.45), width:w
  };
  el.style.width = w+'px';
  el.style.left = '0';
  el.style.top = '0';
  document.body.appendChild(el);
  active.push(item);
  mediaIndex++;
  // Keep the animation lively without creating an unbounded number of elements.
  while (active.length > 18) removeMedia(active[0]);
  if (useVideo) {
    const play = el.play();
    if (play && typeof play.catch === 'function') play.catch(() => {
      // Browser autoplay policies may require another click; the page remains usable.
    });
  }
}

function removeMedia(item) {
  if (!item) return;
  const i = active.indexOf(item);
  if (i !== -1) active.splice(i,1);
  if (item.el) {
    if (item.el.tagName === 'VIDEO') item.el.pause();
    item.el.remove();
  }
}

function animate() {
  if (!running) return;
  const vw = window.innerWidth, vh = window.innerHeight;
  for (const item of active) {
    const rect = item.el.getBoundingClientRect();
    const w = rect.width || item.width;
    const h = rect.height || 170;
    item.x += item.vx;
    item.y += item.vy;
    item.angle += item.spin;
    if (item.x < 0 || item.x + w > vw) item.vx *= -1;
    if (item.y < 0 || item.y + h > vh) item.vy *= -1;
    item.x = Math.max(0, Math.min(item.x, Math.max(0, vw-w)));
    item.y = Math.max(0, Math.min(item.y, Math.max(0, vh-h)));
    item.el.style.transform = `translate(${item.x}px, ${item.y}px) rotate(${item.angle}deg)`;
  }
  raf = requestAnimationFrame(animate);
}

function start() {
  if (running) return;
  running = true;
  intro.style.display = 'none';
  status.textContent = 'Esc — zatrzymaj / uruchom ponownie';
  makeMedia();
  makeMedia();
  spawnTimer = window.setInterval(makeMedia, 1050);
  raf = requestAnimationFrame(animate);
}

function stop() {
  running = false;
  window.clearInterval(spawnTimer);
  cancelAnimationFrame(raf);
  [...active].forEach(removeMedia);
  intro.style.display = 'grid';
  status.textContent = 'Zatrzymano — kliknij START, aby wznowić';
}

startButton.addEventListener('click', start);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (running) stop();
    else start();
  }
});
