document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------
    // Curtain Intro Animation Sequence
    // --------------------------------------------------------
    // --------------------------------------------------------
    // Curtain Intro Animation Sequence (Paper Tear)
    // --------------------------------------------------------
    const introOverlay = document.getElementById('intro-overlay');

    if (introOverlay) {
        document.body.classList.add('no-scroll');

        // Start animation after a brief moment
        setTimeout(() => {
            document.body.classList.add('start-intro');
        }, 100);

        // Remove overlay from DOM after animation completes
        setTimeout(() => {
            introOverlay.remove();
            document.body.classList.remove('no-scroll');
        }, 2200); // 0.1s delay + 0.5s anim delay + 1.5s duration + buffer
    }

    // Create Lightbox Elements
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';

    const lightboxImg = document.createElement('img');
    lightboxImg.className = 'lightbox-img';

    const closeBtn = document.createElement('span');
    closeBtn.className = 'lightbox-close';
    closeBtn.innerHTML = '&times;';

    lightbox.appendChild(lightboxImg);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);

    // Select all images intended for the lightbox
    // Targeting images in hero, gallery, and projects
    const images = document.querySelectorAll('.hero-visual img, .gallery-item img, .project-visual img');

    images.forEach(img => {
        img.style.cursor = 'zoom-in'; // Visual input
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    // Close Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // --------------------------------------------------------
    // Scroll Animation Observer
    // --------------------------------------------------------
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
});
