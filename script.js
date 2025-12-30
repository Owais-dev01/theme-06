// ============================================
// GSAP ANIMATIONS & SCROLL TRIGGERS
// ============================================

gsap.registerPlugin(ScrollTrigger);

// Hero animations
gsap.timeline()
    .to('.hero-title', {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: 'power2.out'
    }, 0)
    .to('.hero-subtitle', {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: 'power2.out'
    }, 0.2)
    .to('.hero-description', {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: 'power2.out'
    }, 0.4)
    .to('.btn', {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: 'power2.out'
    }, 0.6);

// Scroll animations for sections
gsap.utils.toArray('.section-title').forEach((element) => {
    gsap.fromTo(element, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });
});

// Service cards animation
gsap.utils.toArray('.service-card').forEach((element, index) => {
    gsap.fromTo(element, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: index * 0.1,
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });
});

// Portfolio cards animation
gsap.utils.toArray('.portfolio-card').forEach((element, index) => {
    gsap.fromTo(element, { opacity: 0, scale: 0.9 }, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: index * 0.1,
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });
});

// Skill items animation
gsap.utils.toArray('.skill-item').forEach((element, index) => {
    gsap.fromTo(element, { opacity: 0, x: -50 }, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        delay: index * 0.1,
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });
});

// Contact section animation
gsap.fromTo('.contact-info', { opacity: 0, x: -50 }, {
    opacity: 1,
    x: 0,
    duration: 0.8,
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 80%',
        toggleActions: 'play none none none'
    }
});

gsap.fromTo('.contact-form', { opacity: 0, x: 50 }, {
    opacity: 1,
    x: 0,
    duration: 0.8,
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 80%',
        toggleActions: 'play none none none'
    }
});

// ============================================
// NAVIGATION & HAMBURGER MENU
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// PORTFOLIO SLIDER
// ============================================

let currentSlide = 0;
const portfolioCards = document.querySelector('.portfolio-cards');
const cards = document.querySelectorAll('.portfolio-card');

function slidePortfolio(direction) {
    const cardWidth = cards[0].offsetWidth + 32; // Including gap
    const visibleCards = getVisibleCards();

    currentSlide += direction;

    // Prevent sliding beyond bounds
    const maxSlide = Math.max(0, cards.length - visibleCards);
    if (currentSlide > maxSlide) currentSlide = maxSlide;
    if (currentSlide < 0) currentSlide = 0;

    gsap.to(portfolioCards, {
        x: -currentSlide * cardWidth,
        duration: 0.5,
        ease: 'power2.inOut'
    });
}

function getVisibleCards() {
    const containerWidth = document.querySelector('.slider-wrapper').offsetWidth;
    const cardWidth = cards[0].offsetWidth + 32;
    return Math.floor(containerWidth / cardWidth) || 1;
}

// ============================================
// CONTACT FORM & LOCAL STORAGE
// ============================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Load saved form data on page load
window.addEventListener('load', loadFormData);

function saveFormData() {
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toLocaleString()
    };

    // Get existing submissions
    let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    submissions.push(formData);

    // Keep only last 50 submissions
    if (submissions.length > 50) {
        submissions = submissions.slice(-50);
    }

    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
}

function loadFormData() {
    // You can implement auto-fill functionality here if needed
    // For now, we'll keep the form empty for each new submission
}

function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    let isValid = true;

    // Reset error messages
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
        group.querySelector('.error-msg').textContent = '';
    });

    // Name validation
    if (name.value.trim().length < 2) {
        showError(name, 'Name must be at least 2 characters long');
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }

    // Subject validation
    if (subject.value.trim().length < 3) {
        showError(subject, 'Subject must be at least 3 characters long');
        isValid = false;
    }

    // Message validation
    if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters long');
        isValid = false;
    }

    return isValid;
}

function showError(element, message) {
    const formGroup = element.closest('.form-group');
    formGroup.classList.add('error');
    formGroup.querySelector('.error-msg').textContent = message;
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    formMessage.classList.remove('success', 'error');
    formMessage.textContent = '';

    if (validateForm()) {
        saveFormData();

        // Success animation
        gsap.to(contactForm, {
            opacity: 0.5,
            duration: 0.3,
            onComplete: () => {
                gsap.to(contactForm, {
                    opacity: 1,
                    duration: 0.3
                });
            }
        });

        // Show success message
        formMessage.classList.add('success');
        formMessage.textContent = '✓ Message sent successfully! Your data has been saved.';

        // Clear form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.classList.remove('success');
            formMessage.textContent = '';
        }, 5000);

        // Log to console for verification
        console.log('All submissions:', JSON.parse(localStorage.getItem('contactSubmissions')));
    } else {
        formMessage.classList.add('error');
        formMessage.textContent = '✗ Please fix the errors above';
    }
});

// ============================================
// SMOOTH SCROLL & ACTIVE NAV HIGHLIGHT
// ============================================

window.addEventListener('scroll', () => {
    let current = '';

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// MOUSE FOLLOW EFFECT (OPTIONAL)
// ============================================

const mouseTrail = {
    x: 0,
    y: 0
};

document.addEventListener('mousemove', (e) => {
    mouseTrail.x = e.clientX;
    mouseTrail.y = e.clientY;
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for resize events
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Handle window resize for responsive adjustments
window.addEventListener('resize', debounce(() => {
    // Reset slider position on resize
    currentSlide = 0;
    gsap.to(portfolioCards, {
        x: 0,
        duration: 0.3
    });
}, 250));

// ============================================
// INTERSECTION OBSERVER FOR LAZY ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

document.querySelectorAll('[data-observe]').forEach(el => {
    observer.observe(el);
});

// ============================================
// ADD SCROLL ANIMATION CLASS
// ============================================

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Parallax effect for hero
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// ============================================
// KEYBOARD NAVIGATION FOR PORTFOLIO SLIDER
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        slidePortfolio(-1);
    } else if (e.key === 'ArrowRight') {
        slidePortfolio(1);
    }
});

// ============================================
// PRINT SUBMISSIONS TO CONSOLE (DEV TOOL)
// ============================================

// Create a custom console command to view submissions
window.viewSubmissions = function() {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    console.table(submissions);
    return submissions;
};

window.clearSubmissions = function() {
    if (confirm('Are you sure you want to clear all submissions?')) {
        localStorage.removeItem('contactSubmissions');
        console.log('All submissions cleared');
    }
};

window.downloadSubmissions = function() {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    const dataStr = JSON.stringify(submissions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'contact-submissions.json';
    link.click();
};

console.log('%c🎉 Welcome to Portfolio!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cUseful commands:', 'color: #f093fb; font-weight: bold;');
console.log('%cviewSubmissions() - View all contact form submissions', 'color: #00d4ff;');
console.log('%cclearSubmissions() - Clear all saved submissions', 'color: #ff6b6b;');
console.log('%cdownloadSubmissions() - Download submissions as JSON', 'color: #667eea;');