/* =========================================
   BrightDesk — Landing Page Interactions
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initBackToTop();
  initContactForm();
  initVideoFrame();
  initFooterYear();
});

/* Sticky navbar shadow on scroll */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 8) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Mobile menu toggle */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

/* Reveal-on-scroll animation using IntersectionObserver */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* Back-to-top button */
function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  const onScroll = () => {
    if (window.scrollY > 400) btn.classList.add('show');
    else btn.classList.remove('show');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Contact form (client-side only — replace with real backend later) */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      status.classList.add('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.classList.add('error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    setTimeout(() => {
      status.textContent = `Thanks, ${name}! Your message was received. We'll reply soon.`;
      status.classList.add('success');
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    }, 800);
  });
}

/* Animated CSS "video" — play / pause toggle */
function initVideoFrame() {
  const frame = document.getElementById('videoFrame');
  const overlay = document.getElementById('playOverlay');
  const playPauseBtn = document.getElementById('playPauseBtn');
  if (!frame || !overlay || !playPauseBtn) return;

  const start = () => {
    frame.classList.add('playing');
    frame.classList.remove('paused');
    playPauseBtn.setAttribute('aria-label', 'Pause');
  };

  const togglePause = () => {
    if (!frame.classList.contains('playing')) {
      start();
      return;
    }
    const paused = frame.classList.toggle('paused');
    playPauseBtn.setAttribute('aria-label', paused ? 'Play' : 'Pause');
  };

  overlay.addEventListener('click', start);
  playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePause();
  });

  frame.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      togglePause();
    }
  });
}

/* Auto-update copyright year */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
