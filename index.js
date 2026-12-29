'use strict';

// Bezpieczna przeróbka efektu ptoszek.pl:
// osobne okna przeglądarki poruszają się i odbijają od krawędzi ekranu.
// Nie ma wylogowywania, drukowania, pobierania plików ani próśb o uprawnienia.

const IMAGES = ["media/images/photo-01.jpg", "media/images/photo-02.jpg", "media/images/photo-03.jpg", "media/images/photo-04.jpg", "media/images/photo-05.jpg", "media/images/photo-06.jpg"];
const VIDEOS = ["media/videos/clip-01.mp4", "media/videos/clip-02.mp4", "media/videos/clip-03.mp4", "media/videos/clip-04.mov"];
const openedWindows = [];
let spaceCount = 0;
let mediaIndex = 0;

function chooseMedia() {
  // Mieszamy zdjęcia i filmy, żeby oba typy pojawiały się w osobnych oknach.
  const all = [...IMAGES.map(src => ({ type: 'image', src })),
               ...VIDEOS.map(src => ({ type: 'video', src }))];
  const item = all[mediaIndex % all.length];
  mediaIndex++;
  return item;
}

function openFlyingWindow() {
  const item = chooseMedia();
  const width = item.type === 'video' ? 480 : 380;
  const height = item.type === 'video' ? 300 : 420;
  const maxX = Math.max(0, screen.availWidth - width - 12);
  const maxY = Math.max(0, screen.availHeight - height - 12);
  const left = Math.floor(Math.random() * (maxX + 1));
  const top = Math.floor(Math.random() * (maxY + 1));
  const params = new URLSearchParams({ type: item.type, src: item.src });
  const popup = window.open(
    `popup.html?${params.toString()}`,
    '_blank',
    `popup=yes,width=${width},height=${height},left=${left},top=${top}`
  );
  if (popup) openedWindows.push(popup);
}

function handleActivation(event) {
  if (event.type === 'keydown') {
    if (event.code !== 'Space' || event.repeat) return;
    event.preventDefault();
    spaceCount++;
    const hint = document.getElementById('hint');
    if (spaceCount < 3) {
      hint.textContent = `Jeszcze ${3 - spaceCount} razy spacja...`;
    } else {
      hint.textContent = 'Okna już latają. Spacja lub kliknięcie otwiera następne.';
    }
    openFlyingWindow();
    return;
  }
  // Kliknięcie również otwiera pojedyncze okno, bez przechwytywania kursora.
  if (event.target.closest('a, button')) return;
  openFlyingWindow();
}

document.addEventListener('keydown', handleActivation);
document.addEventListener('click', handleActivation);
