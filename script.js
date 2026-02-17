/* ===================================
   TECH GRADIENT THEME - ENHANCED JS
   Multi-Page Interactive Features
   =================================== */

// ===================================
// LOADING SCREEN - LINEAR
// ===================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const batteryLevel = document.querySelector('.battery-level');
    const percentageText = document.querySelector('.loading-percentage');

    if (batteryLevel && percentageText) {
        let width = 0;
        // FAST CHARGING: 30ms interval
        const interval = setInterval(() => {
            // Randomly charge between 1% and 5% per tick
            width += Math.random() * 4 + 1;
            if (width > 100) width = 100;

            batteryLevel.style.width = width + '%';
            percentageText.textContent = Math.floor(width) + '%';

            // Color change effect as it fills (Optional: keep simple green for now)

            if (width >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                }, 300); // Shorter fade out delay
            }
        }, 30);
    } else {
        // Fallback if elements not found
        setTimeout(() => {
            if (loadingScreen) loadingScreen.classList.add('hidden');
        }, 1000);
    }

    // Failsafe: Force hide loader after 5 seconds to prevent getting stuck
    setTimeout(() => {
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
        }
    }, 5000);
});

// ===================================
// PARTICLES ANIMATION
// ===================================
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';

        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        container.appendChild(particle);
    }
}

createParticles();

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.remove('py-3', 'bg-darker/70');
        navbar.classList.add('py-2', 'bg-darker/90', 'shadow-lg', 'border-accent/20');
    } else {
        navbar.classList.add('py-3', 'bg-darker/70');
        navbar.classList.remove('py-2', 'bg-darker/90', 'shadow-lg', 'border-accent/20');
    }

    lastScroll = currentScroll;
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');

        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
        }
        if (mobileMenuBtn) {
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // Only handle pure anchor links (not cross-page anchor links like index.html#contact)
        if (href !== '#' && !href.includes('.html')) {
            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Observe all elements with fade-in-up class
document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});

// ===================================
// COUNTER ANIMATION FOR STATS
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        element.textContent = Math.floor(current) + '+';
    }, 16);
}

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const statNumbers = entry.target.querySelectorAll('.cyber-stat-number');

            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
        }
    });
}, { threshold: 0.5 });

const statsContainers = document.querySelectorAll('.stats-section');
statsContainers.forEach(container => {
    statsObserver.observe(container);
});

// ===================================
// PROJECT FILTERING (PROJECTS PAGE)
// ===================================
const filterTabs = document.querySelectorAll('.cyber-tab');
const projectCards = document.querySelectorAll('.cyber-project-card');

