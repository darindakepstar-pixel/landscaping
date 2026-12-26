// AMMA Flowers Catalog — light interactions

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Plants horizontal scroll — mouse drag support
  const scrollEl = document.getElementById('plantsScroll');
  if (scrollEl) {
    let isDown = false;
    let startX;
    let scrollLeft;

    scrollEl.addEventListener('mousedown', (e) => {
      isDown = true;
      scrollEl.style.cursor = 'grabbing';
      startX = e.pageX - scrollEl.offsetLeft;
      scrollLeft = scrollEl.scrollLeft;
    });

    scrollEl.addEventListener('mouseleave', () => {
      isDown = false;
      scrollEl.style.cursor = 'grab';
    });

    scrollEl.addEventListener('mouseup', () => {
      isDown = false;
      scrollEl.style.cursor = 'grab';
    });

    scrollEl.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scrollEl.offsetLeft;
      const walk = (x - startX) * 1.4;
      scrollEl.scrollLeft = scrollLeft - walk;
    });

    // Touch is native, just set cursor
    scrollEl.style.cursor = 'grab';
  }

  // Subtle nav background on scroll
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.style.background = 'rgba(15, 36, 28, 0.97)';
    } else {
      nav.style.background = 'rgba(15, 36, 28, 0.92)';
    }
  });
});
