/**
 * Azure Oasis - Vanilla JS Animations & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Intersection Observer for Liquid-Fade Entries
    // Elements with .fade-in-section class will fade and slide up when scrolling into view
    const fadeElements = document.querySelectorAll('.fade-in-section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once faded in to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeObserver.observe(el));

    // 2. Sticky Header Transparent-to-Solid Gold effect on scroll
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. (Hero Video now runs natively via HTML5 Video Tag)

    // 4. Card Splash Effect on Mouse Leave
    const interactiveCards = document.querySelectorAll('.product-card, .feature-item');
    interactiveCards.forEach(card => {
        card.addEventListener('mouseleave', (e) => {
            const rect = card.getBoundingClientRect();
            // Start the ripple exactly where the mouse pointer exits the card
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            const ripple = document.createElement('div');
            ripple.classList.add('card-splash-ripple');
            ripple.style.left = `${mouseX}px`;
            ripple.style.top = `${mouseY}px`;
            
            card.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 2500);
        });
    });

    // 5. Global Splash Effect on Touch/Click
    const createGlobalRipple = (x, y) => {
        const ripple = document.createElement('div');
        ripple.classList.add('global-splash-ripple');
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 2500);
    };

    document.addEventListener('click', (e) => {
        createGlobalRipple(e.clientX, e.clientY);
    });

    document.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) {
            createGlobalRipple(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    // 6. Liquid Glass Nav Pill Animation
    const navLinksDOM = document.querySelectorAll('.nav-link');
    const navPill = document.getElementById('nav-pill');
    const navContainer = document.getElementById('nav-links');
    let isPillActive = false;

    if (navPill && navContainer) {
        navLinksDOM.forEach(link => {
            link.addEventListener('mouseenter', (e) => {
                const rect = link.getBoundingClientRect();
                const parentRect = navContainer.getBoundingClientRect();
                
                navPill.style.width = `${rect.width}px`;
                navPill.style.height = `${rect.height}px`;
                navPill.style.left = `${rect.left - parentRect.left}px`;
                
                if (!isPillActive) {
                    navPill.style.transition = 'none'; // Snap instantly on first enter
                    navPill.style.opacity = '1';
                    // Force DOM reflow to apply transition immediately after snapping
                    void navPill.offsetWidth;
                    navPill.style.transition = 'all 0.5s cubic-bezier(0.32, 1.2, 0.3, 1), opacity 0.3s ease';
                    isPillActive = true;
                }
            });
        });

        navContainer.addEventListener('mouseleave', () => {
            navPill.style.opacity = '0';
            isPillActive = false;
        });
    }

});
