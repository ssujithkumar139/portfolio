/* ===========================================================
   KUNDELLA SUJITH KUMAR — PORTFOLIO SCRIPT
   Vanilla JS — no frameworks/dependencies
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------
     1. PAGE LOADER
     Hides the loading overlay once the page has fully loaded.
     ----------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loader-hidden');
    }, 500);
  });

  /* -----------------------------------------------------------
     2. AUTO-UPDATING FOOTER YEAR
     ----------------------------------------------------------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -----------------------------------------------------------
     3. TYPING EFFECT (Hero role line)
     Cycles through role titles with a type/delete animation.
     ----------------------------------------------------------- */
  const typedTextEl = document.getElementById('typedText');
  const roles = ['"Frontend Developer"', '"Python Developer"', '"Problem Solver"'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typedTextEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedTextEl.textContent = currentRole.substring(0, charIndex);

    let typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 1600; // pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 350; // pause before next word
    }

    setTimeout(typeLoop, typingSpeed);
  }
  typeLoop();

  /* -----------------------------------------------------------
     4. MOBILE HAMBURGER MENU
     ----------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* -----------------------------------------------------------
     5. NAVBAR — sticky shadow + active link highlighting
     Uses IntersectionObserver to detect which section is
     currently in view and highlights the matching nav tab.
     ----------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 10
      ? '0 8px 30px -16px rgba(0,0,0,0.6)'
      : 'none';
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');

        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
        mobileLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => navObserver.observe(section));

  /* -----------------------------------------------------------
     6. SCROLL REVEAL ANIMATIONS
     Adds a 'visible' class to elements with the .reveal class
     as they enter the viewport, triggering the CSS transition.
     ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // slight stagger for elements revealed together
        setTimeout(() => el.classList.add('visible'), i * 60);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* -----------------------------------------------------------
     7. SKILL PROGRESS BARS
     Animates each bar's width from 0 to its data-pct value
     once it scrolls into view.
     ----------------------------------------------------------- */
  const progressBars = document.querySelectorAll('.progress-fill');

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const pct = bar.dataset.pct || 0;
        requestAnimationFrame(() => {
          bar.style.width = pct + '%';
        });
        progressObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  progressBars.forEach(bar => progressObserver.observe(bar));

  /* -----------------------------------------------------------
     8. BACK TO TOP BUTTON
     ----------------------------------------------------------- */
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('show', window.scrollY > 480);
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------------------------------------
     9. AMBIENT CURSOR GLOW (desktop atmosphere, decorative)
     ----------------------------------------------------------- */
  const ambientGlow = document.getElementById('ambientGlow');
  const heroSection = document.getElementById('home');

  if (ambientGlow && heroSection && window.matchMedia('(min-width: 768px)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      ambientGlow.style.left = e.clientX + 'px';
      ambientGlow.style.top = e.clientY + 'px';
    });
  }

  /* -----------------------------------------------------------
     10. SMOOTH SCROLL WITH NAVBAR OFFSET
     CSS scroll-padding-top already accounts for the sticky
     navbar; this just ensures all in-page anchors use it and
     closes the mobile menu after navigating.
     ----------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeMobileMenu();
        }
      }
    });
  });

});
