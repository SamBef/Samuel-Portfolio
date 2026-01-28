// HAMBURGER MENU TOGGLE
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    // Add mobile-menu class on small screens
    const checkScreenSize = () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.add('mobile-menu');
        } else {
            navMenu.classList.remove('mobile-menu', 'active');
            hamburger.classList.remove('active');
        }
    };

    // Check on load and resize
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    // Toggle menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});

// FORM HANDLING
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    console.log({ name, email, message, timestamp: new Date().toISOString() });
    
    contactForm.style.display = 'none';
    formSuccess.style.display = 'block';
    contactForm.reset();
    
    setTimeout(() => {
        contactForm.style.display = 'flex';
        formSuccess.style.display = 'none';
    }, 5000);
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// PARALLAX ORBS
const orbs = document.querySelectorAll('.gradient-orb');
window.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) {
        const moveX = (e.clientX / window.innerWidth) * 20;
        const moveY = (e.clientY / window.innerHeight) * 20;
        orbs.forEach((orb, index) => {
            orb.style.transform = `translate(${moveX * (1 + index * 0.3)}px, ${moveY * (1 + index * 0.3)}px)`;
        });
    }
});

// SCROLL ANIMATIONS WITH INTERSECTION OBSERVER
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(animateOnScroll, observerOptions);

    // Observe all elements with scroll animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in, .slide-in-left, .slide-in-right, .scale-in, .rotate-in, .scroll-animate'
    );
    
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Subtle parallax scroll effect for hero section
    let ticking = false;
    const heroSection = document.querySelector('.hero');

    const updateParallax = () => {
        if (!heroSection) {
            ticking = false;
            return;
        }

        const scrolled = window.pageYOffset;
        const heroHeight = heroSection.offsetHeight;
        
        if (scrolled < heroHeight) {
            // Subtle parallax for hero orbs
            const orbs = heroSection.querySelectorAll('.gradient-orb');
            orbs.forEach((orb, index) => {
                const speed = 0.1 + (index * 0.05);
                const yPos = scrolled * speed;
                orb.style.transform = `translateY(${yPos}px)`;
            });
        }
        
        ticking = false;
    };

    const requestTick = () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
}

// 3D TILT EFFECT FOR SKILL CARDS (Desktop only, >1024px)
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        // Only enable on desktop screens (>1024px) to disable on tablets
        if (window.innerWidth > 1024 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Reduced sensitivity for subtler effect
            const rotateX = (y - centerY) / 18;
            const rotateY = (centerX - x) / 18;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
            card.style.transition = 'none';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.transform = '';
    });
});

console.log('✨ Portfolio loaded!');
