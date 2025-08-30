document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownToggles = document.querySelectorAll('.dropdown > a');
    
    // Toggle mobile menu
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    });
    
    // Dropdown menu for mobile
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const dropdown = this.nextElementSibling;
                dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            }
        });
    });
    
    // Sticky Navbar on Scroll
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class based on scroll position
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });
    
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get the submit button and disable it to prevent multiple submissions
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = 'Sending...';
            
            try {
                // Send form data to Formspree
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                if (response.ok) {
                    // Show success message immediately
                    const successMessage = document.createElement('div');
                    successMessage.className = 'success-message active';
                    successMessage.innerHTML = `
                        <div class="success-content">
                            <i class="fas fa-check-circle"></i>
                            <h3>Thank You! 🎉</h3>
                            <p>Your message has been sent successfully. We'll get back to you soon!</p>
                            <button class="btn btn-primary" id="closeSuccess">Close</button>
                        </div>
                    `;
                    
                    // Add to DOM
                    document.body.appendChild(successMessage);
                    document.body.classList.add('modal-open');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Force reflow to enable CSS transitions
                    void successMessage.offsetWidth;
                    
                    // Add active class after a small delay to trigger animation
                    setTimeout(() => {
                        successMessage.classList.add('show');
                    }, 10);
                    
                    // Close button handler
                    const closeSuccess = () => {
                        successMessage.classList.remove('show');
                        setTimeout(() => {
                            document.body.removeChild(successMessage);
                            document.body.classList.remove('modal-open');
                        }, 300); // Match this with CSS transition time
                    };
                    
                    // Close button
                    const closeButton = successMessage.querySelector('#closeSuccess');
                    if (closeButton) {
                        closeButton.addEventListener('click', closeSuccess);
                    }
                    
                    // Close on click outside
                    successMessage.addEventListener('click', (e) => {
                        if (e.target === successMessage) {
                            closeSuccess();
                        }
                    });
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('There was an error submitting the form. Please try again later.');
            } finally {
                // Re-enable the submit button
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }
        });
    }
    
    // Service Filtering (if needed)
    const serviceLinks = document.querySelectorAll('[data-service]');
    if (serviceLinks.length > 0) {
        serviceLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const service = this.getAttribute('data-service');
                
                // Remove active class from all service cards
                document.querySelectorAll('.service-card').forEach(card => {
                    card.classList.remove('active');
                });
                
                // Add active class to selected service card
                const targetCard = document.querySelector(`.service-card[data-service="${service}"]`);
                if (targetCard) {
                    targetCard.classList.add('active');
                    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        });
    }
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .feature, .reason, .info-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial check for elements in viewport
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Add animation styles to elements
    const animateElements = document.querySelectorAll('.service-card, .feature, .reason, .info-item');
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Preloader
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="loader">
            <div class="loader-inner">
                <div class="loader-line-wrap">
                    <div class="loader-line"></div>
                </div>
                <div class="loader-line-wrap">
                    <div class="loader-line"></div>
                </div>
                <div class="loader-line-wrap">
                    <div class="loader-line"></div>
                </div>
                <div class="loader-line-wrap">
                    <div class="loader-line"></div>
                </div>
                <div class="loader-line-wrap">
                    <div class="loader-line"></div>
                </div>
            </div>
            <p>Loading...</p>
        </div>
    `;
    
    document.body.prepend(preloader);
    
    // Hide preloader when page is fully loaded
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.style.overflow = 'auto';
            
            // Remove preloader from DOM after animation
            setTimeout(function() {
                document.body.removeChild(preloader);
            }, 500);
        }, 1000);
    });
    
    // Add preloader styles
    const preloaderStyles = document.createElement('style');
    preloaderStyles.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .loader {
            text-align: center;
        }
        
        .loader p {
            margin-top: 20px;
            font-size: 1.2rem;
            color: var(--primary-color);
            font-weight: 500;
        }
        
        .loader-inner {
            display: inline-block;
            position: relative;
            width: 80px;
            height: 80px;
        }
        
        .loader-line-wrap {
            animation: spin 2000ms cubic-bezier(0.175, 0.665, 0.32, 0.9) infinite;
            box-sizing: border-box;
            height: 50px;
            left: 0;
            overflow: hidden;
            position: absolute;
            top: 0;
            transform-origin: 50% 100%;
            width: 50px;
        }
        
        .loader-line {
            border: 4px solid transparent;
            border-radius: 100%;
            box-sizing: border-box;
            height: 100%;
            left: 0;
            margin: 0 auto;
            position: absolute;
            right: 0;
            top: 0;
            width: 100%;
        }
        
        .loader-line-wrap:nth-child(1) {
            animation-delay: -50ms;
        }
        
        .loader-line-wrap:nth-child(2) {
            animation-delay: -100ms;
        }
        
        .loader-line-wrap:nth-child(3) {
            animation-delay: -150ms;
        }
        
        .loader-line-wrap:nth-child(4) {
            animation-delay: -200ms;
        }
        
        .loader-line-wrap:nth-child(5) {
            animation-delay: -250ms;
        }
        
        .loader-line-wrap:nth-child(1) .loader-line {
            border-color: var(--primary-color);
            height: 90px;
            width: 90px;
            top: 7px;
        }
        
        .loader-line-wrap:nth-child(2) .loader-line {
            border-color: var(--primary-light);
            height: 76px;
            width: 76px;
            top: 14px;
        }
        
        .loader-line-wrap:nth-child(3) .loader-line {
            border-color: var(--primary-color);
            height: 62px;
            width: 62px;
            top: 21px;
        }
        
        .loader-line-wrap:nth-child(4) .loader-line {
            border-color: var(--primary-light);
            height: 48px;
            width: 48px;
            top: 28px;
        }
        
        .loader-line-wrap:nth-child(5) .loader-line {
            border-color: var(--primary-color);
            height: 34px;
            width: 34px;
            top: 35px;
        }
        
        @keyframes spin {
            0%, 15% {
                transform: rotate(0);
            }
            100% {
                transform: rotate(360deg);
            }
        }
        
        /* Success Message Styles */
        .success-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, visibility 0.3s ease;
        }
        
        .success-message.active {
            opacity: 1;
            visibility: visible;
        }
        
        .success-content {
            background-color: var(--white);
            padding: 40px;
            border-radius: 8px;
            text-align: center;
            max-width: 500px;
            width: 90%;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        }
        
        .success-message.active .success-content {
            transform: translateY(0);
        }
        
        .success-content i {
            font-size: 4rem;
            color: var(--success);
            margin-bottom: 20px;
        }
        
        .success-content h3 {
            font-size: 2rem;
            margin-bottom: 15px;
            color: var(--success);
        }
        
        .success-content p {
            margin-bottom: 25px;
            font-size: 1.1rem;
        }
        
        /* Modal Open State */
        body.modal-open {
            overflow: hidden;
        }
    `;
    
    document.head.appendChild(preloaderStyles);
});
