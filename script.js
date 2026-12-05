// Responsive site navigation
const navigation = document.querySelector('#main-navigation');
if (navigation) {
  const menuData = {
    'work.html': {
      label: 'Selected work',
      description: 'Explore project stories and measurable outcomes.',
      links: [
        ['case-packaging', 'Sustainable packaging', 'R87M EBITDA · product innovation', 'box'],
        ['case-mfc', 'MFC scale-up', 'Bagasse pulp · R203M NPV', 'leaf'],
        ['case-corrugator', 'Corrugator adhesive', 'Customer trials · +141% bond strength', 'chart'],
        ['case-filler-water', 'Mill cost & water', 'R20M savings · process improvement', 'droplet'],
        ['case-pgm-inventory', 'PGM inventory', 'Digital supply chain · −45% inventory', 'layers'],
        ['case-two-tank', 'Two-tank process', 'Process engineering · +27% throughput', 'gear']
      ]
    },
    'expertise.html': {
      label: 'Expertise',
      description: 'Find the right support for your next decision.',
      links: [
        ['expertise-due-diligence', 'Technical due diligence', 'Assess technology, assets and investment risk', 'search'],
        ['expertise-commercialisation', 'R&D commercialisation', 'Move innovation toward product and market', 'lightbulb'],
        ['expertise-operations', 'Process optimisation', 'Improve operations, energy and cost', 'gear'],
        ['expertise-sustainability', 'Sustainability & ESG', 'Connect standards, portfolio and opportunity', 'leaf'],
        ['expertise-market-analysis', 'Market analysis', 'Apply finance and industry context', 'chart'],
        ['expertise-speaking', 'Board & speaking', 'Bring technical and financial perspectives together', 'people']
      ]
    }
  };
  const iconPaths = {
    box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9"/>',
    leaf: '<path d="M20 4c-9 0-14 4-14 10a6 6 0 0 0 6 6c6 0 10-5 8-16Z"/><path d="M4 21c3-5 7-8 12-11"/>',
    chart: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/>',
    droplet: '<path d="M12 3s7 8 7 12a7 7 0 1 1-14 0c0-4 7-12 7-12Z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-.1-.1-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M8.5 14.5A7 7 0 1 1 15.5 14c-.8.6-1.2 1.4-1.4 2h-4.2c-.2-.6-.6-1.1-1.4-1.5Z"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8 14-1 7 5-3 5 3-1-7"/>',
    social: '<path d="M16 8a3 3 0 1 0-3-3M8 13a3 3 0 1 0 0-6M16 19a3 3 0 1 0 0-6"/><path d="m10.5 8.5 3-2M10.5 11.5l3 2"/>'
  };
  const createIcon = name => {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = iconPaths[name] || iconPaths.layers;
    return icon;
  };
  const closeMegaMenus = except => {
    navigation.querySelectorAll('.nav-mega-item').forEach(item => {
      if (item === except) return;
      item.classList.remove('open');
      item.querySelector('.nav-mega-toggle')?.setAttribute('aria-expanded', 'false');
      item.querySelector('.nav-mega-panel')?.setAttribute('hidden', '');
    });
  };
  Object.entries(menuData).forEach(([href, data]) => {
    const link = [...navigation.querySelectorAll(':scope > a')].find(item => item.getAttribute('href') === href);
    if (!link) return;
    const item = document.createElement('div');
    item.className = 'nav-mega-item';
    if (link.getAttribute('aria-current') === 'page') item.classList.add('has-current');
    const panelId = `nav-mega-${href.replace('.html', '')}`;
    link.parentNode.insertBefore(item, link);
    item.append(link);
    link.classList.add('nav-mega-link');
    const toggle = document.createElement('button');
    toggle.className = 'nav-mega-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', `Show ${data.label} links`);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', panelId);
    toggle.innerHTML = '<span aria-hidden="true">⌄</span>';
    item.append(toggle);
    const panel = document.createElement('div');
    panel.className = 'nav-mega-panel';
    panel.id = panelId;
    panel.hidden = true;
    panel.setAttribute('aria-label', `${data.label} quick links`);
    const heading = document.createElement('div');
    heading.className = 'nav-mega-heading';
    const title = document.createElement('strong');
    title.textContent = data.label;
    const description = document.createElement('span');
    description.textContent = data.description;
    heading.append(title, description);
    const grid = document.createElement('div');
    grid.className = 'nav-mega-grid';
    data.links.forEach(([id, label, detail, iconName]) => {
      const card = document.createElement('a');
      card.className = 'nav-mega-card';
      card.href = `${href}#${id}`;
      card.append(createIcon(iconName));
      const copy = document.createElement('span');
      copy.className = 'nav-mega-copy';
      const cardTitle = document.createElement('strong');
      cardTitle.textContent = label;
      const cardDetail = document.createElement('small');
      cardDetail.textContent = detail;
      copy.append(cardTitle, cardDetail);
      card.append(copy);
      grid.append(card);
    });
    panel.append(heading, grid);
    item.append(panel);
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      closeMegaMenus(item);
      item.classList.toggle('open', !open);
      toggle.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  const moreMenu = navigation.querySelector('.nav-more');
  if (moreMenu) {
    moreMenu.classList.add('nav-more-mega');
    const moreItems = [
      ['insights.html', 'LinkedIn updates', 'Ideas and professional conversations', 'social'],
      ['awards.html', 'Awards & recognition', 'Milestones and industry recognition', 'award']
    ];
    const linksContainer = moreMenu.querySelector('.nav-more-links');
    linksContainer?.querySelectorAll('a').forEach(link => {
      const info = moreItems.find(([href]) => href === link.getAttribute('href'));
      if (!info) return;
      const card = document.createElement('span');
      card.className = 'nav-more-card';
      const existingLink = link.cloneNode(true);
      existingLink.replaceChildren(createIcon(info[3]), document.createTextNode(info[1]));
      const detail = document.createElement('small');
      detail.textContent = info[2];
      card.append(existingLink, detail);
      link.replaceWith(card);
    });
    moreMenu.querySelector('summary')?.addEventListener('click', () => closeMegaMenus());
  }

  navigation.addEventListener('click', event => {
    if (event.target.closest('.nav-mega-item')) return;
    if (event.target.closest('.nav-more')) closeMegaMenus();
  });
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target)) {
      closeMegaMenus();
      navigation.querySelector('.nav-more')?.removeAttribute('open');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    closeMegaMenus();
    navigation.querySelector('.nav-more')?.removeAttribute('open');
  });
}

