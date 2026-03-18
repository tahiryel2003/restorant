/* ================================================
   ZEYTUN RESTAURANT — Shared JavaScript
   ================================================ */

(function () {
  'use strict';

  /* ---- Navbar scroll effect ---- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.querySelector('.nav-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('open');
      navMobile.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMobile.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Active nav link highlight ---- */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href') || '';
    const clean = href.split('#')[0];
    if (clean === page || (page === '' && clean === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---- Hero loaded state (enables scale animation) ---- */
  const hero = document.querySelector('.hero');
  if (hero) {
    requestAnimationFrame(() => hero.classList.add('loaded'));
  }

  /* ---- Scroll Reveal — legacy .reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -56px 0px' }
    );
    revealEls.forEach(el => observer.observe(el));
  }

  /* ---- Scroll Reveal — .zr-reveal (all pages) ---- */
  const zrRevealEls = document.querySelectorAll('.zr-reveal');
  if (zrRevealEls.length && 'IntersectionObserver' in window) {
    const zrObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('zr-revealed');
          zrObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -50px 0px' });
    zrRevealEls.forEach(el => zrObs.observe(el));
  }

  /* ---- 3D Tilt — [data-tilt] cards ---- */
  const tiltCards = document.querySelectorAll('[data-tilt]');
  if (tiltCards.length && window.matchMedia('(hover: hover)').matches) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const r   = card.getBoundingClientRect();
        const x   = (e.clientX - r.left) / r.width  - 0.5;
        const y   = (e.clientY - r.top)  / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-10px) scale(1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---- Menu Category Filter ---- */
  const filterBtns     = document.querySelectorAll('.menu-filter-btn');
  const menuCategories = document.querySelectorAll('.menu-category');
  if (filterBtns.length && menuCategories.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.category;
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        menuCategories.forEach(cat => {
          cat.classList.toggle('active', cat.dataset.category === target);
        });
      });
    });
  }

  /* ---- Gallery Filter ---- */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter .menu-filter-btn');
  const galleryItems      = document.querySelectorAll('.gallery-item');
  if (galleryFilterBtns.length && galleryItems.length) {
    galleryFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.filter;
        galleryFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        galleryItems.forEach(item => {
          const show = target === 'all' || item.dataset.category === target;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- Lightbox ---- */
  const lightbox = document.querySelector('.lightbox');
  if (lightbox && galleryItems.length) {
    const lightboxImg  = lightbox.querySelector('.lightbox-img');
    const lightboxCap  = lightbox.querySelector('.lightbox-caption');
    const btnClose     = lightbox.querySelector('.lightbox-close');
    const btnPrev      = lightbox.querySelector('.lightbox-prev');
    const btnNext      = lightbox.querySelector('.lightbox-next');

    const images = [];
    let current  = 0;

    galleryItems.forEach((item, i) => {
      const img = item.querySelector('img');
      if (img) images.push({ src: img.src, alt: img.alt });
      item.addEventListener('click', () => { current = i; openLightbox(i); });
    });

    function openLightbox(i) {
      if (!images[i]) return;
      lightboxImg.src       = images[i].src;
      lightboxImg.alt       = images[i].alt;
      if (lightboxCap) lightboxCap.textContent = images[i].alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    function navigate(dir) {
      current = (current + dir + images.length) % images.length;
      openLightbox(current);
    }

    btnClose?.addEventListener('click', closeLightbox);
    btnPrev?.addEventListener('click',  () => navigate(-1));
    btnNext?.addEventListener('click',  () => navigate(1));
    lightbox.addEventListener('click',  e => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')     closeLightbox();
      if (e.key === 'ArrowLeft')  navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });
  }

  /* ---- Reservation / Contact Form ---- */
  const resForm = document.querySelector('#reservation-form');
  if (resForm) {
    resForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn      = resForm.querySelector('.form-submit');
      const success  = document.querySelector('.form-success');
      const origText = btn.textContent;

      btn.textContent = 'Gönderiliyor...';
      btn.disabled    = true;

      // Simulate async submission (replace with real fetch in production)
      setTimeout(() => {
        if (success) {
          resForm.style.display = 'none';
          success.classList.add('visible');
        } else {
          btn.textContent      = '✓ Rezervasyonunuz Alındı!';
          btn.style.background = '#2a6e36';
          setTimeout(() => {
            btn.textContent      = origText;
            btn.disabled         = false;
            btn.style.background = '';
            resForm.reset();
          }, 3500);
        }
      }, 1300);
    });
  }

  /* ---- Smooth-scroll anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href');
      const el  = id !== '#' && document.querySelector(id);
      if (el) {
        e.preventDefault();
        const offset = (parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-h')) || 82) + 16;
        const top  = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Number counter animation ---- */
  function animateCounter(el) {
    const target   = parseFloat(el.dataset.target || el.textContent);
    const suffix   = el.dataset.suffix || el.textContent.replace(/[\d.]/g, '');
    const duration = 1600;
    const start    = performance.now();

    const tick = now => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = target * ease;
      el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const counterEls = document.querySelectorAll('.stat-number[data-target]');
  if (counterEls.length) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          counterObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counterEls.forEach(el => counterObserver.observe(el));
  }

  /* ---- Custom cursor (desktop only) ---- */
  const cursor = document.getElementById('zrCursor');
  const ring   = document.getElementById('zrCursorRing');
  if (window.matchMedia('(pointer: fine)').matches && cursor && ring) {
    let mx = -100, my = -100, rx = -100, ry = -100;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx}px, ${my}px)`;
    });

    (function animRing() {
      rx += (mx - rx) * 0.10;
      ry += (my - ry) * 0.10;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(animRing);
    })();

    document.querySelectorAll('a, button, [data-tilt], .gallery-item, .menu-filter-btn').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('zr-cursor--hover');
        ring.classList.add('zr-cursor-ring--hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('zr-cursor--hover');
        ring.classList.remove('zr-cursor-ring--hover');
      });
    });
  }

})();
