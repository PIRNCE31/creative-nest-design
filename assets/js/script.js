// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out'
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-bs-theme', currentTheme);
updateThemeIcon(currentTheme);
updateLogo(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    updateLogo(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'bi bi-sun-fill';
    } else {
        icon.className = 'bi bi-moon-fill';
    }
}

function updateLogo(theme) {
    const logo = document.querySelector('.navbar-brand img');
    if (theme === 'dark') {
        logo.src = 'assets/img/Logo White.svg';
    } else {
        logo.src = 'assets/img/Logo Black.svg';
    }
}

// Navbar Scroll Effect
const navbar = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        }
    });
});

// Add hover effect to project images
const projectImages = document.querySelectorAll('.project-image img');
projectImages.forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.05)';
    });

    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});

// Animated counter for stats (About Section)
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const aboutSection = document.querySelector('.about-section');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

function animateStats() {
    const stats = [
        { element: document.querySelector('.about-section .row.g-4 .col-4:nth-child(1) .display-5'), target: 500 },
        { element: document.querySelector('.about-section .row.g-4 .col-4:nth-child(2) .display-5'), target: 200 },
        { element: document.querySelector('.about-section .row.g-4 .col-4:nth-child(3) .display-5'), target: 50 }
    ];

    stats.forEach(stat => {
        if (stat.element) {
            animateCounter(stat.element, stat.target);
        }
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 1500;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, stepTime);
}

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Capability items hover effect
const capabilityItems = document.querySelectorAll('.capability-item');
capabilityItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px)';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
    });
});

// Startup Popup Logic & Loading Animation
window.addEventListener('load', () => {
    // Page fade-in effect
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Check if popup has already been shown (localStorage persists across sessions)
    if (!localStorage.getItem('popupShown')) {
        setTimeout(() => {
            const popup = document.getElementById('startupPopup');
            if (popup) {
                popup.classList.remove('d-none');
                // Force reflow
                void popup.offsetWidth;
                popup.classList.add('show');
            }
        }, 2000); // 2 second delay for soft entry
    }
});

const closePopupBtn = document.getElementById('closePopup');
if (closePopupBtn) {
    closePopupBtn.addEventListener('click', () => {
        const popup = document.getElementById('startupPopup');
        if (popup) {
            popup.classList.remove('show');
            setTimeout(() => {
                popup.classList.add('d-none');
            }, 600); // Wait for transition

            // Mark as shown in localStorage so it doesn't appear again
            localStorage.setItem('popupShown', 'true');
        }
    });
}

console.log('Creative Studio website loaded successfully!');

// Lightbox Logic
const lightbox = {
    overlay: document.getElementById('lightboxOverlay'),
    image: document.getElementById('lightboxImage'),
    closeBtn: document.querySelector('.btn-lightbox-close'),
    prevBtn: document.querySelector('.btn-lightbox-nav.prev'),
    nextBtn: document.querySelector('.btn-lightbox-nav.next'),
    images: [],
    currentIndex: 0,
    isOpen: false,

    init() {
        if (!this.overlay) return;

        // Collect unique images from marquee
        const marqueeImages = document.querySelectorAll('.marquee-item img');
        const uniqueSources = new Set();

        // Clear existing images array to avoid duplicates on re-init
        this.images = [];

        marqueeImages.forEach(img => {
            const src = img.getAttribute('data-lightbox-src') || img.src;
            // Add unique images to our gallery list
            if (!uniqueSources.has(src)) {
                uniqueSources.add(src);
                this.images.push({
                    src: src,
                    alt: img.alt
                });
            }

            // Add click listener to ALL marquee images (including duplicates)
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                // Find the index of this image in our unique list
                const index = this.images.findIndex(item => item.src === src);
                if (index !== -1) {
                    this.open(index);
                }
            });
        });

        // Event Listeners
        if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
        if (this.prevBtn) this.prevBtn.addEventListener('click', (e) => { e.stopPropagation(); this.prev(); });
        if (this.nextBtn) this.nextBtn.addEventListener('click', (e) => { e.stopPropagation(); this.next(); });

        // Close on backdrop click
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;

            switch (e.key) {
                case 'Escape': this.close(); break;
                case 'ArrowLeft': this.prev(); break;
                case 'ArrowRight': this.next(); break;
            }
        });
    },

    open(index) {
        this.currentIndex = index;
        this.updateImage();
        this.overlay.classList.remove('d-none');
        // Force reflow
        void this.overlay.offsetWidth;
        this.overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        this.isOpen = true;
    },

    close() {
        this.overlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        this.isOpen = false;

        setTimeout(() => {
            if (!this.isOpen) {
                this.overlay.classList.add('d-none');
            }
        }, 400); // Match CSS transition duration
    },

    updateImage() {
        const imgData = this.images[this.currentIndex];
        this.image.style.opacity = '0';

        setTimeout(() => {
            this.image.src = imgData.src;
            this.image.alt = imgData.alt || 'Partner Image';
            this.image.onload = () => {
                this.image.style.opacity = '1';
            };
        }, 200);
    },

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateImage();
    },

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateImage();
    }
};

// Initialize Lightbox when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        lightbox.init();
    });
} else {
    lightbox.init();
}



