/* ============================================================
   DENTINO — Main JavaScript
   ============================================================
   Features:
   - Mobile menu toggle
   - Sticky navbar
   - Active navigation highlight
   - Smooth scrolling
   - FAQ accordion
   - Animated counters
   - Back-to-top button
   - Form validation
   - Button ripple effect
   - Lazy loading images
   ============================================================ */

'use strict';

const API_BASE = window.location.origin + '/api';

/* ------------------------------------------------------------
   DOM Ready
   ------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================
       1. MOBILE MENU TOGGLE
       ======================================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link:not(.has-dropdown)');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
        // Close any open dropdowns
        document.querySelectorAll('.nav-item.active').forEach(item => {
            item.classList.remove('active');
        });
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    // Close menu on link click (only direct page links, not dropdown toggles)
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });

    /* ========================================================
       2. STICKY NAVBAR
       ======================================================== */
    const header = document.getElementById('header');

    function handleNavScroll() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    /* ========================================================
       3. DROPDOWN TOGGLE (mobile)
       ======================================================== */
    const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown > .nav-link');

    dropdownItems.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.closest('.nav-item');
                parent.classList.toggle('active');
            }
        });
    });

    /* ========================================================
       4. SMOOTH SCROLLING (for any anchor links)
       ======================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ========================================================
       5. FAQ ACCORDION
       ======================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all FAQs
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                if (otherAnswer) {
                    otherAnswer.style.maxHeight = '0';
                }
                const otherQuestion = otherItem.querySelector('.faq-question');
                if (otherQuestion) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                }
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Initialize first FAQ as open
    const firstFaq = document.querySelector('.faq-item.active');
    if (firstFaq) {
        const firstAnswer = firstFaq.querySelector('.faq-answer');
        if (firstAnswer) {
            firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
        }
    }

    /* ========================================================
       6. ANIMATED COUNTERS
       ======================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        statNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            if (isNaN(target)) return;

            const duration = 2000; // ms
            const step = Math.max(1, Math.floor(target / 60));
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    counter.classList.add('counted');
                    countersAnimated = true;
                    return;
                }
                counter.textContent = current;
                requestAnimationFrame(updateCounter);
            };

            updateCounter();
        });
    }

    // Trigger counters when about section is visible
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(aboutSection);
    }

    // Also listen for custom statsVisible event from animation.js
    document.addEventListener('statsVisible', () => {
        if (!countersAnimated) {
            animateCounters();
        }
    });

    /* ========================================================
       7. BACK TO TOP BUTTON
       ======================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ========================================================
       8. FORM VALIDATION
       ======================================================== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const nameInput = document.getElementById('formName');
        const emailInput = document.getElementById('formEmail');
        const phoneInput = document.getElementById('formPhone');
        const messageInput = document.getElementById('formMessage');

        // Real-time validation on blur
        const validateField = (input) => {
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup.querySelector('.error-message');
            let isValid = true;
            let errorMsg = '';

            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                errorMsg = 'This field is required';
            } else if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    isValid = false;
                    errorMsg = 'Please enter a valid email address';
                }
            } else if (input.type === 'tel' && input.value.trim()) {
                const phoneRegex = /^[\d\s\-\(\)\+\.]{7,20}$/;
                if (!phoneRegex.test(input.value.trim())) {
                    isValid = false;
                    errorMsg = 'Please enter a valid phone number';
                }
            }

            formGroup.classList.remove('error', 'success');
            if (errorSpan) errorSpan.textContent = '';

            if (!isValid) {
                formGroup.classList.add('error');
                if (errorSpan) errorSpan.textContent = errorMsg;
            } else if (input.value.trim()) {
                formGroup.classList.add('success');
            }

            return isValid;
        };

        // Add blur listeners
        [nameInput, emailInput, phoneInput, messageInput].forEach(input => {
            if (input) {
                input.addEventListener('blur', () => validateField(input));
                input.addEventListener('input', () => {
                    const formGroup = input.closest('.form-group');
                    if (formGroup.classList.contains('error')) {
                        validateField(input);
                    }
                });
            }
        });

        // Form submit
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = [nameInput, emailInput, phoneInput, messageInput];
            let allValid = true;

            inputs.forEach(input => {
                if (input && !validateField(input)) {
                    allValid = false;
                }
            });

            if (allValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;

                fetch(API_BASE + '/contacts', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        phone: phoneInput.value.trim(),
                        message: messageInput.value.trim(),
                    }),
                })
                .then(res => res.json())
                .then(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        contactForm.reset();
                        inputs.forEach(input => {
                            if (input) input.closest('.form-group').classList.remove('success');
                        });
                    }, 3000);
                })
                .catch(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    alert('Failed to send message. Please try again.');
                });
            } else {
                // Focus first error field
                const firstError = contactForm.querySelector('.form-group.error input, .form-group.error textarea');
                if (firstError) firstError.focus();
            }
        });
    }

    /* ========================================================
       9. NEWSLETTER FORM
       ======================================================== */
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const button = newsletterForm.querySelector('button');

            if (input.value.trim()) {
                const originalHtml = button.innerHTML;
                button.innerHTML = '<i class="fas fa-check"></i>';
                button.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';

                setTimeout(() => {
                    button.innerHTML = originalHtml;
                    button.style.background = '';
                    input.value = '';
                }, 2000);
            }
        });
    }

    /* ========================================================
       10. APPOINTMENT MODAL
       ======================================================== */
    const modal = document.getElementById('appointmentModal');
    const modalClose = document.getElementById('modalClose');
    const modalTriggers = document.querySelectorAll('[data-modal="appointment"]');
    const appointmentForm = document.getElementById('appointmentForm');

    function openModal() {
        if (!modal) return;
        modal.classList.add('active');
        document.body.classList.add('modal-open');
        // Trap focus
        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    }

    // Open modal on any trigger button
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    // Close on X button
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close on overlay click (click outside modal container)
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Appointment Form Validation
    if (appointmentForm) {
        const apptName = document.getElementById('apptName');
        const apptEmail = document.getElementById('apptEmail');
        const apptPhone = document.getElementById('apptPhone');
        const apptService = document.getElementById('apptService');
        const apptDate = document.getElementById('apptDate');

        // Set min date to today
        if (apptDate) {
            const today = new Date().toISOString().split('T')[0];
            apptDate.setAttribute('min', today);
        }

        function validateApptField(input) {
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup.querySelector('.error-message');
            let isValid = true;
            let errorMsg = '';

            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                errorMsg = 'This field is required';
            } else if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    isValid = false;
                    errorMsg = 'Please enter a valid email address';
                }
            } else if (input.type === 'tel' && input.value.trim()) {
                const phoneRegex = /^[\d\s\-\(\)\+\.]{7,20}$/;
                if (!phoneRegex.test(input.value.trim())) {
                    isValid = false;
                    errorMsg = 'Please enter a valid phone number';
                }
            }

            formGroup.classList.remove('error', 'success');
            if (errorSpan) errorSpan.textContent = '';

            if (!isValid) {
                formGroup.classList.add('error');
                if (errorSpan) errorSpan.textContent = errorMsg;
            } else if (input.value.trim()) {
                formGroup.classList.add('success');
            }

            return isValid;
        }

        // Real-time validation
        [apptName, apptEmail, apptPhone, apptService, apptDate].forEach(input => {
            if (input) {
                input.addEventListener('blur', () => validateApptField(input));
                input.addEventListener('input', () => {
                    const formGroup = input.closest('.form-group');
                    if (formGroup.classList.contains('error')) {
                        validateApptField(input);
                    }
                });
            }
        });

        // Submit
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const requiredInputs = [apptName, apptEmail, apptPhone, apptService, apptDate];
            let allValid = true;

            requiredInputs.forEach(input => {
                if (input && !validateApptField(input)) {
                    allValid = false;
                }
            });

            if (allValid) {
                const submitBtn = appointmentForm.querySelector('.modal-submit');
                const originalHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
                submitBtn.disabled = true;

                fetch(API_BASE + '/appointments', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        patient: apptName.value.trim(),
                        email: apptEmail.value.trim(),
                        phone: apptPhone.value.trim(),
                        service: apptService.value,
                        date: apptDate.value,
                        time: document.getElementById('apptTime')?.value || '',
                    }),
                })
                .then(res => res.json())
                .then(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Appointment Booked!';
                    submitBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
                    setTimeout(() => {
                        closeModal();
                        setTimeout(() => {
                            submitBtn.innerHTML = originalHtml;
                            submitBtn.style.background = '';
                            submitBtn.disabled = false;
                            appointmentForm.reset();
                            appointmentForm.querySelectorAll('.form-group').forEach(g => {
                                g.classList.remove('success');
                            });
                        }, 300);
                    }, 2000);
                })
                .catch(() => {
                    submitBtn.innerHTML = originalHtml;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    alert('Booking failed. Please try again.');
                });
            } else {
                const firstError = appointmentForm.querySelector('.form-group.error input, .form-group.error select');
                if (firstError) firstError.focus();
            }
        });
    }

    /* ========================================================
       12. BUTTON RIPPLE EFFECT
       ======================================================== */
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            // Create ripple container if not exists
            let container = this.querySelector('.ripple-container');
            if (!container) {
                container = document.createElement('span');
                container.className = 'ripple-container';
                this.appendChild(container);
            }

            container.appendChild(ripple);

            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    /* ========================================================
       13. LAZY LOADING IMAGES
       ======================================================== */
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading — already set in HTML
    } else {
        // Fallback: use IntersectionObserver for older browsers
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');

        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.src; // Trigger load
                        imageObserver.unobserve(img);
                    }
                });
            }, { rootMargin: '200px' });

            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }

});
