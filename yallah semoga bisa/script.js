/* ==========================================================================
   CV. RAJO Organik - Logika Interaktif JS (script.js)
   Tema: Eco-friendly, Profesional, Modern & Sirkular
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 1. Sticky Header scroll effect
    const header = document.getElementById('site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Disable scroll when mobile menu is active
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 3. Active Nav Link on Scroll (Intersection Observer)
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the sweet spot of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealItems = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // trigger slightly before entering view
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, revealOptions);

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });

    // 5. Mock Contact Form Submission with Dynamic Loading & Success Feedbacks
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const btnSubmit = document.getElementById('btn-submit');

    if (contactForm && formFeedback && btnSubmit) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Set Loading state
            btnSubmit.disabled = true;
            const originalBtnContent = btnSubmit.innerHTML;
            btnSubmit.innerHTML = 'Mengirim Pesan... <i data-lucide="loader-2" class="spin-icon"></i>';
            if (typeof lucide !== 'undefined') lucide.createIcons();

            // Simulate server network latency (1.5 seconds)
            setTimeout(() => {
                // Get name entered
                const nameInput = document.getElementById('name');
                const senderName = nameInput ? nameInput.value : 'Anda';

                // Display success feedback
                formFeedback.innerHTML = `
                    <div class="feedback-success-inner">
                        <strong>Pesan Terkirim!</strong><br>
                        Terima kasih, Kak ${senderName}. Pesan Anda telah diterima oleh tim CV. RAJO Organik. Kami akan segera menghubungi Anda kembali via email dalam waktu 24 jam.
                    </div>
                `;
                formFeedback.className = 'form-feedback success';
                formFeedback.style.display = 'block';

                // Reset button state and fields
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = originalBtnContent;
                if (typeof lucide !== 'undefined') lucide.createIcons();
                contactForm.reset();

                // Auto-scroll slightly to feedback message if on mobile
                formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Hide feedback message after 7 seconds
                setTimeout(() => {
                    formFeedback.style.animation = 'fadeOut 0.5s forwards';
                    setTimeout(() => {
                        formFeedback.style.display = 'none';
                        formFeedback.style.animation = '';
                    }, 500);
                }, 7000);

            }, 1500);
        });
    }

    // 6. Smooth Scroll for CTA buttons
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    smoothLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
