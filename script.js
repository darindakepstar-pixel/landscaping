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

  // —— Horizontal plant carousel: mouse drag + wheel + touch ——
  const scrollEl = document.getElementById('plantsScroll');
  let wasDragged = false;

  if (scrollEl) {
    let isDown = false;
    let startX = 0;
    let startScroll = 0;

    scrollEl.style.cursor = 'grab';

    // Prevent native image drag
    scrollEl.querySelectorAll('img').forEach(img => {
      img.addEventListener('dragstart', e => e.preventDefault());
      img.setAttribute('draggable', 'false');
    });

    const onDown = (clientX) => {
      isDown = true;
      wasDragged = false;
      startX = clientX;
      startScroll = scrollEl.scrollLeft;
      scrollEl.style.cursor = 'grabbing';
      scrollEl.classList.add('is-dragging');
    };

    const onMove = (clientX) => {
      if (!isDown) return;
      const dx = clientX - startX;
      if (Math.abs(dx) > 5) wasDragged = true;
      scrollEl.scrollLeft = startScroll - dx;
    };

    const onUp = () => {
      if (!isDown) return;
      isDown = false;
      scrollEl.style.cursor = 'grab';
      scrollEl.classList.remove('is-dragging');
    };

    scrollEl.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      onDown(e.clientX);
    });
    window.addEventListener('mousemove', (e) => onMove(e.clientX));
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mouseleave', onUp);

    // Touch
    scrollEl.addEventListener('touchstart', (e) => {
      onDown(e.touches[0].clientX);
    }, { passive: true });
    scrollEl.addEventListener('touchmove', (e) => {
      onMove(e.touches[0].clientX);
    }, { passive: true });
    scrollEl.addEventListener('touchend', onUp);

    // Mouse wheel → horizontal
    scrollEl.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        scrollEl.scrollLeft += e.deltaY;
      }
    }, { passive: false });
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

  // Plant modal data — prices from supplier tables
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
      size: '¥7 000 за 1 м ствола',
      price: 'от ¥7 000',
      img: 'date-canary.jpg',
      desc: 'Phoenix canariensis (加拿利海枣). Цена EXW: ¥7 000 за 1 метр ствола — прайс «Рекомендуемые растения».'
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
      size: '¥7 000 за 1 м ствола',
      price: 'от ¥7 000',
      img: 'phoenix.jpg',
      desc: 'Phoenix canariensis. EXW ¥7 000 / 1 м ствола (прайс «Рекомендуемые растения»).'
    },
    'olive-tree': {
      title: 'Олива-дерево',
      tag: 'Улица',
      size: 'H 2–3,5 м · штамб',
      price: 'от ¥40,3',
      img: 'olive-tree.jpg',
      desc: 'Штамбовая олива для открытого грунта. Средиземноморский акцент у въездов, террас и в жилых комплексах. Цена за 15 шт/коробка в прайсе питомника — уточняйте крупномер.'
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
      title: 'Фикус формовой',
      tag: 'Интерьер / Улица',
      size: 'H 1,8–3,2 м',
      price: '¥650–3 100',
      img: 'ficus-large.jpg',
      desc: 'Формовой фикус (бонсай-стиль). H 1,8 м — от ¥650; H 2,5 м — ¥1 200; H 3,2 м — ¥3 100. EXW из прайса Ficus.'
    },
    podocarpus: {
      title: 'Подокарпус',
      tag: 'Улица',
      size: 'формированный',
      price: 'по размеру',
      img: 'podocarpus-cloud.jpg',
      desc: 'Podocarpus macrophyllus (罗汉松). Крупный экземпляр в прайсе — ¥62 000. Цена зависит от размера и формы.'
    },
    pyracantha: {
      title: 'Пираканта',
      tag: 'Улица',
      size: 'саженец · изгородь',
      price: '¥0,65',
      img: 'pyracantha.jpg',
      desc: 'Pyracantha fortuneana. Цена EXW за саженец для живой изгороди — ¥0,65 (из прайса питомника). Крупный сформированный куст — по запросу.'
    },
    oleander: {
      title: 'Олеандр',
      tag: 'Улица',
      size: 'цветущий',
      price: '¥15',
      img: 'oleander.jpg',
      desc: 'Nerium oleander. EXW ¥15 (прайс «Рекомендуемые растения»). Жаростойкий, для солнца Баку.'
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
      size: 'H 5 м · P 2–2,5 м',
      price: '¥390',
      img: 'sophora.jpg',
      desc: 'Styphnolobium japonicum. H 5 м — ¥390 EXW (прайс деревьев). Для парков, аллей и больших дворов.'
    },
    boxwood: {
      title: 'Самшит / бирючина',
      tag: 'Улица',
      size: 'саженец · изгородь',
      price: '¥1,50–1,80',
      img: 'boxwood-hedge.jpg',
      desc: 'Buxus / Euonymus. Саженец для изгороди — ¥1,50–1,80 EXW. Формованная изгородь и бордюры — по объёму.'
    },
    livistona: {
      title: 'Ливистона / Ликуала / Рапис',
      tag: 'Интерьер',
      size: 'Ø12–18 см',
      price: '¥12,5–34',
      img: 'livistona-licuala.jpg',
      desc: 'Livistona Ø12 — ¥12,5; Licuala hainanensis Ø16 — ¥34; Rhapis gracilis Ø18 — ¥30. EXW, прайс «Рекомендуемые растения».'
    },
    washingtonia: {
      title: 'Вашингтония robusta',
      tag: 'Улица',
      size: 'крупномер',
      price: '¥2 800',
      img: 'roystonea.jpg',
      desc: 'Washingtonia robusta (大丝葵). EXW ¥2 800 — прайс «Рекомендуемые растения». Для аллей и открытых пространств.'
    },
    coconut: {
      title: 'Кокосовая (Хайнань)',
      tag: 'Улица',
      size: 'ствол 3–4 м',
      price: '¥2 200',
      img: 'coconut.jpg',
      desc: 'Кокосовая пальма с Хайнаня. Ствол 3–4 м — ¥2 200 за экземпляр.'
    },
    butia: {
      title: 'Бутия (Butia capitata)',
      tag: 'Улица',
      size: 'крупномер',
      price: '¥1 800',
      img: 'phoenix.jpg',
      desc: 'Butia capitata (布迪椰子). EXW ¥1 800 — прайс «Рекомендуемые растения». Устойчива к жаре, для открытых пространств.'
    },
    cycas: {
      title: 'Цикас (саговник)',
      tag: 'Кадка / Улица',
      size: 'по размеру',
      price: 'по запросу',
      img: 'trachy-close.jpg',
      desc: 'Cycas revoluta (苏铁). Классический архитектурный акцент. Цена зависит от диаметра ствола и возраста — уточняем под заказ.'
    },
    rhapis: {
      title: 'Рапис тонкий',
      tag: 'Интерьер',
      size: 'Ø18 см',
      price: '¥30',
      img: 'livistona-licuala.jpg',
      desc: 'Rhapis gracilis (细叶棕竹). EXW ¥30, Ø18 см — прайс «Рекомендуемые растения». Для холлов и офисов.'
    },
    licuala: {
      title: 'Ликуала хайнаньская',
      tag: 'Интерьер',
      size: 'Ø16 см',
      price: '¥34',
      img: 'livistona-licuala.jpg',
      desc: 'Licuala hainanensis (一加仑刺轴榈). EXW ¥34, Ø16 см. Веерный лист — сильный интерьерный акцент.'
    },
    filifera: {
      title: 'Вашингтония filifera',
      tag: 'Улица',
      size: 'P 1,5 м · ствол 30 см',
      price: '¥2 100',
      img: 'roystonea.jpg',
      desc: 'Washingtonia filifera (丝葵 / 老人葵). EXW ¥2 100 — прайс деревьев. Веерная пальма для аллей.'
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

    // Cards in carousel
    // Event delegation — works for all cards and accordion names
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.plant-card[data-plant]');
      if (card) {
        if (card.closest('.plants-scroll')?.classList.contains('is-dragging')) return;
        openModal(card.dataset.plant);
        return;
      }
      const link = e.target.closest('.plant-link[data-plant]');
      if (link) {
        e.preventDefault();
        e.stopPropagation();
        openModal(link.dataset.plant);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.plant-card[data-plant]');
      if (card) {
        e.preventDefault();
        openModal(card.dataset.plant);
      }
    });

    modal.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }
});
