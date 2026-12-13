// DHP English School website interactions.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      const el = entry.target, target = Number(el.dataset.count), start = performance.now(), duration = 900;
      el.dataset.done = '1';
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.45 });
    counters.forEach(el => observer.observe(el));
  }

  const form = document.querySelector('#wa-enquiry');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hello DHP English School, I have an admission enquiry.',
      `Parent/guardian name: ${data.get('name') || ''}`,
      `Class of interest: ${data.get('class') || ''}`,
      `Phone: ${data.get('phone') || 'Not provided'}`,
      `Message: ${data.get('message') || 'Please share admission details.'}`
    ].join('\\n');
    window.open(`https://wa.me/919825812231?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
});
