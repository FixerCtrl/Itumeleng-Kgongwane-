// Responsive site navigation
const navigation = document.querySelector('#main-navigation');
if (navigation) {
  const menuData = {
    'work.html': {
      label: 'Selected work',
      description: 'Explore project stories and measurable outcomes.',
      links: [
        ['work.html', 'All selected work', 'Browse all project stories', 'layers'],
        ['work.html#case-packaging', 'Sustainable packaging', 'R87M EBITDA · product innovation', 'box'],
        ['work.html#case-mfc', 'MFC scale-up', 'Bagasse pulp · R203M NPV', 'leaf'],
        ['work.html#case-corrugator', 'Corrugator adhesive', 'Customer trials · +141% bond strength', 'chart'],
        ['work.html#case-filler-water', 'Mill cost & water', 'R20M savings · process improvement', 'droplet'],
        ['work.html#case-pgm-inventory', 'PGM inventory', 'Digital supply chain · −45% inventory', 'layers'],
        ['work.html#case-two-tank', 'Two-tank process', 'Process engineering · +27% throughput', 'gear']
      ]
    },
    'expertise.html': {
      label: 'Expertise',
      description: 'Find the right support for your next decision.',
      links: [
        ['expertise.html', 'All expertise', 'Browse all advisory capabilities', 'layers'],
        ['expertise.html#expertise-due-diligence', 'Technical due diligence', 'Assess technology, assets and investment risk', 'search'],
        ['expertise.html#expertise-commercialisation', 'R&D commercialisation', 'Move innovation toward product and market', 'lightbulb'],
        ['expertise.html#expertise-operations', 'Process optimisation', 'Improve operations, energy and cost', 'gear'],
        ['expertise.html#expertise-sustainability', 'Sustainability & ESG', 'Connect standards, portfolio and opportunity', 'leaf'],
        ['expertise.html#expertise-market-analysis', 'Market analysis', 'Apply finance and industry context', 'chart'],
        ['expertise.html#expertise-speaking', 'Board & speaking', 'Bring technical and financial perspectives together', 'people']
      ]
    },
    more: {
      label: 'More',
      description: 'Keep exploring insights and recognition.',
      links: [
        ['insights.html', 'LinkedIn updates', 'Ideas and professional conversations', 'social'],
        ['awards.html', 'Awards & recognition', 'Milestones and industry recognition', 'award'],
        ['connect.html', 'Networking card', 'Share profile, contact details and QR code', 'people'],
        ['privacy.html', 'Privacy & cookies', 'How this site handles browser data and external services', 'layers']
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
  const panel = document.createElement('section');
  panel.className = 'nav-mega-panel';
  panel.id = 'nav-mega-panel';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'nav-mega-title');
  const heading = document.createElement('div');
  heading.className = 'nav-mega-heading';
  const headingCopy = document.createElement('div');
  headingCopy.className = 'nav-mega-heading-copy';
  const title = document.createElement('strong');
  title.id = 'nav-mega-title';
  const description = document.createElement('span');
  headingCopy.append(title, description);
  const closeButton = document.createElement('button');
  closeButton.className = 'nav-mega-close';
  closeButton.type = 'button';
  closeButton.textContent = 'Close';
  heading.append(headingCopy, closeButton);
  const grid = document.createElement('div');
  grid.className = 'nav-mega-grid';
  panel.append(heading, grid);
  navigation.append(panel);

  const triggers = [];
  let activeTrigger = null;
  const closePanel = restoreFocus => {
    panel.hidden = true;
    panel.classList.remove('open');
    triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
    const previousTrigger = activeTrigger;
    activeTrigger = null;
    if (restoreFocus) previousTrigger?.focus();
  };
  const openPanel = (trigger, data) => {
    if (activeTrigger === trigger) {
      closePanel(false);
      return;
    }
    activeTrigger = trigger;
    triggers.forEach(item => item.setAttribute('aria-expanded', String(item === trigger)));
    title.textContent = data.label;
    description.textContent = data.description;
    grid.replaceChildren();
    data.links.forEach(([href, label, detail, iconName]) => {
      const card = document.createElement('a');
      card.className = 'nav-mega-card';
      card.href = href;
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
    trigger.after(panel);
    panel.hidden = false;
    panel.classList.remove('open');
    requestAnimationFrame(() => panel.classList.add('open'));
  };
  const addTrigger = (source, data, current = false) => {
    if (!source) return;
    const trigger = document.createElement('button');
    trigger.className = 'nav-mega-trigger';
    trigger.type = 'button';
    trigger.textContent = data.label;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', panel.id);
    if (current) trigger.setAttribute('aria-current', 'page');
    if (source.classList.contains('active')) trigger.classList.add('active');
    source.replaceWith(trigger);
    trigger.addEventListener('click', () => openPanel(trigger, data));
    triggers.push(trigger);
  };

  Object.entries(menuData).forEach(([key, data]) => {
    if (key === 'more') {
      const moreMenu = navigation.querySelector('.nav-more');
      const isCurrent = Boolean(moreMenu?.classList.contains('has-current') ||
        moreMenu?.querySelector('[aria-current="page"]'));
      addTrigger(moreMenu, data, isCurrent);
      return;
    }
    const link = [...navigation.querySelectorAll(':scope > a')]
      .find(item => item.getAttribute('href') === key);
    addTrigger(link, data, link?.getAttribute('aria-current') === 'page');
  });

  closeButton.addEventListener('click', () => closePanel(true));
  document.addEventListener('click', event => {
    if (panel.contains(event.target) || event.target.closest('.nav-mega-trigger')) return;
    closePanel(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (panel.hidden) return;
    closePanel(true);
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
    if (mainNavigation.contains(event.target) || menuButton.contains(event.target) ||
      event.target.closest('.nav-mega-panel')) return;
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
