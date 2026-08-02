// ============================================================
// Acma Auto Care — site interactions
// ============================================================

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu after tapping a link (mobile)
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Animated stat counters — run once when scrolled into view
const stats = document.querySelectorAll('.stat__num');

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-count'), 10) || 0;
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.round(progress * target);
    el.textContent = value;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if ('IntersectionObserver' in window && stats.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach((stat) => observer.observe(stat));
} else {
  // Fallback: just show final numbers
  stats.forEach((stat) => {
    stat.textContent = stat.getAttribute('data-count');
  });
}

// Gauge needle: rotate to a plausible "aligned" reading on load
const gaugeLabel = document.querySelector('.gauge-label');
if (gaugeLabel) {
  setTimeout(() => {
    gaugeLabel.textContent = '0.0°';
  }, 1800);
}