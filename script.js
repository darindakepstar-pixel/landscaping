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
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger slightly
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (i % 4) * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // Accordion directions
  document.querySelectorAll('.direction-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.direction-item');
      const isOpen = item.classList.contains('open');

      // Close others (optional — single open)
      document.querySelectorAll('.direction-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.direction-trigger').setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen);
    });
  });

  // Plants drag scroll
  const scrollEl = document.getElementById('plantsScroll');
  if (scrollEl) {
    let isDown = false, startX, scrollLeft;
    scrollEl.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - scrollEl.offsetLeft;
      scrollLeft = scrollEl.scrollLeft;
    });
    scrollEl.addEventListener('mouseleave', () => { isDown = false; });
    scrollEl.addEventListener('mouseup', () => { isDown = false; });
    scrollEl.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scrollEl.offsetLeft;
      scrollEl.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

  // Nav solid on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 50
      ? 'rgba(15, 36, 28, 0.97)'
      : 'rgba(15, 36, 28, 0.92)';
  });
});
