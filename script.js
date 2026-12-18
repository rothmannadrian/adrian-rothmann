// Entrances for elements below the first screen. Without this script everything is visible.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const targets = document.querySelectorAll(
    '.reading section > *, .bar, .roles li, .wide > h2, .match > div, .ai-text > *, .skills > div, .edu > div, .contact > h2, .contact-body'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty('--d', `${Math.min(i, 4) * 70}ms`);
      e.target.classList.add('seen');
      e.target.classList.remove('wait');
      observer.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('wait');
    observer.observe(el);
  });
}
