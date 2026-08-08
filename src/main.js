import './style.css';
import { initGallery } from './js/gallery.js';
import { initParallax } from './js/parallax.js';

// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
  setupNavbarToggle();
  setupSmoothScroll();
  setupScrollSpy();
  setupAnimationsOnScroll();
  initGallery();
  initParallax();
});

/**
 * Navbar Hamburger Menu Handler for Mobile
 */
function setupNavbarToggle() {
  const toggleBtn = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking items
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleBtn.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
}

/**
 * Anchor Smooth Scroll
 */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        // Offset for sticky nav
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = targetElement.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Scroll Spy - Toggle Active Nav Link based on visible sections
 */
function setupScrollSpy() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const scrollOffset = 180;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    let currentActiveSectionId = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - scrollOffset;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
        currentActiveSectionId = sectionId;
      }
    });

    if (currentActiveSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentActiveSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

/**
 * Elegant Lazy-Fade In and Slide Up Animations on elements using Intersection Observer
 */
function setupAnimationsOnScroll() {
  // Elements we want to animate
  const animateTargets = document.querySelectorAll(
    '.hero-content, .hero-stats-grid, .laptop-mockup-wrapper, ' +
    '.section-layout, .card-feature, .timeline-step, ' +
    '.feature-detail-card, .gallery-wrapper, .tech-card, .impact-card'
  );

  if ('IntersectionObserver' in window && animateTargets.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
          // Once animated, no need to track again
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateTargets.forEach(el => {
      el.classList.add('animate-init');
      observer.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    animateTargets.forEach(el => el.classList.add('animate-visible'));
  }
}