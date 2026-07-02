// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Back to top button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });
}

// Form submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending... ✨';
        submitBtn.disabled = true;
        
        // Simulate sending (replace with actual form submission)
        setTimeout(() => {
            submitBtn.textContent = 'Sent! 🎉';
            submitBtn.style.background = 'linear-gradient(135deg, #2ECC71, #27AE60)';
            
            // CONFETTI CELEBRATION!
            createConfetti();
            
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 1500);
    });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
const animateElements = document.querySelectorAll('.project-card, .skill-card, .contact-method');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add sparkle effect on hover for buttons
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mouseenter', function(e) {
        createSparkles(e.clientX, e.clientY);
    });
});

function createSparkles(x, y) {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: fixed;
                left: ${x + (Math.random() - 0.5) * 50}px;
                top: ${y + (Math.random() - 0.5) * 50}px;
                width: 10px;
                height: 10px;
                background: linear-gradient(135deg, #FFD166, #FF6B9D);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: sparkleAnimation 0.6s ease-out forwards;
            `;
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 600);
        }, i * 100);
    }
}

// Add CSS for sparkle animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes sparkleAnimation {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Character image animation on load
window.addEventListener('load', () => {
    const characterImg = document.querySelector('.character-img');
    if (characterImg) {
        characterImg.style.opacity = '0';
        characterImg.style.transform = 'scale(0.8) rotate(-10deg)';
        
        setTimeout(() => {
            characterImg.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            characterImg.style.opacity = '1';
            characterImg.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
});

// Add typing effect to hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const lines = heroTitle.querySelectorAll('.title-line');
    lines.forEach((line, index) => {
        line.style.opacity = '0';
        line.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            line.style.transition = 'all 0.6s ease-out';
            line.style.opacity = '1';
            line.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Skill cards rotation on hover
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const rotation = (Math.random() - 0.5) * 10;
        this.style.transform = `translateY(-5px) rotate(${rotation}deg)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// Console message
console.log('%c👋 Hi there!', 'font-size: 24px; font-weight: bold; color: #4A90E2;');
console.log('%c✨ Thanks for checking out my portfolio!', 'font-size: 16px; color: #FF6B9D;');
console.log('%c💬 Want to work together? Let\'s connect!', 'font-size: 14px; color: #2ECC71;');

//===========================================
// ADVANCED PARTICLE SYSTEM
//===========================================
class ParticleSystem {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9999;
        `;
        document.body.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle(x, y, color) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        
        this.particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: color || `hsl(${Math.random() * 360}, 70%, 60%)`,
            size: Math.random() * 6 + 2
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.1; // Gravity
            particle.life -= 0.01;
            
            if (particle.life > 0) {
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color;
                this.ctx.globalAlpha = particle.life;
                this.ctx.fill();
                this.ctx.globalAlpha = 1;
                return true;
            }
            return false;
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

const particleSystem = new ParticleSystem();

// Create particles on button hover
document.querySelectorAll('.btn, .skill-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', (e) => {
        const rect = e.target.getBoundingClientRect();
        const colors = ['#4A90E2', '#FF6B9D', '#FFD166', '#2ECC71', '#9B59B6'];
        
        for (let i = 0; i < 8; i++) {
            particleSystem.createParticle(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
                colors[Math.floor(Math.random() * colors.length)]
            );
        }
    });
});

// Create particles on click
document.addEventListener('click', (e) => {
    for (let i = 0; i < 12; i++) {
        particleSystem.createParticle(e.clientX, e.clientY);
    }
});

//===========================================
// FLOATING EMOJI CURSOR TRAIL
//===========================================
const emojis = ['✨', '💫', '⭐', '🌟', '💖', '🎨', '🚀'];
let emojiIndex = 0;

document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.1) { // 10% chance
        const emoji = document.createElement('div');
        emoji.textContent = emojis[emojiIndex++ % emojis.length];
        emoji.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: ${Math.random() * 20 + 10}px;
            pointer-events: none;
            z-index: 9998;
            animation: emojiFloat 2s ease-out forwards;
        `;
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 2000);
    }
});

// Add emoji animation
const emojiStyle = document.createElement('style');
emojiStyle.innerHTML = `
    @keyframes emojiFloat {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) rotate(360deg) scale(0.5);
        }
    }
`;
document.head.appendChild(emojiStyle);

//===========================================
// 3D CARD TILT EFFECT
//===========================================
document.querySelectorAll('.project-card, .skill-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `
            translateY(-15px) 
            rotateX(${-rotateX}deg) 
            rotateY(${rotateY}deg) 
            scale(1.02)
        `;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0) scale(1)';
    });
});

//===========================================
// MAGNETIC BUTTON EFFECT
//===========================================
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});


//===========================================
// TEXT REVEAL ON SCROLL
//===========================================
const revealTextElements = document.querySelectorAll('.section-title, .hero-description');
revealTextElements.forEach(text => {
    text.style.opacity = '0';
    text.style.transform = 'translateY(30px)';
});

const textObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

revealTextElements.forEach(text => textObserver.observe(text));

//===========================================
// PARALLAX SCROLL EFFECT
//===========================================
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for shapes
    document.querySelectorAll('.shape').forEach((shape, index) => {
        const speed = (index + 1) * 0.05;
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
    });
    
    // Parallax for character
    const character = document.querySelector('.character-img');
    if (character && scrolled < 800) {
        character.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
    
    lastScrollTop = scrolled;
});

//===========================================
// SMOOTH SECTION ENTRANCE
//===========================================
const allSections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

allSections.forEach(section => {
    if (!section.classList.contains('hero')) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
        sectionObserver.observe(section);
    }
});

//===========================================
// CONFETTI EFFECT ON FORM SUBMIT
//===========================================
function createConfetti() {
    const colors = ['#4A90E2', '#FF6B9D', '#FFD166', '#2ECC71', '#9B59B6'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                transform: translate(-50%, -50%);
                pointer-events: none;
                z-index: 99999;
                animation: confettiFall ${Math.random() * 3 + 2}s ease-out forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

const confettiStyle = document.createElement('style');
confettiStyle.innerHTML = `
    @keyframes confettiFall {
        0% {
            transform: translate(-50%, -50%) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 400 - 200}px, 100vh) rotate(${Math.random() * 720}deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);
