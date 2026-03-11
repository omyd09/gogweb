/**
 * Shared JavaScript for Dog Hotel project
 * Handles interactivity across all pages
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('فندق الكلاب الفاخر جاهز!');
    initParticles();

    // Add active class to current nav link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.style.color = 'var(--orange-vibrant)';
        }
    });

    // Rating System Logic (if present on page)
    const starRating = document.getElementById('star-rating');
    if (starRating) {
        const stars = starRating.querySelectorAll('span');
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                const rating = index + 1;
                updateStars(rating);
                console.log(`User rated: ${rating} stars`);
            });
        });
    }
});

/**
 * Updates the visual state of stars based on rating 
 * @param {number} n - The rating value
 */
function updateStars(n) {
    const stars = document.querySelectorAll('.stars span');
    stars.forEach((star, index) => {
        if (index < n) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

/**
 * Global function for star rating (referenced in HTML onclick)
 * @param {number} n 
 */
function rate(n) {
    updateStars(n);
}

// Add smooth scrolling for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Aesthetic Background Particles
 */
function initParticles() {
    const container = document.createElement('div');
    container.id = 'particles-js';
    document.body.appendChild(container);

    const icons = [
        // Paw Print
        '<path d="M256 160c13.3 0 24-10.7 24-24c0-35.3-28.7-64-64-64c-13.3 0-24 10.7-24 24s10.7 24 24 24c8.8 0 16 7.2 16 16s7.2 16 16 16zM160 256c35.3 0 64-28.7 64-64s-28.7-64-64-64s-64 28.7-64 64s28.7 64 64 64zm192 0c35.3 0 64-28.7 64-64s-28.7-64-64-64s-64 28.7-64 64s28.7 64 64 64zm-96 160c53 0 96-43 96-96s-43-96-96-96s-96 43-96 96s43 96 96 96zM96 384c17.7 0 32-14.3 32-32s-14.3-32-32-32s-32 14.3-32 32s14.3 32 32 32zm320 0c17.7 0 32-14.3 32-32s-14.3-32-32-32s-32 14.3-32 32s14.3 32 32 32z"/>',
        // Bone
        '<path d="M464 128c-26.5 0-48 21.5-48 48c0 5 .8 9.8 2.1 14.3L317.9 190.4C294 175.7 266 168 238.1 168c-23.7 0-47.5 5.6-70 16.9L45.9 184.9c1.4-4.5 2.1-9.3 2.1-14.3c0-26.5-21.5-48-48-48S-48 143.5-48 170s21.5 48 48 48c5 0 9.8-.8 14.3-2.1L125 316.1c-1.4 4.5-2.1 9.3-2.1 14.3c0 26.5 21.5 48 48 48s48-21.5 48-48c0-5-.8-9.8-2.1-14.3l100.2-100.2c23.9 14.7 51.9 22.4 79.8 22.4c23.7 0 47.5-5.6 70-16.9l122.2-122.2c-1.4 4.5-2.1 9.3-2.1 14.3c0 26.5 21.5 48 48 48s48-21.5 48-48c0-26.5-21.5-48-48-48z"/>',
        // Dog Face
        '<path d="M256 64C150 64 64 150 64 256s86 192 192 192s192-86 192-192S362 64 256 64zm-80 128c17.7 0 32 14.3 32 32s-14.3 32-32 32s-32-14.3-32-32s14.3-32 32-32zm160 0c17.7 0 32 14.3 32 32s-14.3 32-32 32s-32-14.3-32-32s14.3-32 32-32zM256 384c-35.3 0-64-28.7-64-64h128c0 35.3-28.7 64-64 64z"/>'
    ];

    for (let i = 0; i < 70; i++) { // Increased density to 70
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        const svg = `<svg viewBox="0 0 512 512" width="15" height="15" fill="currentColor">${randomIcon}</svg>`;
        createParticle(container, svg);
    }

    document.addEventListener('mousemove', (e) => {
        const particles = document.querySelectorAll('.particle');
        particles.forEach(p => {
            const speed = p.getAttribute('data-speed');
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;
            p.style.transform = `translateX(${x}px) translateY(${y}px) rotate(${x}deg)`;
        });
    });
}

function createParticle(container, svg) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.innerHTML = svg;
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    // Darker colors for better contrast on beige background
    const colors = ['#5D4037', '#8D6E63', '#FF8C00', '#A1887F'];
    p.style.color = colors[Math.floor(Math.random() * colors.length)];
    p.style.fontSize = (Math.random() * 8 + 10) + 'px'; // Smaller icons: 10-18px
    p.setAttribute('data-speed', Math.random() * 5 + 2);
    container.appendChild(p);

    // Floating animation
    animateParticle(p);
}

function animateParticle(p) {
    const duration = Math.random() * 3000 + 3000;
    const keyframes = [
        { transform: 'translateY(0) rotate(0deg)' },
        { transform: `translateY(-${Math.random() * 50 + 20}px) rotate(${Math.random() * 360}deg)` },
        { transform: 'translateY(0) rotate(0deg)' }
    ];

    p.animate(keyframes, {
        duration: duration,
        iterations: Infinity,
        easing: 'linear'
    });
}
