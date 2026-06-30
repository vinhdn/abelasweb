/* ABE Website - Main JS */
(function () {
  'use strict';

  // ── Mobile menu ──────────────────────────────────────────────
  const toggle = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.navbar__menu');

  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (menu?.classList.contains('open') && !e.target.closest('.navbar')) {
      menu.classList.remove('open');
    }
  });

  // Mobile dropdown toggle
  document.querySelectorAll('.has-dropdown > a').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const li = a.parentElement;
        li.classList.toggle('open');
      }
    });
  });

  // ── Sticky header ────────────────────────────────────────────
  const header = document.querySelector('.site-header');
  const topBtn = document.querySelector('.float-btn--top');

  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 30);
    topBtn?.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  // ── Scroll to top ────────────────────────────────────────────
  topBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Animated counters ────────────────────────────────────────
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    const duration = 1800;
    const startTime = performance.now();
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.floor(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stats-grid').forEach((el) => counterObserver.observe(el));

  // ── Fade-up on scroll ────────────────────────────────────────
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(
    '.service-card, .news-card, .project-card, .mission-card, .team-card, .cert-card, .fade-up'
  ).forEach((el) => {
    el.classList.add('fade-up');
    fadeObserver.observe(el);
  });

  // ── Contact form ─────────────────────────────────────────────
  document.querySelectorAll('.contact-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Đang gửi…';
      btn.disabled = true;
      btn.style.opacity = '.7';

      // Simulated success (replace with real endpoint)
      setTimeout(() => {
        btn.textContent = '✓ Gửi thành công!';
        btn.style.background = '#22c55e';
        btn.style.opacity = '1';
        form.reset();
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      }, 1200);
    });
  });

  // ── Active nav link ──────────────────────────────────────────
  const currentPath = window.location.pathname.replace(/\/$/, '').replace('.html', '');
  document.querySelectorAll('.navbar__menu a').forEach((a) => {
    const href = a.getAttribute('href')?.replace('.html', '');
    if (href && (currentPath === href || currentPath.endsWith(href))) {
      a.closest('li')?.classList.add('active');
    }
  });

  // ── Simple hero number formatter ─────────────────────────────
  // Make stats in hero responsive to scroll (already visible, no observer needed)
  document.querySelectorAll('.hero__stat [data-target]').forEach((el) => {
    animateCounter(el);
  });
})();
