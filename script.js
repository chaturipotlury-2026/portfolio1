// ==================== Dark Mode Toggle ====================
const themeBtn = document.getElementById('theme-btn');
const htmlElement = document.documentElement;
const body = document.body;

// Check for saved theme preference or default to 'light-mode'
const currentTheme = localStorage.getItem('theme') || 'light-mode';
if (currentTheme === 'dark-mode') {
    body.classList.add('dark-mode');
    themeBtn.textContent = '☀️';
}

// Toggle between light and dark mode
themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const theme = body.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
    localStorage.setItem('theme', theme);
    themeBtn.textContent = theme === 'dark-mode' ? '☀️' : '🌙';
});

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getAnimationForElement(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function getAnimationForElement(element) {
    if (element.classList.contains('project-card')) {
        return 'fadeInUp 0.6s ease-out forwards';
    } else if (element.classList.contains('skill-category')) {
        return 'fadeInUp 0.6s ease-out forwards';
    } else if (element.classList.contains('stat-card')) {
        return 'fadeInUp 0.6s ease-out forwards';
    } else if (element.classList.contains('timeline-item')) {
        return 'slideInLeft 0.6s ease-out forwards';
    } else if (element.classList.contains('experience-card')) {
        return 'fadeInUp 0.6s ease-out forwards';
    }
    return 'fadeIn 0.6s ease-out forwards';
}

// Observe elements
document.querySelectorAll('.project-card, .skill-category, .stat-card, .timeline-item, .experience-card, .section-title').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== Navbar Active Link ====================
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

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== Contact Form Handling ====================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Create mailto link
    const mailtoLink = `mailto:chaturipotlury@gmail.com?subject=${encodeURIComponent(subject)}&body=From: ${encodeURIComponent(name)} (${encodeURIComponent(email)})%0A%0A${encodeURIComponent(message)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Clear form
    contactForm.reset();
    alert('Thank you for your message! Opening your email client...');
});

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ==================== Scroll to Top Button ====================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.id = 'scrollToTop';
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: var(--accent-color);
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 24px;
    cursor: pointer;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(66, 153, 225, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
        scrollToTopBtn.style.alignItems = 'center';
        scrollToTopBtn.style.justifyContent = 'center';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseover', () => {
    scrollToTopBtn.style.transform = 'translateY(-5px)';
    scrollToTopBtn.style.boxShadow = '0 8px 20px rgba(66, 153, 225, 0.4)';
});

scrollToTopBtn.addEventListener('mouseout', () => {
    scrollToTopBtn.style.transform = 'translateY(0)';
    scrollToTopBtn.style.boxShadow = '0 4px 12px rgba(66, 153, 225, 0.3)';
});

// ==================== Parallax Effect ====================
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const scrollPosition = window.pageYOffset;
        heroContent.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ==================== Number Counter Animation ====================
const statNumbers = document.querySelectorAll('.stat-number');
let animationTriggered = false;

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !animationTriggered) {
            animationTriggered = true;
            statNumbers.forEach(stat => {
                const finalNumber = parseFloat(stat.textContent);
                const increment = finalNumber / 50;
                let currentNumber = 0;

                const timer = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= finalNumber) {
                        stat.textContent = finalNumber;
                        clearInterval(timer);
                    } else {
                        stat.textContent = currentNumber.toFixed(1);
                    }
                }, 20);
            });
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutSection = document.querySelector('.about');
if (aboutSection) {
    statObserver.observe(aboutSection);
}

// ==================== Mobile Menu Toggle ====================
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.createElement('div');
hamburger.className = 'hamburger';
hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
`;
hamburger.style.cssText = `
    display: none;
    flex-direction: column;
    cursor: pointer;
    gap: 5px;
`;

// Add hamburger styles
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .hamburger {
            display: flex !important;
        }
        .hamburger span {
            width: 25px;
            height: 3px;
            background: var(--text-dark);
            border-radius: 3px;
            transition: all 0.3s ease;
        }
        body.dark-mode .hamburger span {
            background: var(--text-light);
        }
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(10px, 10px);
        }
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(8px, -8px);
        }
        .nav-menu {
            position: absolute;
            top: 60px;
            left: 0;
            right: 0;
            background: var(--bg-light);
            flex-direction: column;
            gap: 1rem;
            padding: 2rem;
            display: none;
            z-index: 999;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        body.dark-mode .nav-menu {
            background: var(--bg-dark);
        }
        .nav-menu.active {
            display: flex;
        }
    }
`;
document.head.appendChild(style);

// ==================== Loading Animation ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// Initial state
document.body.style.opacity = '0';

// ==================== Prevent Flash of Wrong Theme ====================
(function() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark-mode') {
        document.body.classList.add('dark-mode');
    }
})();

// ==================== Print Optimization ====================
window.addEventListener('beforeprint', () => {
    document.body.classList.remove('dark-mode');
});

// ==================== Accessibility - Keyboard Navigation ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or menus if needed
    }
    
    // Alt + C to focus on Contact section
    if (e.altKey && e.key === 'c') {
        e.preventDefault();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Alt + H to go to Home/Hero
    if (e.altKey && e.key === 'h') {
        e.preventDefault();
        document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
    }
});

// ==================== Console Message ====================
console.log('%cWelcome to Chaturi Potlury\'s Portfolio!', 'color: #1a365d; font-size: 20px; font-weight: bold;');
console.log('%cPrepared for: Product Manager & Web Developer roles', 'color: #4299e1; font-size: 14px;');
console.log('%cFeel free to reach out: chaturipotlury@gmail.com', 'color: #2d3748; font-size: 14px;');

// ==================== Minimal Analytics Tracking ====================
// Track page views (optional - only if user consents)
const trackPageView = () => {
    // This can be connected to analytics service
    console.log('Portfolio visited');
};

window.addEventListener('load', trackPageView);

// ==================== Lazy Loading Images ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==================== Performance: Debounce Function ====================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounce scroll events for better performance
const handleScroll = debounce(() => {
    // Scroll handling here
}, 100);

window.addEventListener('scroll', handleScroll);

// ==================== Add animations to keyframes ====================
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(animationStyles);

// ==================== Ready for Production ====================
console.log('%c✓ Portfolio loaded successfully', 'color: #22863a; font-size: 14px; font-weight: bold;');
