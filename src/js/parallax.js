/**
 * parallax.js
 * Smooth multi-layer parallax scroll effect for every section, card, and decorative element.
 * Uses requestAnimationFrame + getBoundingClientRect for buttery 60fps performance.
 */

/** ─────────────────────────────────────────────
 *  CONFIG — each selector maps to a parallax speed
 *  speed > 0  → element moves UP slower than scroll (classic depth)
 *  speed < 0  → element moves DOWN (counter-scroll for hero BG etc.)
 * ─────────────────────────────────────────────*/
const PARALLAX_LAYERS = [
  // Hero background glow — slow drift
  { selector: '.hero-bg-glow',            speed: -0.25, axis: 'Y' },
  // Laptop mockup — subtle float
  { selector: '.laptop-mockup-wrapper',   speed:  0.12, axis: 'Y' },
  // Hero stat cards — staggered depth
  { selector: '.hero-stat-card',          speed:  0.08, axis: 'Y', stagger: true },
  // Hero headline & desc
  { selector: '.hero-headline',           speed:  0.06, axis: 'Y' },
  { selector: '.hero-desc',               speed:  0.05, axis: 'Y' },
  { selector: '.hero-tagline',            speed:  0.04, axis: 'Y' },

  // Section visual cards (about, background)
  { selector: '.decorated-graphic-card',  speed:  0.10, axis: 'Y' },
  { selector: '.company-badge-box',       speed:  0.10, axis: 'Y' },
  { selector: '.solution-highlight-card', speed:  0.10, axis: 'Y' },

  // Problem cards — subtle stagger
  { selector: '.card-feature',            speed:  0.09, axis: 'Y', stagger: true },

  // Workflow steps
  { selector: '.timeline-step',           speed:  0.07, axis: 'Y', stagger: true },

  // Feature detail cards
  { selector: '.feature-detail-card',     speed:  0.08, axis: 'Y', stagger: true },

  // Tech cards
  { selector: '.tech-card',               speed:  0.09, axis: 'Y', stagger: true },

  // Impact cards
  { selector: '.impact-card',             speed:  0.10, axis: 'Y', stagger: true },

  // Section headings — very gentle
  { selector: '.section-title',           speed:  0.04, axis: 'Y' },
  { selector: '.section-subtitle',        speed:  0.03, axis: 'Y' },
  { selector: '.accent-line',             speed:  0.05, axis: 'Y' },

  // CTA inner content
  { selector: '.cta-inner-content',       speed:  0.08, axis: 'Y' },

  // Footer brand block
  { selector: '.footer-meta-brand',       speed:  0.05, axis: 'Y' },
];

/** ─────────────────────────────────────────────
 *  Internal state — pre-computed per element
 * ─────────────────────────────────────────────*/
let items = []; // { el, speed, baseY, currentY, targetY }
let ticking = false;
let scrollY = 0;
let viewportH = window.innerHeight;

/**
 * Build the list of elements to animate, respecting stagger offsets.
 */
function buildItems() {
  items = [];

  PARALLAX_LAYERS.forEach(({ selector, speed, stagger }) => {
    const els = document.querySelectorAll(selector);
    els.forEach((el, idx) => {
      // Staggered elements get a slightly varied speed so siblings feel independent
      const effectiveSpeed = stagger ? speed * (1 + idx * 0.15) : speed;

      items.push({
        el,
        speed: effectiveSpeed,
        currentY: 0,
        targetY: 0,
      });

      // Prepare transform origin and will-change for GPU acceleration
      el.style.willChange = 'transform';
    });
  });
}

/**
 * Calculate each element's target parallax offset based on its distance
 * from the viewport center.
 */
function computeTargets() {
  const cy = scrollY + viewportH / 2; // viewport center in page coords

  items.forEach(item => {
    const rect = item.el.getBoundingClientRect();
    const elCenter = scrollY + rect.top + rect.height / 2;
    const distance = cy - elCenter; // positive when el is below center
    item.targetY = distance * item.speed;
  });
}

/**
 * Lerp (linear interpolate) currentY toward targetY and apply transforms.
 * 0.1 easing = smooth, laggy feel (classic parallax).
 */
function applyTransforms() {
  const ease = 0.1;
  let stillMoving = false;

  items.forEach(item => {
    item.currentY += (item.targetY - item.currentY) * ease;

    // Only update DOM when delta is meaningful (>0.05px)
    if (Math.abs(item.targetY - item.currentY) > 0.05) {
      stillMoving = true;
    }

    item.el.style.transform = `translateY(${item.currentY.toFixed(3)}px)`;
  });

  return stillMoving;
}

/**
 * RAF loop — runs continuously for buttery smoothness.
 */
function rafLoop() {
  computeTargets();
  applyTransforms();
  requestAnimationFrame(rafLoop);
}

/**
 * Throttled scroll handler — just captures scrollY.
 */
function onScroll() {
  scrollY = window.scrollY;
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => { ticking = false; });
  }
}

/**
 * Re-build items on resize so cached positions stay accurate.
 */
function onResize() {
  viewportH = window.innerHeight;
  buildItems();
}

/**
 * Public initializer — call once after DOM is ready.
 */
export function initParallax() {
  // Respect user's motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  buildItems();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  // Seed initial scroll position
  scrollY = window.scrollY;

  // Kick off the RAF loop
  requestAnimationFrame(rafLoop);
}
