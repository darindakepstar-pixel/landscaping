document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  reveals.forEach(el => revealObserver.observe(el));

  // Accordion
  document.querySelectorAll('.direction-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.direction-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.direction-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.direction-trigger').setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Plants horizontal drag (mouse + touch)
  const scrollEl = document.getElementById('plantsScroll');
  if (scrollEl) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const start = (x) => {
      isDown = true;
      startX = x - scrollEl.offsetLeft;
      scrollLeft = scrollEl.scrollLeft;
      scrollEl.style.cursor = 'grabbing';
      scrollEl.style.userSelect = 'none';
    };
    const move = (x) => {
      if (!isDown) return;
      const walk = (x - scrollEl.offsetLeft - startX) * 1.6;
      scrollEl.scrollLeft = scrollLeft - walk;
    };
    const end = () => {
      isDown = false;
      scrollEl.style.cursor = 'grab';
      scrollEl.style.userSelect = '';
    };

    scrollEl.addEventListener('mousedown', (e) => { e.preventDefault(); start(e.pageX); });
    window.addEventListener('mousemove', (e) => move(e.pageX));
    window.addEventListener('mouseup', end);

    scrollEl.addEventListener('touchstart', (e) => start(e.touches[0].pageX), { passive: true });
    scrollEl.addEventListener('touchmove', (e) => move(e.touches[0].pageX), { passive: true });
    scrollEl.addEventListener('touchend', end);

    scrollEl.style.cursor = 'grab';
  }

  // Nav solid on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 50
      ? 'rgba(15, 36, 28, 0.97)'
      : 'rgba(15, 36, 28, 0.92)';
  });
});
