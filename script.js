// ===============================================
// ALTERNATIVE PORTFOLIO - JAVASCRIPT
// ===============================================

// ===============================================
// Theme Management
// ===============================================

class ThemeManager {
    constructor() {
        this.themeBtn = document.getElementById('themeBtn');
        this.themeIcon = this.themeBtn.querySelector('.theme-icon');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.updateIcon();
        this.themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        this.updateIcon();
    }

    updateIcon() {
        this.themeIcon.className = this.currentTheme === 'dark'
            ? 'fas fa-sun theme-icon'
            : 'fas fa-moon theme-icon';
    }
}

// ===============================================
// Navigation Management
// ===============================================

class NavigationManager {
    constructor() {
        this.sideNav = document.getElementById('sideNav');
        this.navItems = document.querySelectorAll('.nav-item');
        this.mobileToggle = document.getElementById('mobileNavToggle');
        this.sections = document.querySelectorAll('.section');
        this.init();
    }

    init() {
        // Smooth scroll
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => this.handleNavClick(e));
        });

        // Active section on scroll
        window.addEventListener('scroll', () => this.updateActiveSection());

        // Mobile menu toggle
        this.mobileToggle.addEventListener('click', () => this.toggleMobileNav());

        // Close mobile nav on item click
        this.navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    this.sideNav.classList.remove('active');
                }
            });
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!this.sideNav.contains(e.target) && !this.mobileToggle.contains(e.target)) {
                    this.sideNav.classList.remove('active');
                }
            }
        });
    }

    handleNavClick(e) {
        const targetId = e.currentTarget.getAttribute('href');

        // Check if it's a link to another page (contains .html)
        if (targetId.includes('.html')) {
            // Allow normal navigation to other pages
            return;
        }

        // Only prevent default for same-page anchor links (starting with #)
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = window.innerWidth > 768 ? targetSection.offsetTop : targetSection.offsetTop - 60;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    }

    updateActiveSection() {
        let current = '';

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop - 300) {
                current = section.getAttribute('id');
            }
        });

        this.navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-section') === current) {
                item.classList.add('active');
            }
        });
    }

    toggleMobileNav() {
        this.sideNav.classList.toggle('active');
    }
}

// ===============================================
// Scroll Progress Bar
// ===============================================

class ScrollProgressBar {
    constructor() {
        this.progressBar = document.getElementById('scrollProgress');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.updateProgress());
        this.updateProgress();
    }

    updateProgress() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) || 0;
        this.progressBar.style.transform = `scaleX(${scrolled})`;
    }
}

// ===============================================
// Dynamic Role Text
// ===============================================

class DynamicText {
    constructor(elementId, texts, typingSpeed = 100, deleteSpeed = 50, pauseTime = 2000) {
        this.element = document.getElementById(elementId);
        this.texts = texts;
        this.typingSpeed = typingSpeed;
        this.deleteSpeed = deleteSpeed;
        this.pauseTime = pauseTime;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;

        if (this.element) {
            this.type();
        }
    }

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let speed = this.isDeleting ? this.deleteSpeed : this.typingSpeed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            speed = this.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
        }

        setTimeout(() => this.type(), speed);
    }
}

// ===============================================
// Contact Form Handler
// ===============================================

class ContactFormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.btnText = document.getElementById('btnText');
        this.formStatus = document.getElementById('formStatus');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));

            // Set reply-to email dynamically
            const emailInput = document.getElementById('email');
            const hiddenEmail = document.getElementById('hiddenEmail');

            if (emailInput && hiddenEmail) {
                emailInput.addEventListener('input', () => {
                    hiddenEmail.value = emailInput.value;
                });
            }
        }
    }

    async handleSubmit(e) {
        e.preventDefault();

        // Disable button and show loading state
        this.submitBtn.disabled = true;
        this.btnText.textContent = 'Sending...';
        this.submitBtn.style.opacity = '0.7';

        try {
            // Get form data
            const formData = new FormData(this.form);

            // Send to Formspree
            const response = await fetch(this.form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success
                this.showNotification('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
                this.form.reset();
                this.showFormStatus('Thank you! Your message has been sent to saranyakatta6@gmail.com', 'success');
            } else {
                // Error from Formspree
                const data = await response.json();
                throw new Error(data.error || 'Failed to send message');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('❌ Failed to send message. Please try again or email me directly.', 'error');
            this.showFormStatus('Error: ' + error.message, 'error');
        } finally {
            // Re-enable button
            this.submitBtn.disabled = false;
            this.btnText.textContent = 'Send Message';
            this.submitBtn.style.opacity = '1';
        }
    }

    showFormStatus(message, type) {
        this.formStatus.textContent = message;
        this.formStatus.style.display = 'block';
        this.formStatus.style.color = type === 'success' ? '#10b981' : '#ef4444';
        this.formStatus.style.fontWeight = '500';

        // Hide after 5 seconds
        setTimeout(() => {
            this.formStatus.style.display = 'none';
        }, 5000);
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            padding: 1rem 2rem;
            background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'};
            color: white;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-weight: 600;
            animation: slideInRight 0.3s ease;
            max-width: 350px;
        `;

        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.75rem;">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}" style="font-size: 1.5rem;"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(notification);

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        if (!document.getElementById('notification-styles')) {
            style.id = 'notification-styles';
            document.head.appendChild(style);
        }

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
}

// ===============================================
// Scroll Animations
// ===============================================

class ScrollAnimations {
    constructor() {
        this.options = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            this.options
        );

        // Elements to observe
        const elements = document.querySelectorAll(`
            .stat-box,
            .skill-bar-item,
            .skill-category-card,
            .project-item,
            .timeline-block,
            .info-card
        `);

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            observer.observe(el);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }
}

// ===============================================
// Skill Bar Animation on Scroll
// ===============================================

class SkillBarAnimator {
    constructor() {
        this.skillBars = document.querySelectorAll('.skill-bar-fill');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const bar = entry.target;
                        const width = bar.style.width;
                        bar.style.width = '0';
                        setTimeout(() => {
                            bar.style.transition = 'width 1.5s ease';
                            bar.style.width = width;
                        }, 100);
                    }
                });
            },
            { threshold: 0.5 }
        );

        this.skillBars.forEach(bar => observer.observe(bar));
    }
}

// ===============================================
// Parallax Effect for Images
// ===============================================

class ParallaxEffect {
    constructor() {
        this.parallaxElements = document.querySelectorAll('.profile-img, .about-img');
        this.init();
    }

    init() {
        if (window.innerWidth > 768) {
            window.addEventListener('scroll', () => this.handleScroll());
        }
    }

    handleScroll() {
        const scrolled = window.scrollY;

        this.parallaxElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const elementTop = rect.top + scrolled;
            const speed = 0.05;

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yPos = -(scrolled - elementTop) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
}

// ===============================================
// Lazy Loading Images
// ===============================================

class LazyImageLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }

    init() {
        const imageObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                });
            },
            { rootMargin: '50px' }
        );

        this.images.forEach(img => imageObserver.observe(img));
    }
}

// ===============================================
// Smooth Page Loading
// ===============================================

class PageLoader {
    constructor() {
        this.init();
    }

    init() {
        // Add fade-in animation to sections
        const sections = document.querySelectorAll('.section');
        sections.forEach((section, index) => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';

            setTimeout(() => {
                section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, 100 * index);
        });
    }
}

// ===============================================
// Stats Counter Animation
// ===============================================

class StatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat-content h4');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        this.stats.forEach(stat => observer.observe(stat));
    }

    animateCounter(element) {
        const target = element.textContent;
        const isPercentage = target.includes('%');
        const number = parseInt(target.replace(/\D/g, ''));
        const suffix = isPercentage ? '%' : '+';
        const duration = 2000;
        const increment = number / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
                element.textContent = number + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }
}

// ===============================================
// Initialize All Features
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    // Core features
    new ThemeManager();
    new NavigationManager();
    new ScrollProgressBar();
    new ContactFormHandler();

    // Animations
    new ScrollAnimations();
    new SkillBarAnimator();
    new StatsCounter();

    // Optional enhancements
    if (window.innerWidth > 768) {
        new ParallaxEffect();
    }

    // Dynamic typing effect
    new DynamicText('dynamicRole', [
        'Computer Science Student',
        'Web Developer',
        'Problem Solver',
        'Tech Enthusiast'
    ]);

    // Lazy loading
    new LazyImageLoader();

    console.log('✨ Portfolio loaded successfully!');
});

// ===============================================
// Handle Window Resize
// ===============================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Reload certain features on resize
        location.reload();
    }, 500);
});
