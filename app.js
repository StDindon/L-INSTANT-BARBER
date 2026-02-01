// ==================================================
// CUSTOM CURSOR
// ==================================================

const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    // Cursor follows immediately
    cursorX += (mouseX - cursorX) * 1;
    cursorY += (mouseY - cursorY) * 1;
    
    // Follower has delay
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    if (cursor && cursorFollower) {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
    }
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Cursor effects on interactive elements
const interactiveElements = document.querySelectorAll('a, button, .service-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursorFollower) {
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        }
    });
    
    el.addEventListener('mouseleave', () => {
        if (cursorFollower) {
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    });
});

// ==================================================
// HEADER SCROLL
// ==================================================

const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ==================================================
// FULLSCREEN MENU
// ==================================================

const menuToggle = document.getElementById('menuToggle');
const fullscreenMenu = document.getElementById('fullscreenMenu');
const menuLinks = document.querySelectorAll('.menu-link');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    fullscreenMenu.classList.toggle('active');
    document.body.style.overflow = fullscreenMenu.classList.contains('active') ? 'hidden' : '';
});

// Close menu when clicking on a link
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Close menu
        menuToggle.classList.remove('active');
        fullscreenMenu.classList.remove('active');
        document.body.style.overflow = '';
        
        // Scroll to section
        if (targetSection) {
            setTimeout(() => {
                const offsetTop = targetSection.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }, 300);
        }
    });
});

// ==================================================
// SMOOTH SCROLL
// ==================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip menu links (already handled above)
        if (this.classList.contains('menu-link')) {
            return;
        }
        
        // Skip empty links
        if (href === '#' || href === '#mentions') {
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================================================
// HERO TITLE ANIMATION
// ==================================================

const titleLines = document.querySelectorAll('.title-line');

titleLines.forEach((line, index) => {
    line.style.opacity = '0';
    line.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        line.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        line.style.opacity = '1';
        line.style.transform = 'translateY(0)';
    }, 100 + (index * 100));
});

// ==================================================
// SCROLL ANIMATIONS
// ==================================================

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elements to animate
const animatedElements = document.querySelectorAll('.service-card, .studio-image-main, .studio-image-small, .feature, .info-block');

animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s`;
    animateOnScroll.observe(el);
});

// ==================================================
// TESTIMONIALS SLIDER
// ==================================================

const testimonials = document.querySelectorAll('.testimonial');
const prevBtn = document.querySelector('.nav-prev');
const nextBtn = document.querySelector('.nav-next');
const currentSpan = document.querySelector('.current');
const totalSpan = document.querySelector('.total');

let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });
    
    currentSpan.textContent = index + 1;
    
    // Update button states
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === testimonials.length - 1;
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentTestimonial = Math.max(0, currentTestimonial - 1);
        showTestimonial(currentTestimonial);
    });

    nextBtn.addEventListener('click', () => {
        currentTestimonial = Math.min(testimonials.length - 1, currentTestimonial + 1);
        showTestimonial(currentTestimonial);
    });
}

// Initialize
if (totalSpan) {
    totalSpan.textContent = testimonials.length;
}
showTestimonial(0);

// Auto-play testimonials
let testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Pause on hover
const testimonialsSection = document.querySelector('.testimonials');
if (testimonialsSection) {
    testimonialsSection.addEventListener('mouseenter', () => {
        clearInterval(testimonialInterval);
    });
    
    testimonialsSection.addEventListener('mouseleave', () => {
        testimonialInterval = setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    });
}

// ==================================================
// SERVICE CARDS HOVER EFFECT
// ==================================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.1s ease';
    });

    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 30;
        const rotateY = (centerX - x) / 30;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ==================================================
// STATS COUNTER ANIMATION
// ==================================================

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = progress * (end - start) + start;
        
        if (element.dataset.decimal === 'true') {
            element.textContent = value.toFixed(1);
        } else {
            element.textContent = Math.floor(value);
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const statValues = entry.target.querySelectorAll('.stat-value');
            
            statValues.forEach(stat => {
                const endValue = parseFloat(stat.textContent);
                stat.dataset.decimal = stat.textContent.includes('.') ? 'true' : 'false';
                animateValue(stat, 0, endValue, 2000);
            });
            
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ==================================================
// MARQUEE DUPLICATION
// ==================================================

const marqueeContent = document.querySelector('.marquee-content');
if (marqueeContent) {
    const clone = marqueeContent.cloneNode(true);
    marqueeContent.parentElement.appendChild(clone);
}

// ==================================================
// LAZY LOAD IMAGES
// ==================================================

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                img.style.opacity = '1';
            }, 100);
            
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// ==================================================
// PREVENT FOUC
// ==================================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==================================================
// KEYBOARD NAVIGATION
// ==================================================

document.addEventListener('keydown', (e) => {
    // ESC to close menu
    if (e.key === 'Escape' && fullscreenMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        fullscreenMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Arrow keys for testimonials
    if (e.key === 'ArrowLeft') {
        currentTestimonial = Math.max(0, currentTestimonial - 1);
        showTestimonial(currentTestimonial);
    } else if (e.key === 'ArrowRight') {
        currentTestimonial = Math.min(testimonials.length - 1, currentTestimonial + 1);
        showTestimonial(currentTestimonial);
    }
});

// ==================================================
// PERFORMANCE OPTIMIZATION
// ==================================================

// Debounce function
function debounce(func, wait = 10) {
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

// Apply debounce to scroll events
const debouncedScroll = debounce(() => {
    // Any additional scroll handlers
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ==================================================
// ANALYTICS TRACKING (placeholder)
// ==================================================

// Track phone clicks
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Phone click tracked:', link.href);
        // Add your analytics code here
    });
});

// Track CTA clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        console.log('Button clicked:', btn.textContent);
        // Add your analytics code here
    });
});

console.log('L\'Instant Barber - Site loaded successfully');