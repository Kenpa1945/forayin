document.addEventListener('DOMContentLoaded', () => {
    const envelopeScreen = document.getElementById('envelope-screen');
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const musicIcon = document.querySelector('.music-icon');
    let isMusicPlaying = false;

    // 1. Envelope Opening Logic
    if(envelope) {
        envelope.addEventListener('click', () => {
            // Add open class to trigger CSS animation
            envelope.classList.add('open');

            // Play music
            if(bgMusic) {
                bgMusic.play().then(() => {
                    isMusicPlaying = true;
                    musicBtn.classList.add('playing');
                }).catch(err => console.log("Audio autoplay prevented", err));
            }

            // Wait for envelope animation (flap + letter = ~1.2s), then transition
            setTimeout(() => {
                envelopeScreen.classList.add('hidden-screen');
                mainContent.classList.remove('hidden');
                musicBtn.classList.remove('hidden');
                
                // Allow scrolling again
                document.body.style.overflow = 'auto';
                
                // Trigger main animations manually or let observer handle them
                initScrollObserver();
                
                // Note: The CSS transition on #envelope-screen will fade it out
                setTimeout(() => {
                    envelopeScreen.style.display = 'none';
                }, 1500); // Wait for fade out to complete
            }, 1500);
        });
    }

    // 2. Music Toggle Logic
    if(musicBtn && bgMusic) {
        musicBtn.addEventListener('click', () => {
            if (isMusicPlaying) {
                bgMusic.pause();
                musicBtn.classList.remove('playing');
                musicIcon.textContent = '🔇';
            } else {
                bgMusic.play();
                musicBtn.classList.add('playing');
                musicIcon.textContent = '🎵';
            }
            isMusicPlaying = !isMusicPlaying;
        });
    }

    // Prevent scrolling while on splash screen
    if(envelopeScreen && !envelopeScreen.classList.contains('hidden-screen')) {
        document.body.style.overflow = 'hidden';
    } else {
        initScrollObserver();
    }

    // 3. Intersection Observer for Scroll Animations
    function initScrollObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Optional: unobserve to animate only once
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const scrollElements = document.querySelectorAll('.scroll-animate');
        scrollElements.forEach(el => {
            observer.observe(el);
        });
    }

    // 4. Active Navigation Link Update on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = 'var(--warm-beige)'; // reset
            if (link.getAttribute('href').includes(current)) {
                link.style.color = 'var(--gold-accent)'; // active
            }
        });
    });
});

// 5. Lightbox Functions
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = imageSrc;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden'; // prevent background scrolling
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    // only restore scroll if we are not on splash screen
    const mainContent = document.getElementById('main-content');
    if (mainContent && !mainContent.classList.contains('hidden')) {
        document.body.style.overflow = 'auto'; 
    }
}

// Close lightbox when clicking outside the image
document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target !== document.getElementById('lightbox-img')) {
        closeLightbox();
    }
});

// Close lightbox on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});
