/* ============================================================
   LUMINEX SOLAR — main.js
   Scroll animations · Navbar shrink · FAQ smooth · Smooth anchor
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll class ──
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // ── Intersection Observer: reveal [data-animate] elements ──
  const animEls = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animEls.forEach(el => observer.observe(el));

  // ── Smooth anchor scroll for internal links ──
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 10;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── WhatsApp FAB: hide when footer is visible ──
  const fab  = document.querySelector('.wa-fab');
  const foot = document.querySelector('.footer');
  if (fab && foot) {
    const footObs = new IntersectionObserver(entries => {
      fab.style.opacity = entries[0].isIntersecting ? '0' : '1';
      fab.style.pointerEvents = entries[0].isIntersecting ? 'none' : 'auto';
    }, { threshold: 0.1 });
    footObs.observe(foot);
  }

});
