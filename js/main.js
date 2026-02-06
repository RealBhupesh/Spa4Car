/* =============================================
   SPA 4 CARS — Refined Interactions
   Clean, elegant, minimal
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Menu ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  // --- Scroll Reveal ---
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  // --- Before/After Sliders ---
  document.querySelectorAll('[data-ba-slider]').forEach(slider => {
    const handle = slider.querySelector('.ba-slider__handle');
    const before = slider.querySelector('.ba-slider__before');
    let dragging = false;

    const update = (x) => {
      const rect = slider.getBoundingClientRect();
      let pos = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
      handle.style.left = pos + '%';
      before.style.width = pos + '%';
    };

    before.style.width = '50%';

    slider.addEventListener('mousedown', e => { dragging = true; update(e.clientX); e.preventDefault(); });
    document.addEventListener('mousemove', e => { if (dragging) update(e.clientX); });
    document.addEventListener('mouseup', () => dragging = false);
    slider.addEventListener('touchstart', e => { dragging = true; update(e.touches[0].clientX); }, { passive: true });
    document.addEventListener('touchmove', e => { if (dragging) update(e.touches[0].clientX); }, { passive: true });
    document.addEventListener('touchend', () => dragging = false);
  });

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // --- Service Filter Tabs ---
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('[data-service-category]').forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.serviceCategory === cat) ? '' : 'none';
      });
    });
  });

  // --- Booking Step Flow ---
  const panels = document.querySelectorAll('.booking-step-panel');
  if (panels.length) {
    let step = 0;
    const show = (i) => {
      panels.forEach((p, idx) => p.style.display = idx === i ? 'block' : 'none');
      document.querySelectorAll('.booking-step').forEach((s, idx) => {
        s.classList.toggle('active', idx === i);
        s.classList.toggle('completed', idx < i);
      });
      step = i;
    };
    document.querySelectorAll('[data-booking-next]').forEach(b => b.addEventListener('click', () => { if (step < panels.length - 1) { show(step + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); } }));
    document.querySelectorAll('[data-booking-back]').forEach(b => b.addEventListener('click', () => { if (step > 0) { show(step - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); } }));
    show(0);
  }

  // --- Smooth Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // --- Console ---
  console.log('%c◆ SPA 4 CARS %c— Luxury Detailing', 'color:#C5A47E;font-size:14px;font-weight:400;font-family:serif;', 'color:#9A9A96;font-size:11px;');
});