const menuButton = document.querySelector('.menu-btn');
const mainNavigation = document.querySelector('#main-navigation');
if (menuButton && mainNavigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
    menuButton.textContent = expanded ? 'Menu' : 'Close';
    mainNavigation.classList.toggle('open', !expanded);
  });

  document.addEventListener('click', event => {
    if (!mainNavigation.classList.contains('open')) return;
    if (mainNavigation.contains(event.target) || menuButton.contains(event.target)) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.textContent = 'Menu';
    mainNavigation.classList.remove('open');
  });

  mainNavigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.textContent = 'Menu';
    mainNavigation.classList.remove('open');
    mainNavigation.querySelectorAll('details').forEach(item => {
      item.open = false;
    });
  }));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mainNavigation.classList.contains('open')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      menuButton.textContent = 'Menu';
      mainNavigation.classList.remove('open');
      mainNavigation.querySelectorAll('details').forEach(item => {
        item.open = false;
      });
      menuButton.focus();
    }
  });
}

// Career timeline filter
const filterButtons = [...document.querySelectorAll('.filters [data-filter]')];
const careerItems = [...document.querySelectorAll('.tl[data-track]')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(option => {
    const selected = option === button;
    option.classList.toggle('on', selected);
    option.setAttribute('aria-pressed', String(selected));
  });
  careerItems.forEach(item => {
    item.hidden = filter !== 'all' && item.dataset.track !== filter;
  });
}));

