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
    let dragDist = 0;

    const start = (x) => {
      isDown = true;
      dragDist = 0;
      startX = x - scrollEl.offsetLeft;
      scrollLeft = scrollEl.scrollLeft;
      scrollEl.style.cursor = 'grabbing';
      scrollEl.style.userSelect = 'none';
    };
    const move = (x, dx) => {
      if (!isDown) return;
      dragDist += Math.abs(dx || 0);
      const walk = (x - scrollEl.offsetLeft - startX) * 1.6;
      scrollEl.scrollLeft = scrollLeft - walk;
    };
    const end = () => {
      if (dragDist > 8) scrollEl.dataset.dragged = '1';
      isDown = false;
      scrollEl.style.cursor = 'grab';
      scrollEl.style.userSelect = '';
    };

    scrollEl.addEventListener('mousedown', (e) => { e.preventDefault(); start(e.pageX); });
    window.addEventListener('mousemove', (e) => move(e.pageX, e.movementX));
    window.addEventListener('mouseup', end);

    scrollEl.addEventListener('touchstart', (e) => start(e.touches[0].pageX), { passive: true });
    scrollEl.addEventListener('touchmove', (e) => move(e.touches[0].pageX, 0), { passive: true });
    scrollEl.addEventListener('touchend', end);

    scrollEl.style.cursor = 'grab';
  }

  // Nav solid on scroll
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.background = window.scrollY > 50
        ? 'rgba(15, 36, 28, 0.97)'
        : 'rgba(15, 36, 28, 0.92)';
    });
  }

  // Plant modal data
  const plantData = {
    chrysalido: {
      title: 'Хризалидокарпус',
      tag: 'Интерьер',
      size: 'H 3–5 м · холл / атриум',
      price: 'от ¥1 200',
      img: 'areca-lobby.jpg',
      desc: 'Классическая пальма для холлов и ресепшенов. Любит рассеянный свет, хорошо держит форму в кондиционированных помещениях.'
    },
    'date-canary': {
      title: 'Финиковая канарская',
      tag: 'Кадка / Улица',
      size: 'ствол 4–6 м',
      price: '¥2 500–3 800',
      img: 'date-canary.jpg',
      desc: 'Финик канарский (серебристый). Ствол 4 м — ¥2 500, 5 м — ¥3 200, 6 м — ¥3 800. EXW.'
    },
    trachy: {
      title: 'Трахикарпус Форчуна',
      tag: 'Улица',
      size: 'ствол 2,2 м',
      price: '¥150',
      img: 'trachy-group.jpg',
      desc: 'Одна из самых холодостойких пальм. Хорошо переносит ветер хазри и зимы Баку при правильной посадке.'
    },
    phoenix: {
      title: 'Финиковая (Phoenix)',
      tag: 'Улица',
      size: 'ствол 4–6 м',
      price: '¥2 500–3 800',
      img: 'phoenix.jpg',
      desc: 'Финик канарский. Ствол 4 м — ¥2 500, 5 м — ¥3 200, 6 м — ¥3 800. Для аллей и парадных зон.'
    },
    'olive-tree': {
      title: 'Олива-дерево',
      tag: 'Улица',
      size: 'H 2–3,5 м · штамб',
      price: 'от ¥40,3',
      img: 'olive-tree.jpg',
      desc: 'Штамбовая олива для открытого грунта. Средиземноморский акцент у въездов, террас и в жилых комплексах.'
    },
    'olive-pot': {
      title: 'Олива в кадке',
      tag: 'Кадка',
      size: 'H 2–3 м',
      price: 'от ¥200',
      img: 'olive-modern.jpg',
      desc: 'Мобильный вариант: летом на улице, зимой в тёплом помещении. Идеальна для ресторанов и частных дворов.'
    },
    ficus: {
      title: 'Фикус крупный',
      tag: 'Интерьер',
      size: '3–5 м · атриум',
      price: 'от ¥1 000',
      img: 'ficus-large.jpg',
      desc: 'Крупный формированный фикус для атриумов и торговых центров. Создаёт объём и «живой потолок».'
    },
    podocarpus: {
      title: 'Подокарпус',
      tag: 'Улица',
      size: 'формированный (облака)',
      price: 'от ¥850',
      img: 'podocarpus-cloud.jpg',
      desc: 'Формированное хвойное с «облачной» кроной. Акцент в садах и у входных групп.'
    },
    pyracantha: {
      title: 'Пираканта',
      tag: 'Улица',
      size: 'ягоды · изгородь',
      price: '¥0,65',
      img: 'pyracantha.jpg',
      desc: 'Яркие ягоды осенью–зимой. Используется в живых изгородях и миксбордерах.'
    },
    oleander: {
      title: 'Олеандр',
      tag: 'Улица',
      size: 'цветущий',
      price: 'от ¥45',
      img: 'oleander.jpg',
      desc: 'Жаростойкий цветущий кустарник. Хорошо чувствует себя на солнце Баку.'
    },
    plumeria: {
      title: 'Плюмерия',
      tag: 'Улица / Кадка',
      size: 'цветущая',
      price: 'от ¥120',
      img: 'plumeria.jpg',
      desc: 'Ароматные цветы. В Баку чаще в кадках или защищённых дворах.'
    },
    nandina: {
      title: 'Нандина',
      tag: 'Кадка',
      size: 'H 1–1,55 м',
      price: '¥76',
      img: 'nandina.jpg',
      desc: 'Декоративная листва с сезонным окрасом. Подходит для кадок и полутени.'
    },
    sophora: {
      title: 'Софора японская',
      tag: 'Улица',
      size: 'H до 5 м',
      price: 'от ¥480',
      img: 'sophora.jpg',
      desc: 'Крупное дерево с ажурной кроной. Для парков, аллей и больших дворов.'
    },
    boxwood: {
      title: 'Самшит / бирючина',
      tag: 'Улица',
      size: 'изгородь',
      price: 'от ¥12',
      img: 'boxwood-hedge.jpg',
      desc: 'Классика формованных изгородей и бордюров. Плотная зелёная масса круглый год.'
    },
    livistona: {
      title: 'Ливистона / Ликуала',
      tag: 'Интерьер',
      size: 'веерные · Ø16–18 см',
      price: '¥34,5–39,1',
      img: 'livistona-licuala.jpg',
      desc: 'Веерные пальмы для интерьеров. Теневыносливые позиции из каталога.'
    },
    washingtonia: {
      title: 'Вашингтония (веерная)',
      tag: 'Улица',
      size: 'ствол 4–5 м',
      price: '¥2 300–2 500',
      img: 'roystonea.jpg',
      desc: 'Веерная пальма. Ствол 4 м — ¥2 300, ствол 5 м — ¥2 500. Для аллей и открытых пространств.'
    },
    coconut: {
      title: 'Кокосовая (Хайнань)',
      tag: 'Улица',
      size: 'ствол 3–4 м',
      price: '¥2 200',
      img: 'coconut.jpg',
      desc: 'Кокосовая пальма с Хайнаня. Ствол 3–4 м — ¥2 200 за экземпляр.'
    }
  };

  const modal = document.getElementById('plantModal');
  if (modal) {
    const openModal = (key) => {
      const d = plantData[key];
      if (!d) return;
      document.getElementById('modalImg').src = d.img;
      document.getElementById('modalImg').alt = d.title;
      document.getElementById('modalTag').textContent = d.tag;
      document.getElementById('modalTitle').textContent = d.title;
      document.getElementById('modalSize').textContent = d.size;
      document.getElementById('modalPrice').textContent = d.price;
      document.getElementById('modalDesc').textContent = d.desc;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.plant-link[data-plant]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openModal(el.dataset.plant);
      });
    });

    document.querySelectorAll('.plant-card[data-plant]').forEach(card => {
      card.addEventListener('click', () => {
        if (scrollEl && scrollEl.dataset.dragged === '1') {
          scrollEl.dataset.dragged = '0';
          return;
        }
        openModal(card.dataset.plant);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.dataset.plant);
        }
      });
    });

    modal.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }
});
