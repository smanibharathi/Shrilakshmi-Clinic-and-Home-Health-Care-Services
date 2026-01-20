// Navbar Scroll Effect
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');

    // Scroll handling for Navbar and Active Links
    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY;

        // Navbar styling
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        const sections = document.querySelectorAll('section, header');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Intersection Observer for Fade Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-animate, .hero-content, .service-card');
    fadeElements.forEach(el => {
        // Ensure class is present (fallback if not in HTML)
        el.classList.add('fade-up');
        observer.observe(el);
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });

                // Close mobile menu if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (window.getComputedStyle(navbarToggler).display !== 'none' && navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    });

    // Contact Form Handler with EmailJS
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;

            // 1. Validate Fields
            const fullName = contactForm.querySelector('input[type="text"]').value.trim();
            const mobile = contactForm.querySelector('input[type="tel"]').value.trim();
            const email = contactForm.querySelector('input[type="email"]').value.trim();
            const message = contactForm.querySelector('textarea').value.trim();

            if (!fullName || !mobile || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            // Mobile validation (10 digits)
            const mobileRegex = /^[0-9]{10}$/;
            if (!mobileRegex.test(mobile)) {
                alert("Please enter a valid 10-digit mobile number.");
                return;
            }

            // 2. Prepare Email Params
            // IMPORTANT: Configure these in your EmailJS Dashboard
            const serviceID = "YOUR_SERVICE_ID";
            const templateID = "YOUR_TEMPLATE_ID";

            const templateParams = {
                to_name: "Shrilakshmi Clinic",
                from_name: fullName,
                from_email: email,
                mobile_number: mobile,
                message: message,
                reply_to: email
            };

            // UI Loading State
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
            submitBtn.disabled = true;

            // 3. Send Email
            emailjs.send(serviceID, templateID, templateParams)
                .then(function () {
                    // Success
                    submitBtn.innerHTML = '<i class="fas fa-check-circle me-2"></i>Message Sent!';
                    submitBtn.classList.remove('btn-primary');
                    submitBtn.classList.add('btn-success');

                    // Reset form
                    contactForm.reset();

                    // Reset Button after delay
                    setTimeout(() => {
                        submitBtn.innerHTML = originalBtnContent;
                        submitBtn.classList.add('btn-primary');
                        submitBtn.classList.remove('btn-success');
                        submitBtn.disabled = false;
                    }, 4000);

                }, function (error) {
                    // Error
                    console.error('FAILED...', error);
                    submitBtn.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i>Failed';
                    submitBtn.classList.remove('btn-primary');
                    submitBtn.classList.add('btn-danger');

                    alert("Failed to send message. Please check your internet connection or try again later.");

                    // Reset Button
                    setTimeout(() => {
                        submitBtn.innerHTML = originalBtnContent;
                        submitBtn.classList.add('btn-primary');
                        submitBtn.classList.remove('btn-danger');
                        submitBtn.disabled = false;
                    }, 3000);
                });
        });
    }
});
