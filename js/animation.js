/* ============================================================
   DENTINO — Scroll Reveal & Animations
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------------------------------
       SCROLL PROGRESS BAR
       ------------------------------------------------------------ */
    const progressBar = document.getElementById('scrollProgressBar');

    if (progressBar) {
        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = scrollPercent + '%';
        };

        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress, { passive: true });
        // Set initial value
        updateProgress();
    }

    /* ------------------------------------------------------------
       SCROLL REVEAL — IntersectionObserver
       Watches .fade-in-up, .fade-in-left, .fade-in-right,
       .fade-in-scale, .slide-up and adds .visible when in view
       ------------------------------------------------------------ */
    const revealSelectors = [
        '.fade-in-up',
        '.fade-in-left',
        '.fade-in-right',
        '.fade-in-scale',
        '.slide-up'
    ];

    const revealElements = document.querySelectorAll(revealSelectors.join(','));

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: show all elements immediately
        revealElements.forEach(el => el.classList.add('visible'));
    }

    /* ------------------------------------------------------------
       STAGGERED CHILD REVEAL
       For grids where each child should animate with a delay
       relative to its index — uses inline transition-delay
       already set in the HTML markup.
       ------------------------------------------------------------ */
    // The stagger delays are handled via inline `style="transition-delay: Xs"`
    // on each card in the HTML. This approach is explicit, overrides
    // any CSS nth-child rules, and works reliably across browsers.

    /* ------------------------------------------------------------
       PARALLAX — Hero visual moves subtly on scroll
       ------------------------------------------------------------ */
    const hero = document.querySelector('.hero');
    if (hero) {
        let heroVisual = hero.querySelector('.hero-visual');
        let ticking = false;

        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (scrollPos < window.innerHeight && heroVisual) {
                        const translateY = scrollPos * 0.04;
                        heroVisual.style.transform = `translateY(${translateY}px)`;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    /* ------------------------------------------------------------
       SMOOTH REVEAL — Section headers animate when
       their parent section enters the viewport
       ------------------------------------------------------------ */
    // Already handled by the main IntersectionObserver above —
    // section headers have the .fade-in-up class applied directly.

    /* ------------------------------------------------------------
       COUNTER TRIGGER — Ensures stat counters animate
       when the about-stats container becomes visible.
       The actual counting logic lives in script.js.
       ------------------------------------------------------------ */
    // The counters in script.js use their own IntersectionObserver
    // on the #about section to trigger counting. This is a
    // supplemental check to re-observe if needed.
    const statsContainer = document.querySelector('.about-stats');
    if (statsContainer && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Dispatch a custom event that script.js can listen for
                    document.dispatchEvent(new CustomEvent('statsVisible'));
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsContainer);
    }

    /* ------------------------------------------------------------
       SECTION ENTRANCE — Add a subtle entrance class to
       each section as it comes into view (for potential
       background effects).
       ------------------------------------------------------------ */
    const sections = document.querySelectorAll('.section');
    if (sections.length > 0 && 'IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                    sectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        sections.forEach(section => sectionObserver.observe(section));
    }

    /* ------------------------------------------------------------
       REDUCED MOTION CHECK — Disable animations for users
       who prefer reduced motion
       ------------------------------------------------------------ */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Immediately show all reveal elements
        revealElements.forEach(el => el.classList.add('visible'));
        // Disable the progress bar
        if (progressBar) {
            progressBar.style.display = 'none';
        }
    }

});
