/* ════════════════════════════════════════════════════════════
   TERRACEIQ — SHARED NAVBAR COMPONENT (navbar.js)
   Auto-injects a consistent navbar into EVERY page.
   Usage: <script src="navbar.js"></script>
   ════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Detect which page we're on ──
  const path = window.location.pathname.toLowerCase();
  const page = (() => {
    if (path.includes('terrce_analysis')) return 'analyzer';
    if (path.includes('weather')) return 'weather';
    if (path.includes('plant-care-calendar')) return 'calendar';
    if (path.includes('terracemarket')) return 'ecommerce';
    if (path.includes('login')) return 'login';
    if (path.includes('register')) return 'register';
    return 'home';
  })();

  // Pages where navbar should be transparent initially (has a hero section)
  const transparentPages = ['home'];
  const isTransparent = transparentPages.includes(page);

  // Is this the home page or a feature/inner page?
  const isHome = (page === 'home');

  // ── Build Links Based on Page Type ──
  let linksHTML = '';

  if (isHome) {
    // HOME PAGE: Home, Features (dropdown), About, Contact
    linksHTML = `
      <li>
        <a href="index.html" class="tiq-nav-link active">Home</a>
      </li>
      <li class="tiq-dropdown">
        <a href="#features" class="tiq-nav-link">
          Features
          <svg class="tiq-dd-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="6,9 12,15 18,9"></polyline>
          </svg>
        </a>
        <div class="tiq-dd-menu">
          <a href="terrce_analysis.html" class="tiq-dd-item">
            <span class="tiq-dd-label">Terrace Analysis<span class="tiq-dd-sub">AI sunlight analysis &amp; crop plans</span></span>
          </a>
          <a href="weather.html" class="tiq-dd-item">
            <span class="tiq-dd-label">Weather<span class="tiq-dd-sub">Smart irrigation guidance</span></span>
          </a>
          <a href="terracemarket.html" class="tiq-dd-item">
            <span class="tiq-dd-label">Terrace Market<span class="tiq-dd-sub">Seeds, tools &amp; fresh veggies</span></span>
          </a>
          <a href="plant-care-calendar.html" class="tiq-dd-item">
            <span class="tiq-dd-label">Plant Care Calendar<span class="tiq-dd-sub">Day-by-day care planner</span></span>
          </a>
        </div>
      </li>
      <li><a href="#about" class="tiq-nav-link">About</a></li>
      <li><a href="#contact" class="tiq-nav-link">Contact</a></li>
    `;
  } else {
    // FEATURE / INNER PAGES: Home, Terrace Analysis, Weather, Plant Care Calendar, Terrace Market
    linksHTML = `
      <li>
        <a href="index.html" class="tiq-nav-link ${page === 'home' ? 'active' : ''}">Home</a>
      </li>
      <li>
        <a href="terrce_analysis.html" class="tiq-nav-link ${page === 'analyzer' ? 'active' : ''}">Terrace Analysis</a>
      </li>
      <li>
        <a href="weather.html" class="tiq-nav-link ${page === 'weather' ? 'active' : ''}">Weather</a>
      </li>
      <li>
        <a href="plant-care-calendar.html" class="tiq-nav-link ${page === 'calendar' ? 'active' : ''}">Plant Care Calendar</a>
      </li>
      <li>
        <a href="terracemarket.html" class="tiq-nav-link ${page === 'ecommerce' ? 'active' : ''}">Terrace Market</a>
      </li>
    `;
  }

  // ── Build the full navbar HTML ──
  const navHTML = `
  <div class="tiq-mob-overlay" id="tiqMobOverlay"></div>
  <nav class="tiq-navbar ${isTransparent ? 'tiq-navbar--transparent' : 'tiq-navbar--solid'}" id="tiqNavbar">
    <div class="tiq-nav-inner">

      <!-- Logo -->
      <a href="index.html" class="tiq-nav-logo" id="tiqLogo">
        <div class="tiq-nav-logo-icon"><img src="logo.png" alt="TerraceIQ"></div>
        <span class="tiq-nav-logo-text"><span class="tiq-nav-logo-hi">Terrace</span>IQ</span>
      </a>

      <!-- Navigation Links -->
      <ul class="tiq-nav-links" id="tiqNavLinks">
        ${linksHTML}
      </ul>

      <!-- CTA Buttons -->
      <div class="tiq-nav-actions">
        <a href="login.html" class="tiq-btn-login">Log In</a>
        <a href="register.html" class="tiq-btn-start">Get Started</a>
      </div>

      <!-- Mobile Hamburger -->
      <button class="tiq-mob-toggle" id="tiqMobToggle" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

    </div>
  </nav>`;

  // ── Inject navbar at the top of <body> ──
  document.body.insertAdjacentHTML('afterbegin', navHTML);

  // ── Scroll behavior (transparent → solid on homepage) ──
  if (isTransparent) {
    const navbar = document.getElementById('tiqNavbar');
    const onScroll = () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile menu toggle ──
  const mobToggle = document.getElementById('tiqMobToggle');
  const navLinks = document.getElementById('tiqNavLinks');
  const mobOverlay = document.getElementById('tiqMobOverlay');

  function toggleMobileMenu() {
    navLinks.classList.toggle('open');
    mobOverlay.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  if (mobToggle) {
    mobToggle.addEventListener('click', toggleMobileMenu);
  }

  if (mobOverlay) {
    mobOverlay.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu on link click
  navLinks.querySelectorAll('.tiq-nav-link, .tiq-dd-item').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // ── Smooth scrolling for anchor links on same page ──
  document.querySelectorAll('.tiq-nav-link[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
