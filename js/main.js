/**
 * Akif Omar Moharkan — Editorial Portfolio Script
 * Handles header state, mobile drawer, category filtering, lightbox navigation,
 * progressive reveals, and optional verified-profile overrides.
 */

(function () {
  'use strict';

  /**
   * Verified Profile Configuration
   * Fill in confirmed measurements or verified booking email here as they are finalised.
   * Empty strings leave the page cleanly displaying "—" or the Instagram booking fallback.
   */
  const PROFILE_OVERRIDES = {
    weight: '',
    chest: '',
    waist: '',
    hips: '',
    shoe: '',
    'hair-eyes': '',
    bookingEmail: 'akifomarmoharkan@gmail.com'
  };

  function applyProfileOverrides() {
    Object.entries(PROFILE_OVERRIDES).forEach(([field, value]) => {
      if (!value || field === 'bookingEmail') return;
      const cell = document.querySelector(`[data-field="${field}"] dd`);
      if (cell) {
        cell.textContent = value;
      }
    });

    if (PROFILE_OVERRIDES.bookingEmail) {
      const link = document.getElementById('booking-contact-link');
      const note = document.getElementById('booking-email-note');
      if (link) {
        link.href = `mailto:${PROFILE_OVERRIDES.bookingEmail}`;
        link.textContent = PROFILE_OVERRIDES.bookingEmail;
        link.removeAttribute('target');
        link.removeAttribute('rel');
      }
      if (note) {
        note.textContent = 'Direct booking & casting enquiries';
      }
    }
  }

  /* Header Scroll State & Active Section Indicator */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* Mobile Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* Scroll Reveal */
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealNodes.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealNodes.forEach((el) => revealObserver.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  }

  /* Portfolio Category Filter */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  function getVisibleTriggers() {
    return galleryItems
      .filter((item) => !item.classList.contains('is-hidden'))
      .map((item) => item.querySelector('.gallery-trigger'))
      .filter(Boolean);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', String(active));
      });

      if (galleryGrid) {
        galleryGrid.classList.toggle('is-filtered', filter !== 'all');
      }

      galleryItems.forEach((item) => {
        const categories = (item.dataset.categories || '').split(/\s+/);
        const matches = filter === 'all' || categories.includes(filter);
        item.classList.toggle('is-hidden', !matches);
        if (matches) {
          item.classList.add('is-visible');
        }
      });
    });
  });

  /* Full-Screen Editorial Lightbox */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxNote = document.getElementById('lightbox-note');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeTriggers = [];
  let activeIndex = 0;
  let lastFocusedElement = null;
  let touchStartX = 0;

  function renderLightboxSlide(index) {
    if (!activeTriggers.length) return;
    activeIndex = (index + activeTriggers.length) % activeTriggers.length;
    const trigger = activeTriggers[activeIndex];
    const sourceImg = trigger.querySelector('img');

    lightboxImg.src = trigger.dataset.src;
    lightboxImg.alt = sourceImg ? sourceImg.alt : trigger.dataset.title || '';
    lightboxTitle.textContent = trigger.dataset.title || '';
    lightboxCategory.textContent = trigger.dataset.category || '';
    lightboxNote.textContent = trigger.dataset.caption || '';

    const currentStr = String(activeIndex + 1).padStart(2, '0');
    const totalStr = String(activeTriggers.length).padStart(2, '0');
    lightboxCounter.textContent = `${currentStr} / ${totalStr}`;
  }

  function openLightbox(trigger) {
    if (!lightbox) return;
    activeTriggers = getVisibleTriggers();
    const index = Math.max(0, activeTriggers.indexOf(trigger));
    lastFocusedElement = document.activeElement;

    renderLightboxSlide(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll('.gallery-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxSlide(activeIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxSlide(activeIndex + 1));

  if (lightbox) {
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        const delta = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 48) {
          renderLightboxSlide(delta > 0 ? activeIndex - 1 : activeIndex + 1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('is-open')) {
        closeLightbox();
      } else if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        if (menuToggle) menuToggle.focus();
      }
      return;
    }

    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'ArrowLeft') renderLightboxSlide(activeIndex - 1);
    if (e.key === 'ArrowRight') renderLightboxSlide(activeIndex + 1);
  });

  /* Copy Handle & Print Trigger */
  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = value;
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  const printBtn = document.getElementById('print-comp-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  applyProfileOverrides();
})();
