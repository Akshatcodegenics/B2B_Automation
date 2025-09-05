// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Document ready function
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize interactive elements
    initializeInteractiveElements();
    
    // Initialize scroll effects
    initializeScrollEffects();
    
    // Initialize department cards
    initializeDepartmentCards();
    
    // Initialize scoring chart animations
    initializeScoringChart();
});

function initializeAnimations() {
    // Add fade-in class to elements that should animate on scroll
    const animateElements = document.querySelectorAll(
        '.overview-card, .dept-card, .use-case-card, .research-card, .timeline-item'
    );
    
    animateElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

function initializeNavigation() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Highlight active section in navigation
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    
    const highlightNavigation = () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', highlightNavigation);
}

function initializeScrollEffects() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)';
        }
    });
    
    // Parallax effect for floating elements
    const floatingElements = document.querySelectorAll('.float-item');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        floatingElements.forEach((element, index) => {
            const speed = parallaxSpeed * (index + 1) * 0.2;
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.01}deg)`;
        });
    });
}

function initializeInteractiveElements() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.overview-card, .dept-card, .use-case-card, .research-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects
    const interactiveElements = document.querySelectorAll('.cta-button, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = e.offsetX + 'px';
            ripple.style.top = e.offsetY + 'px';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

function initializeDepartmentCards() {
    const deptCards = document.querySelectorAll('.dept-card');
    
    deptCards.forEach(card => {
        card.addEventListener('click', function() {
            const dept = this.getAttribute('data-dept');
            
            // Add a subtle animation
            this.style.animation = 'pulse 0.6s ease';
            
            // Reset animation
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
            
            // You could add more functionality here, like showing details
            console.log(`Clicked on ${dept} department`);
        });
    });
}

function initializeScoringChart() {
    // Animate scoring bars when they come into view
    const scoreItems = document.querySelectorAll('.score-item');
    
    const scoreObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const scoreFill = entry.target.querySelector('.score-fill');
                const percentage = entry.target.querySelector('.score-bar').getAttribute('data-percentage');
                
                // Animate the fill
                setTimeout(() => {
                    scoreFill.style.width = percentage + '%';
                }, 500);
                
                // Animate the percentage number
                const percentageElement = entry.target.querySelector('.score-percentage');
                animateNumber(percentageElement, parseInt(percentage));
            }
        });
    }, { threshold: 0.5 });
    
    scoreItems.forEach(item => {
        scoreObserver.observe(item);
    });
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 30; // Animation over ~30 frames
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + '%';
    }, 50);
}

// Add ripple effect styles dynamically
const rippleStyles = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    .nav-link.active {
        color: var(--primary-color) !important;
    }
`;

// Inject ripple styles
const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);

// Add loading animation
window.addEventListener('load', function() {
    // Remove loading class from body if it exists
    document.body.classList.remove('loading');
    
    // Animate elements on page load
    const heroElements = document.querySelectorAll('.hero-content > *');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowDown' || e.key === 'j') {
        // Scroll to next section
        const currentSection = getCurrentSection();
        const nextSection = getNextSection(currentSection);
        if (nextSection) {
            scrollToSection(nextSection.id);
        }
    } else if (e.key === 'ArrowUp' || e.key === 'k') {
        // Scroll to previous section
        const currentSection = getCurrentSection();
        const prevSection = getPrevSection(currentSection);
        if (prevSection) {
            scrollToSection(prevSection.id);
        }
    }
});

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    let current = null;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom > 100) {
            current = section;
        }
    });
    
    return current;
}

function getNextSection(currentSection) {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const currentIndex = sections.indexOf(currentSection);
    return sections[currentIndex + 1];
}

function getPrevSection(currentSection) {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const currentIndex = sections.indexOf(currentSection);
    return sections[currentIndex - 1];
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScroll = throttle(function() {
    // Scroll-dependent animations go here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// Add some Easter eggs
let konamiCode = [];
const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konami.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konami.join(',')) {
        // Easter egg: Make floating elements dance
        const floatingElements = document.querySelectorAll('.float-item');
        floatingElements.forEach(element => {
            element.style.animation = 'float 0.5s ease-in-out infinite';
            element.style.fontSize = '5rem';
            element.style.opacity = '0.8';
        });
        
        setTimeout(() => {
            floatingElements.forEach(element => {
                element.style.animation = '';
                element.style.fontSize = '';
                element.style.opacity = '';
            });
        }, 3000);
        
        konamiCode = [];
    }
});

// Console welcome message
console.log(`
🤖 Welcome to the B2B Automation Research Hub!
📊 This interactive documentation showcases automation opportunities
🎨 Built with modern web technologies and smooth animations
⚡ Try using arrow keys or j/k to navigate between sections
🎯 Easter egg: Try the Konami code!
`);

// Export functions for potential external use
window.AutomationHub = {
    scrollToSection,
    animateNumber,
    throttle
};
