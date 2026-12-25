document.querySelectorAll('.catalog section').forEach(section => {
  const track = section.querySelector('.cards');
  const [previous, next] = section.querySelectorAll('.row-heading button');

  function updateButtons() {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  }

  function move(direction) {
    const [first, second] = track.querySelectorAll('article');
    if (!second) return;
    const step = second.offsetLeft - first.offsetLeft;
    track.scrollBy({
      left: direction * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateButtons, { passive: true });
  new ResizeObserver(updateButtons).observe(track);
  updateButtons();
});
