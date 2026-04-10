/**
 * Luxury Portfolio V2 - Master Animation Logic (FIXED)
 * Optimized for Smooth Scrolling and Robust Visibility
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Force initial visibility
    gsap.set('.reveal-text, .hero-reveal, .skill-card, .work-card, .exp-item', { opacity: 1 });
    
    // 2. Initialize Core Systems
    const lenis = initLenis();
    initCustomCursor();
    initNavbarEffect();
    initGSAPAnimations(lenis);
    initMagneticElements();

    // 3. Final Refresh
    window.onload = () => {
        ScrollTrigger.refresh();
    };
});

// 1. Smooth Scroll (Lenis) - High Compatibility Setup
function initLenis() {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    
    return lenis;
}

// 2. Custom Magnetic Cursor
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const dot = cursor?.querySelector('.cursor-dot');
    const ring = cursor?.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1 });
    });

    function render() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        gsap.set(ring, { x: ringX, y: ringY });
        requestAnimationFrame(render);
    }
    render();

    // Interaction states
    const interactive = document.querySelectorAll('a, button, .work-card, .skill-card, .contact-link-item');
    interactive.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(ring, { scale: 1.5, borderColor: 'var(--cyan-glow)', duration: 0.3 });
            gsap.to(dot, { scale: 2, backgroundColor: 'var(--cyan-glow)', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(ring, { scale: 1, borderColor: 'var(--lux-border)', duration: 0.3 });
            gsap.to(dot, { scale: 1, backgroundColor: 'var(--white-lux)', duration: 0.3 });
        });
    });
}

// 3. Navbar logic
function initNavbarEffect() {
    const nav = document.querySelector('.luxury-navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav?.classList.add('scrolled');
        } else {
            nav?.classList.remove('scrolled');
        }
    });
}

// 4. GSAP Orchestration (Isolated Triggers)
function initGSAPAnimations(lenis) {
    if (typeof gsap === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Setup Sync with Lenis
    gsap.ticker.add((time)=>{
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Initial Hero Timeline
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 }});

    tl.from('.logo-img', { opacity: 0, x: -20, delay: 0.5 })
      .from('.nav-item', { opacity: 0, y: -10, stagger: 0.1 }, '-=0.5')
      .from('.reveal-text', { 
        opacity: 0, 
        y: 80, 
        rotateX: -15, 
        duration: 1.5,
        clearProps: 'all'
      }, '-=0.5')
      .from('.hero-reveal', { 
        opacity: 0, 
        y: 30, 
        stagger: 0.2,
        clearProps: 'all' 
      }, '-=1')
      .from('.hero-3d-main', { 
        opacity: 0, 
        scale: 0.8, 
        duration: 2,
        clearProps: 'all'
      }, '-=1.5');

    // Section Reveals (Using Individual Triggers)
    const revealTargets = document.querySelectorAll('.section-title, .work-card, .skill-card, .exp-item, .connect-wrapper');
    
    revealTargets.forEach(target => {
        gsap.from(target, {
            scrollTrigger: {
                trigger: target,
                start: 'top 92%',
                toggleActions: 'play none none none',
                once: true
            },
            opacity: 0,
            y: 40,
            duration: 1,
            ease: 'power2.out',
            clearProps: 'opacity'
        });
    });

    // Subtitle reveals
    gsap.from('.section-subtitle', {
        scrollTrigger: { trigger: '.skills-detailed', start: 'top 80%' },
        opacity: 0,
        y: 20,
        duration: 1
    });

    // Parallax & Mouse Follow on Background Asset
    const bgSculpture = document.querySelector('.hero-3d-background');
    if (bgSculpture) {
        // Scroll Parallax
        gsap.to(bgSculpture, {
            scrollTrigger: {
                trigger: '.luxury-hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            y: 300,
            opacity: 0.1
        });

        // Mouse Parallax (Aggressive)
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX - window.innerWidth / 2) * 0.05;
            const y = (e.clientY - window.innerHeight / 2) * 0.05;
            gsap.to(bgSculpture, {
                x: x,
                y: y,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }
}

// 5. Magnetic UI
function initMagneticElements() {
    const magnets = document.querySelectorAll('.btn-minimal, .btn-primary-luxury, .btn-secondary-luxury, .contact-link-item i');
    
    magnets.forEach(magnet => {
        magnet.addEventListener('mousemove', (e) => {
            const rect = magnet.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(magnet, { x: x * 0.35, y: y * 0.35, duration: 0.4 });
        });

        magnet.addEventListener('mouseleave', () => {
            gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
        });
    });
}
