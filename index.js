// Proste, bezpieczne zachowanie strony: kliknięcie zdjęcia przewija do galerii.
(() => {
  const bird = document.getElementById('heroBird');
  const gallery = document.getElementById('galeria');
  if (!bird || !gallery) return;
  const showGallery = () => gallery.scrollIntoView({ behavior: 'smooth' });
  bird.addEventListener('click', showGallery);
  bird.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showGallery();
    }
  });
})();
