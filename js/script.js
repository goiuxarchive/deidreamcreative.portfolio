/* ==========================================================================
   Deidream Creative — script.js
   Handles: mobile nav toggle, scroll-based active nav link, sticky header
   shadow on scroll, and contact form validation + mailto handoff.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const siteHeader = document.querySelector('.site-header');

  function closeNav() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function toggleNav() {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', toggleNav);

    // Close the mobile menu whenever a nav link is tapped
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    // Close if the visitor taps/clicks outside the open menu
    document.addEventListener('click', (e) => {
      const isOpen = navLinks.classList.contains('open');
      const clickedInsideNav = navLinks.contains(e.target) || navToggle.contains(e.target);
      if (isOpen && !clickedInsideNav) closeNav();
    });

    // Close on Escape for keyboard users
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) closeNav();
    });

    // If the viewport is resized back to desktop width, reset the menu state
    // so it doesn't stay "open" and get stuck once .nav-links stops being
    // absolutely positioned.
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeNav();
    });
  }

  /* ---------- 2. STICKY HEADER SHADOW ON SCROLL ---------- */
  // Adds a `.scrolled` class once the page scrolls past the hero a little,
  // so the translucent header can pick up a slightly stronger shadow/backdrop
  // instead of always looking identical to its resting state.
  if (siteHeader) {
    const onScroll = () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 3. ACTIVE NAV LINK ON SCROLL ---------- */
  // Highlights the nav link matching whichever section is currently in view.
  // Smooth scrolling itself is handled in CSS (scroll-behavior: smooth) —
  // this just keeps the nav in sync with where the visitor actually is.
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navAnchors.length) {
    const setActiveLink = (id) => {
      navAnchors.forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      // Pick the entry closest to the top of the viewport among those
      // currently intersecting, so only one link is active at a time.
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible.length) {
        setActiveLink(visible[0].target.id);
      }
    }, {
      rootMargin: '-40% 0px -50% 0px', // treat the middle band of the viewport as "current"
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }

});

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

reveals.forEach(item=>observer.observe(item));