if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===================================
// TESTIMONIALS SLIDER
// ===================================
const testimonials = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prev-testimonial');
const nextBtn = document.getElementById('next-testimonial');
const indicators = document.querySelectorAll('.indicator');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        if (i === index) {
            testimonial.classList.add('active');
        }
    });

    indicators.forEach((indicator, i) => {
        indicator.classList.remove('active');
        if (i === index) {
            indicator.classList.add('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

if (nextBtn) {
    nextBtn.addEventListener('click', nextTestimonial);
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
}

// Auto slide testimonials
let testimonialInterval;
if (testimonials.length > 0) {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

// Pause auto slide on hover
const testimonialsWrapper = document.querySelector('.testimonials-wrapper');
if (testimonialsWrapper) {
    testimonialsWrapper.addEventListener('mouseenter', () => {
        clearInterval(testimonialInterval);
    });

    testimonialsWrapper.addEventListener('mouseleave', () => {
        testimonialInterval = setInterval(nextTestimonial, 5000);
    });
}

// Click indicators
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
    });
});



// ===================================
// SCROLL TO TOP BUTTON
// ===================================
const scrollTopBtn = document.getElementById('scroll-top');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// FORM INPUT ANIMATIONS
// ===================================
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function () {
        if (this.value === '') {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ===================================
// PARALLAX EFFECT
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    parallaxElements.forEach(element => {
        const speed = element.getAttribute('data-speed') || 0.5;
        const initialY = element.getAttribute('data-initial-y') || 0;

        // Calculate the new Y position
        // We subtract the scrolled amount multiplied by speed to create the parallax effect
        // A speed of 0 means no movement (fixed relative to viewport, but we want relative to content)
        // A speed of 1 means it moves with the scroll (normal behavior)
        // A speed < 1 means it moves slower than scroll (appears further away)
        // A speed > 1 means it moves faster than scroll (appears closer)
        // However, for standard parallax background feel, we usually want updated transform

        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ===================================
// PAGE TRANSITION EFFECT
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth opacity transition to body
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// ACTIVE PAGE INDICATOR
// ===================================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split('#')[0]; // Remove hash for comparison
    const currentPageName = currentPage === '' ? 'index.html' : currentPage;

    if (linkPage === currentPageName || (linkPage === 'index.html' && currentPageName === '')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// ===================================
// SMOOTH PAGE TRANSITIONS
// ===================================
document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Don't apply transition for external links
        if (href.startsWith('http')) return;

        e.preventDefault();

        // Fade out
        document.body.style.opacity = '0';

        // Navigate after fade
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    });
});

// ===================================
// TEAM SOCIAL LINKS ANIMATION
// ===================================
const teamCards = document.querySelectorAll('.team-card');

teamCards.forEach(card => {
    const socialLinks = card.querySelectorAll('.team-social a');

    card.addEventListener('mouseenter', () => {
        socialLinks.forEach((link, index) => {
            setTimeout(() => {
                link.style.transform = 'scale(1) translateY(0)';
                link.style.opacity = '1';
            }, index * 50);
        });
    });

    card.addEventListener('mouseleave', () => {
        socialLinks.forEach(link => {
            link.style.transform = 'scale(0.8) translateY(10px)';
            link.style.opacity = '0';
        });
    });
});

// Initialize social links hidden state
document.querySelectorAll('.team-social a').forEach(link => {
    link.style.transform = 'scale(0.8) translateY(10px)';
    link.style.opacity = '0';
    link.style.transition = 'all 0.3s ease';
});

// ===================================
// SERVICE CARD 3D TILT EFFECT
// ===================================
const serviceCards = document.querySelectorAll('.service-card-enhanced');

serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===================================
// LAZY LOADING IMAGES
// ===================================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function () {
        const context = this;
        const args = arguments;
        const later = function () {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// ===================================
// CONSOLE BRANDING
// ===================================
console.log('%c🚀 Ercode Digital', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #00ff88 0%, #00ccff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
console.log('%cWebsite built with ❤️ using HTML, Tailwind CSS, and JavaScript', 'font-size: 14px; color: #00ff88;');
console.log('%cMulti-page · Responsive · Animated', 'font-size: 12px; color: #888;');

// ===================================
// INITIALIZE
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Ercode Digital - All systems ready!');
});

// ===================================
// PROJECT IMAGE CAROUSEL (ENHANCED)
// ===================================
const carouselContainers = document.querySelectorAll('.carousel-container');

carouselContainers.forEach(container => {
    const images = container.querySelectorAll('.carousel-img');
    const prevBtn = container.querySelector('.carousel-prev');
    const nextBtn = container.querySelector('.carousel-next');
    const dotsContainer = container.querySelector('.carousel-dots');

    if (images.length < 2) return;

    // Initialize Dots
    if (dotsContainer) {
        images.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${index === 0 ? 'bg-accent w-6' : 'bg-white/50 hover:bg-white'}`;
            dot.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent container click
                updateCarousel(index);
            });
            dotsContainer.appendChild(dot);
        });
    }

    // Function to update carousel
    function updateCarousel(newIndex) {
        // Update images
        images.forEach((img, index) => {
            if (index === newIndex) {
                img.style.opacity = '1';
                img.style.zIndex = '10';
            } else {
                img.style.opacity = '0';
                img.style.zIndex = '0';
            }
        });

        // Update dots
        if (dotsContainer) {
            const dots = dotsContainer.children;
            Array.from(dots).forEach((dot, index) => {
                if (index === newIndex) {
                    dot.className = 'w-6 h-2 rounded-full cursor-pointer transition-all duration-300 bg-accent';
                } else {
                    dot.className = 'w-2 h-2 rounded-full cursor-pointer transition-all duration-300 bg-white/50 hover:bg-white';
                }
            });
        }

        // Update current index
        container.setAttribute('data-current-index', newIndex);
    }

    // Event Listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let currentIndex = parseInt(container.getAttribute('data-current-index') || '0');
            let nextIndex = (currentIndex - 1 + images.length) % images.length;
            updateCarousel(nextIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let currentIndex = parseInt(container.getAttribute('data-current-index') || '0');
            let nextIndex = (currentIndex + 1) % images.length;
            updateCarousel(nextIndex);
        });
    }
});

// ===================================
// THREE.JS 3D BACKGROUND
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('canvas-3d');

    if (container && typeof THREE !== 'undefined') {
        // Scene setup
        const scene = new THREE.Scene();

        // Camera setup
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 1; // Move camera closer for warp effect

        // Renderer setup
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Lighting
        const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
        hemiLight.position.set(0, 20, 0);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(0xffffff);
        dirLight.position.set(0, 20, 10);
        scene.add(dirLight);

        // Starfield Particles
        const starsGeometry = new THREE.BufferGeometry();
        const starsCount = 4000;
        const posArray = new Float32Array(starsCount * 3);

        for (let i = 0; i < starsCount * 3; i += 3) {
            // Random positions in a large volume
            posArray[i] = (Math.random() - 0.5) * 600;     // x
            posArray[i + 1] = (Math.random() - 0.5) * 600;   // y
            posArray[i + 2] = (Math.random() - 0.5) * 600;   // z
        }

        starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const starsMaterial = new THREE.PointsMaterial({
            size: 0.2,
            color: 0x10B981, // Emerald Green (Fintech)
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        const starField = new THREE.Points(starsGeometry, starsMaterial);
        scene.add(starField);

        // 3D Model Loader
        let mixer;
        const clock = new THREE.Clock();

        if (typeof THREE.GLTFLoader !== 'undefined') {
            const loader = new THREE.GLTFLoader();
            loader.load('https://threejs.org/examples/models/gltf/Soldier.glb', function (gltf) {
                const model = gltf.scene;

                // Scale and Position
                // Adjusted positions to fit the visual hierarchy
                if (window.innerWidth < 768) {
                    model.scale.set(1.5, 1.5, 1.5);
                    model.position.set(0, -2, -2); // Center on mobile
                } else {
                    model.scale.set(2, 2, 2);
                    model.position.set(2, -2.5, 0); // Right side on desktop
                }

                model.traverse(function (object) {
                    if (object.isMesh) object.castShadow = true;
                });

                scene.add(model);

                // Animation
                const animations = gltf.animations;
                if (animations && animations.length) {
                    mixer = new THREE.AnimationMixer(model);
                    // 'Walk' is usually index 1 or 3 in this model, let's find it or use the first one
                    // The Soldier.glb usually has index 1 as Walk. Let's try to find it by name or use index 1.
                    // Dictionary: 0: Idle, 1: Run, 2: TPose, 3: Walk
                    const clip = THREE.AnimationClip.findByName(animations, 'Walk');
                    const action = mixer.clipAction(clip || animations[1]); // Fallback to Run/Walk index
                    action.play();
                }

            }, undefined, function (e) {
                console.error('An error happened loading the model:', e);
            });
        }

        // Animation Loop
        function animate() {
            requestAnimationFrame(animate);

            const delta = clock.getDelta();
            if (mixer) mixer.update(delta);

            // Move stars towards camera
            const positions = starsGeometry.attributes.position.array;

            for (let i = 2; i < starsCount * 3; i += 3) {
                // Move Z position
                positions[i] += 2; // Speed of warp

                // Reset star if it passes the camera (z > 100)
                if (positions[i] > 100) {
                    positions[i] = -400; // Send back to far distance

                    // Randomize X and Y again for variety
                    positions[i - 2] = (Math.random() - 0.5) * 600;
                    positions[i - 1] = (Math.random() - 0.5) * 600;
                }
            }

            starsGeometry.attributes.position.needsUpdate = true;

            // Slight rotation for dynamic feel
            starField.rotation.z += 0.0002;

            renderer.render(scene, camera);
        }

        animate();

        // Handle Resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    } else {
        console.warn('Three.js container not found or Three.js library not loaded.');
    }
});
