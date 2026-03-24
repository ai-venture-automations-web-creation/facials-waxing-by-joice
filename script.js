/* ============================================================
   Facials & Waxing by Joice — script.js
   Vanilla JS: Mobile menu, sticky header, scroll animations,
   Intersection Observer, smooth scroll, back to top
   ============================================================ */

(function () {
  'use strict';

  /* -------- DOM References -------- */
  const header      = document.getElementById('site-header');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const backToTop   = document.getElementById('backToTop');
  const yearEl      = document.getElementById('year');

  /* -------- Year -------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ============================================================
     STICKY HEADER — add .scrolled class after scrolling
     ============================================================ */
  function handleHeaderScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // Run on load in case page is already scrolled

  /* ============================================================
     MOBILE MENU TOGGLE
     ============================================================ */
  function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (mobileMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Close menu when a nav link is clicked
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (
      mobileMenu &&
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  /* ============================================================
     BACK TO TOP BUTTON
     ============================================================ */
  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    window.addEventListener('scroll', handleBackToTop, { passive: true });
    handleBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     SMOOTH SCROLL — for anchor links (supplements CSS for older browsers)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ============================================================
     INTERSECTION OBSERVER — Fade-in animations
     ============================================================ */
  const animateEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right');

  if ('IntersectionObserver' in window && animateEls.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements immediately if IntersectionObserver not supported
    animateEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ============================================================
     SERVICE CARD HOVER RIPPLE EFFECT
     ============================================================ */
  document.querySelectorAll('.service-card').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.willChange = 'transform, box-shadow';
    });

    card.addEventListener('mouseleave', function () {
      this.style.willChange = 'auto';
    });
  });

  /* ============================================================
     GALLERY IMAGE LAZY LOAD — Add loaded class for transition
     ============================================================ */
  document.querySelectorAll('.gallery-item img').forEach(function (img) {
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.5s ease';
      img.addEventListener('load', function () {
        this.style.opacity = '1';
      });
      img.addEventListener('error', function () {
        // Graceful degradation: show a placeholder background
        this.parentElement.style.background = 'linear-gradient(135deg, #FDF0EB, #EFE4DC)';
        this.style.display = 'none';
      });
    }
  });

  /* ============================================================
     ACTIVE NAV LINK HIGHLIGHT — based on scroll position
     ============================================================ */
  const sections    = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.nav-desktop a[href^="#"]');

  function setActiveNav() {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 80;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  if (navLinks.length > 0) {
    window.addEventListener('scroll', setActiveNav, { passive: true });
    setActiveNav();
  }

  /* ============================================================
     COUNTER ANIMATION — Stats numbers (optional enhancement)
     ============================================================ */
  function animateValue(el, start, end, duration) {
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * (end - start) + start);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = end;
      }
    }

    requestAnimationFrame(step);
  }

  /* Trigger counter on stat items entering viewport */
  var statEls = document.querySelectorAll('.stat-text strong');
  if (statEls.length > 0 && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el   = entry.target;
          var text = el.textContent;

          // Animate "120" in the reviews stat
          if (text.includes('120')) {
            animateValue(el, 0, 120, 1200);
            el.textContent = '120 Verified Reviews'; // restore after
            setTimeout(function () {
              el.textContent = '120 Verified Reviews';
            }, 1250);
          }

          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statEls.forEach(function (el) {
      if (el.textContent.includes('120')) {
        counterObserver.observe(el);
      }
    });
  }

  /* ============================================================
     TESTIMONIAL CARDS — staggered entrance
     ============================================================ */
  var testimonialCards = document.querySelectorAll('.testimonial-card');
  if (testimonialCards.length > 0 && 'IntersectionObserver' in window) {
    var testObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          testObserver.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    testimonialCards.forEach(function (card) {
      testObserver.observe(card);
    });
  }

  /* ============================================================
     HEADER HERO SCROLL PARALLAX (subtle)
     ============================================================ */
  var heroImg = document.querySelector('.hero-img');
  var lastScrollY = 0;
  var ticking    = false;

  function updateParallax() {
    if (heroImg) {
      var scrolled = window.scrollY;
      var rate     = scrolled * 0.3;
      heroImg.style.transform = 'translateY(' + rate + 'px)';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    lastScrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  /* ============================================================
     INIT LOG
     ============================================================ */
  console.log(
    '%cFacials & Waxing by Joice%c\n573 Bloomfield Ave, Montclair NJ\n+1 (862) 235-8303',
    'color: #CFA18D; font-size: 1.1em; font-weight: bold; font-style: italic;',
    'color: #7A5C50; font-size: 0.85em;'
  );

})();
