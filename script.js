/* ============================================
   DENTAL CLINIC TEMPLATE — INTERACTIONS v2
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initStickyNav();
  initMobileNav();
  initBeforeAfterSliders();
  initGalleryFilters();
  initScrollAnimations();
  initCounterAnimations();
  initFaqAccordion();
  initBookingForm();
  initSmoothScroll();
  initActiveNavLinks();
  initMobileFloatingCta();
});

/* --- Sticky Navigation (hide on scroll down, show on scroll up) --- */
function initStickyNav() {
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        navbar.classList.toggle('scrolled', currentScrollY > 50);
        if (currentScrollY > 300) {
          if (currentScrollY > lastScrollY) {
            navbar.classList.add('nav-hidden');
          } else {
            navbar.classList.remove('nav-hidden');
          }
        } else {
          navbar.classList.remove('nav-hidden');
        }
        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* --- Mobile Hamburger --- */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function openMenu() {
    navLinks.classList.add('active');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('active');
    isOpen ? closeMenu() : openMenu();
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      closeMenu();
      hamburger.focus();
    }
  });
}

/* --- Before / After Sliders --- */
function initBeforeAfterSliders() {
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const handle = slider.querySelector('.ba-handle');
    const afterImg = slider.querySelector('.ba-after');
    let isDragging = false;

    function updateSlider(x) {
      const rect = slider.getBoundingClientRect();
      let pos = ((x - rect.left) / rect.width) * 100;
      pos = Math.max(5, Math.min(95, pos));
      handle.style.left = pos + '%';
      afterImg.style.clipPath = `inset(0 ${pos}% 0 0)`;
      handle.setAttribute('aria-valuenow', Math.round(pos));
    }

    // Mouse events
    handle.addEventListener('mousedown', (e) => { isDragging = true; e.preventDefault(); });
    slider.addEventListener('mousedown', (e) => { isDragging = true; updateSlider(e.clientX); });
    window.addEventListener('mousemove', (e) => { if (isDragging) updateSlider(e.clientX); });
    window.addEventListener('mouseup', () => { isDragging = false; });

    // Touch events (passive where possible)
    handle.addEventListener('touchstart', (e) => { isDragging = true; e.preventDefault(); }, { passive: false });
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      updateSlider(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (isDragging) updateSlider(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; }, { passive: true });

    // Keyboard support (arrow keys)
    handle.addEventListener('keydown', (e) => {
      const current = parseFloat(handle.style.left) || 50;
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updateSlider(slider.getBoundingClientRect().left + ((current - step) / 100) * slider.offsetWidth);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updateSlider(slider.getBoundingClientRect().left + ((current + step) / 100) * slider.offsetWidth);
      }
    });
  });
}

/* --- Gallery Filter Tabs --- */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;

      galleryItems.forEach((item, i) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        if (matches) {
          item.style.display = '';
          item.style.opacity = '0';
          item.style.transform = 'translateY(16px)';
          // Stagger reveal
          setTimeout(() => {
            item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, i * 60);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(8px)';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

/* --- Scroll Fade-In Animations --- */
function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.fade-up'));
        const idx = siblings.indexOf(entry.target);
        const delay = idx * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

/* --- Animated Counters --- */
function initCounterAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = prefersReduced ? 0 : 1800;

      if (duration === 0) {
        el.textContent = target + suffix;
        return;
      }

      const start = performance.now();
      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* --- FAQ Accordion --- */
function initFaqAccordion() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answerId = btn.getAttribute('aria-controls');
      const answer = document.getElementById(answerId);
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all
      document.querySelectorAll('.faq-question').forEach(other => {
        const otherId = other.getAttribute('aria-controls');
        const otherAnswer = document.getElementById(otherId);
        other.setAttribute('aria-expanded', 'false');
        other.closest('.faq-item').classList.remove('open');
        if (otherAnswer) otherAnswer.hidden = true;
      });

      // Toggle clicked
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        btn.closest('.faq-item').classList.add('open');
        answer.hidden = false;
      }
    });
  });

  // Keyboard: open/close with Enter/Space handled natively since these are buttons
}

/* --- Booking Form --- */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const submitBtn = document.getElementById('formSubmit');
  const successPanel = document.getElementById('formSuccess');
  if (!form) return;

  // Real-time validation on blur
  form.querySelectorAll('input[required], select[required]').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });

  // Phone auto-format for Indian numbers
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      let val = phoneInput.value.replace(/\D/g, '');
      if (val.startsWith('91')) val = val.slice(2);
      if (val.length > 10) val = val.slice(0, 10);
      if (val.length >= 6) {
        phoneInput.value = '+91 ' + val.slice(0, 5) + ' ' + val.slice(5);
      } else if (val.length > 0) {
        phoneInput.value = '+91 ' + val;
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all required fields
    let isValid = true;
    form.querySelectorAll('input[required]').forEach(field => {
      if (!validateField(field)) isValid = false;
    });
    if (!isValid) {
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').hidden = true;
    submitBtn.querySelector('.btn-loading').hidden = false;

    // Simulate API call (replace with real fetch in production)
    await new Promise(r => setTimeout(r, 1800));

    // Success state
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Booking confirmed! We\'ll be in touch within 24 hours.');
  });
}

function validateField(field) {
  const errorEl = document.getElementById(field.id + 'Error') ||
                  field.closest('.form-group')?.querySelector('.form-error');
  let message = '';

  if (field.type === 'checkbox') {
    if (!field.checked) message = 'Please accept to proceed.';
  } else if (!field.value.trim()) {
    message = 'This field is required.';
  } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
    message = 'Please enter a valid email address.';
  } else if (field.type === 'tel') {
    const digits = field.value.replace(/\D/g, '');
    if (digits.length < 10) message = 'Please enter a valid phone number.';
  }

  if (message) {
    field.classList.add('error');
    field.classList.remove('valid');
    if (errorEl) errorEl.textContent = message;
    return false;
  } else {
    field.classList.remove('error');
    field.classList.add('valid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }
}

/* --- Smooth Scroll with Navbar Offset --- */
function initSmoothScroll() {
  const navbarHeight = () => document.getElementById('navbar')?.offsetHeight || 72;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight() - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* --- Active Nav Link Highlighting --- */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          const matches = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('nav-active', matches);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-72px 0px -40% 0px' });

  sections.forEach(section => observer.observe(section));
}

/* --- Mobile Floating CTA --- */
function initMobileFloatingCta() {
  const cta = document.getElementById('mobileCta');
  if (!cta) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const show = window.scrollY > 300;
        cta.classList.toggle('visible', show);
        cta.setAttribute('aria-hidden', show ? 'false' : 'true');
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* --- Toast Notification --- */
function showToast(message, duration = 4000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}
