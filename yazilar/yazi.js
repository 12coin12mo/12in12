// Videolar tıklanana kadar YouTube'dan bir şey yüklemez; tıklanınca gizliliği artırılmış oynatıcıyla açılır.
for (const kutu of document.querySelectorAll('.video[data-id]')) {
  const dugme = kutu.querySelector('button');
  if (!dugme) continue;
  dugme.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${kutu.dataset.id}?autoplay=1&rel=0`;
    f.title = dugme.getAttribute('aria-label') || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    kutu.replaceChildren(f);
  });
}
