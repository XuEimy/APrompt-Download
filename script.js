const nav = document.querySelector('[data-nav]');
const demoVideo = document.querySelector('[data-demo-video]');
const demoCaption = document.querySelector('[data-demo-caption]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('scroll', () => {
  nav?.classList.toggle('is-scrolled', window.scrollY > 16);
}, { passive: true });

document.querySelectorAll('.demo-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.demo-tab').forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
    });

    if (!demoVideo) return;
    demoVideo.pause();
    demoVideo.src = tab.dataset.video;
    demoVideo.setAttribute('aria-label', `${tab.textContent.trim()}演示`);
    demoVideo.load();
    if (!reduceMotion) demoVideo.play().catch(() => {});
    if (demoCaption) demoCaption.textContent = tab.dataset.caption;
  });
});

const reveals = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  reveals.forEach((item) => observer.observe(item));
}