const careerTimeline = document.querySelector('.career-timeline');
if (careerTimeline) {
  const timelineItems = [...careerTimeline.querySelectorAll('.tl')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    document.body.classList.add('has-timeline-motion');
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

    timelineItems.forEach(item => revealObserver.observe(item));
  }

  const updateTimelineProgress = () => {
    if (reducedMotion.matches) return;
    const bounds = careerTimeline.getBoundingClientRect();
    const progressLine = window.innerHeight * 0.65 - bounds.top;
    const progress = Math.min(1, Math.max(0, progressLine / bounds.height));
    careerTimeline.style.setProperty('--timeline-progress', String(progress));
  };

  window.addEventListener('scroll', updateTimelineProgress, { passive: true });
  window.addEventListener('resize', updateTimelineProgress);
  filterButtons.forEach(button => button.addEventListener('click', updateTimelineProgress));
  updateTimelineProgress();
}

// Prepare a consultation email without storing form data on this static site.
const consultationForm = document.querySelector('#book-form');
if (consultationForm) {
  consultationForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(consultationForm).entries());
    const subject = `Consultation request: ${data.topic || 'Advisory'}`;
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Organisation: ${data.company || '-'}`,
      `Topic: ${data.topic}`,
      `Preferred date: ${data.date || '-'}`,
      `Preferred time (SAST): ${data.time || '-'}`,
      '',
      'Project brief:',
      data.brief || ''
    ].join('\n');
    window.location.href = `mailto:kgongwane@icloud.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// Featured homepage carousel
const featuredCarousel = document.querySelector('.featured-carousel');
if (featuredCarousel) {
  const slides = [...featuredCarousel.querySelectorAll('.carousel-slide')];
  const dots = [...featuredCarousel.querySelectorAll('[data-carousel-dot]')];
  const toggleButton = featuredCarousel.querySelector('[data-carousel-toggle]');
  const status = featuredCarousel.querySelector('[data-carousel-status]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = slides.findIndex(slide => !slide.hidden);
  let pointerStartX = null;
  let userPaused = reducedMotion.matches;
  let pointerInside = false;
  let focusInside = false;
  let rotationTimer;

  const stopRotation = () => {
    window.clearTimeout(rotationTimer);
  };
  const startRotation = () => {
    stopRotation();
    if (userPaused || pointerInside || focusInside || document.hidden || reducedMotion.matches) return;
    rotationTimer = window.setTimeout(() => {
      showSlide(activeIndex + 1, false);
      startRotation();
    }, 6500);
  };

  const showSlide = (index, announce = true) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.hidden = !active;
      slide.setAttribute('aria-label', `${slideIndex + 1} of ${slides.length}`);
      dots[slideIndex].setAttribute('aria-current', String(active));
    });
    if (status && announce) status.textContent = `Slide ${activeIndex + 1} of ${slides.length}`;
    startRotation();
  };

  const syncToggle = () => {
    if (!toggleButton) return;
    toggleButton.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
    toggleButton.textContent = userPaused ? 'Play' : 'Pause';
  };

  syncToggle();
  featuredCarousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => showSlide(activeIndex - 1));
  featuredCarousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => showSlide(activeIndex + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
  toggleButton?.addEventListener('click', () => {
    userPaused = !userPaused;
    syncToggle();
    startRotation();
  });

  featuredCarousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  featuredCarousel.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') pointerStartX = event.clientX;
  });
  featuredCarousel.addEventListener('pointerenter', () => {
    pointerInside = true;
    stopRotation();
  });
  featuredCarousel.addEventListener('pointerleave', () => {
    pointerInside = false;
    startRotation();
  });
  featuredCarousel.addEventListener('focusin', () => {
    focusInside = true;
    stopRotation();
  });
  featuredCarousel.addEventListener('focusout', event => {
    if (!featuredCarousel.contains(event.relatedTarget)) {
      focusInside = false;
      startRotation();
    }
  });
  featuredCarousel.addEventListener('pointerup', event => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) >= 50) showSlide(activeIndex + (distance < 0 ? 1 : -1));
  });
  featuredCarousel.addEventListener('pointercancel', () => {
    pointerStartX = null;
  });
  document.addEventListener('visibilitychange', startRotation);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      userPaused = true;
      syncToggle();
    }
    startRotation();
  });
  startRotation();
}
