/* ============================================================
   DENTINO — Testimonials Slider
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const dots = document.querySelectorAll('.dot');

    if (!track || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    const slides = track.querySelectorAll('.testimonial-card');
    const totalSlides = slides.length;
    let autoplayInterval = null;
    const AUTOPLAY_DELAY = 5000; // 5 seconds

    /* ------------------------------------------------------------
       Go to slide
       ------------------------------------------------------------ */
    function goToSlide(index) {
        // Wrap around
        if (index < 0) {
            index = totalSlides - 1;
        } else if (index >= totalSlides) {
            index = 0;
        }

        currentIndex = index;

        // Move track
        const slideWidth = 100;
        track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    /* ------------------------------------------------------------
       Next / Previous
       ------------------------------------------------------------ */
    function nextSlide() {
        goToSlide(currentIndex + 1);
        resetAutoplay();
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
        resetAutoplay();
    }

    /* ------------------------------------------------------------
       Autoplay
       ------------------------------------------------------------ */
    function startAutoplay() {
        stopAutoplay();
        autoplayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
    }

    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }

    function resetAutoplay() {
        startAutoplay();
    }

    /* ------------------------------------------------------------
       Event Listeners
       ------------------------------------------------------------ */
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Dot clicks
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoplay();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // Pause autoplay on hover
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoplay);
        slider.addEventListener('mouseleave', startAutoplay);

        // Touch support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoplay();
        }, { passive: true });

        slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }

            startAutoplay();
        }, { passive: true });
    }

    /* ------------------------------------------------------------
       Initialize
       ------------------------------------------------------------ */
    goToSlide(0);
    startAutoplay();

});
