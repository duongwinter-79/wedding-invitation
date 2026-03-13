// Initialize everything when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 0. Shared Elements & State
    // ==========================================
    const musicControl = document.getElementById('musicControl');
    const bgMusic = document.getElementById('bgMusic');
    let isPlaying = false;

    // ==========================================
    // 1. Opening Curtain Logic
    // ==========================================
    const triggerCurtain = () => {
        document.body.classList.add('curtain-loaded');
    };

    const openBtn = document.getElementById('openInvite');
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            window.scrollTo(0, 0);
            triggerCurtain();
            // Start music immediately on user click to bypass autoplay restrictions
            if (bgMusic) {
                bgMusic.play().then(() => {
                    isPlaying = true;
                    if (musicControl) musicControl.classList.add('playing');
                }).catch(err => console.log("Audio play failed:", err));
            }
        });
    }

    // Ensure curtain opens even if fonts/images take too long
    // window.addEventListener('load', triggerCurtain); // Disabled for user-initiated flow

    // ==========================================
    // 3. Canvas Particle Engine (Themed: Hearts)
    // ==========================================
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const particleCount = 40;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 8 + 4,
                speedY: Math.random() * 0.8 + 0.5,
                speedX: Math.random() * 0.5 - 0.25,
                opacity: Math.random() * 0.4 + 0.2,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02
            });
        }

        function drawHeart(ctx, x, y, size, color) {
            ctx.save();
            ctx.translate(x, y);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
            ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.restore();
        }

        function renderParticles() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.rotation += p.rotationSpeed;

                if (p.y > height + 20) {
                    p.y = -20;
                    p.x = Math.random() * width;
                }

                // Updated: Use Dark Red for theme
                const color = `rgba(139, 0, 0, ${p.opacity})`;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);

                // Drawing hearts
                ctx.beginPath();
                const s = p.size;
                ctx.moveTo(0, s * 0.3);
                ctx.bezierCurveTo(0, s * 0.3, -s * 0.1, 0, -s * 0.5, 0);
                ctx.bezierCurveTo(-s * 1.1, 0, -s * 1.1, s * 0.8, -s * 1.1, s * 0.8);
                ctx.bezierCurveTo(-s * 1.1, s * 1.3, -s * 0.6, s * 1.9, 0, s * 2.5);
                ctx.bezierCurveTo(s * 0.6, s * 1.9, s * 1.1, s * 1.3, s * 1.1, s * 0.8);
                ctx.bezierCurveTo(s * 1.1, s * 0.8, s * 1.1, 0, s * 0.5, 0);
                ctx.bezierCurveTo(s * 0.2, 0, 0, s * 0.3, 0, s * 0.3);
                ctx.fillStyle = color;
                ctx.fill();

                ctx.restore();
            });

            requestAnimationFrame(renderParticles);
        }

        renderParticles();
    }

    // ==========================================
    // 4. Gift Section: QR Modal Logic
    // ==========================================
    const giftBtn = document.getElementById('giftBtn');
    const qrModal = document.getElementById('qrModal');
    const qrClose = document.getElementById('qrClose');

    if (giftBtn && qrModal) {
        giftBtn.addEventListener('click', () => {
            qrModal.classList.add('active');
        });

        qrClose.addEventListener('click', () => {
            qrModal.classList.remove('active');
        });

        // Close on outside click
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                qrModal.classList.remove('active');
            }
        });
    }
    // ==========================================
    // 4. Music Controller
    // ==========================================
    if (musicControl && bgMusic) {
        const toggleMusic = () => {
            if (isPlaying) {
                bgMusic.pause();
                musicControl.classList.remove('playing');
            } else {
                bgMusic.play().catch(err => console.log("Autoplay blocked:", err));
                musicControl.classList.add('playing');
            }
            isPlaying = !isPlaying;
        };

        musicControl.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent document click from triggering
            toggleMusic();
        });
    }

    // ==========================================
    // 5. Album of Love: Slideshow Logic
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const thumbs = document.querySelectorAll('.thumb');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    let autoPlayTimer;

    const showSlide = (index) => {
        if (!slides.length) return;
        // Remove active class from all
        slides.forEach(s => s.classList.remove('active'));
        thumbs.forEach(t => t.classList.remove('active'));

        // Add to current
        slides[index].classList.add('active');
        thumbs[index].classList.add('active');
        currentIndex = index;
    };

    const nextSlide = () => {
        if (!slides.length) return;
        let next = (currentIndex + 1) % slides.length;
        showSlide(next);
    };

    const prevSlide = () => {
        if (!slides.length) return;
        let prev = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(prev);
    };

    if (slides.length > 0) {
        // Event Listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });
        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });

        thumbs.forEach((thumb, i) => {
            thumb.addEventListener('click', () => {
                showSlide(i);
                resetTimer();
            });
        });

        // Auto play
        const startTimer = () => {
            autoPlayTimer = setInterval(nextSlide, 5000);
        };

        const resetTimer = () => {
            clearInterval(autoPlayTimer);
            startTimer();
        };

        startTimer();
    }

    // ==========================================
    // 6. Scroll Reveal Animation (Intersection Observer)
    // ==========================================
    const faders = document.querySelectorAll('.reveal');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => appearOnScroll.observe(fader));
});

