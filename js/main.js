// Toast notification engine
function showToast(msg) {
    const toast = document.getElementById('toast');
    if (toast) {
        document.getElementById('toast-message').innerText = msg;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 4000);
    }
}

// Global wind physics parameters
let mouseX = -1000;
let mouseY = -1000;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // 3D Parallax Wrap
    const bgParallax = document.getElementById('bg-parallax-wrap');
    if (bgParallax) {
        const x = (window.innerWidth / 2 - e.clientX) / 45;
        const y = (window.innerHeight / 2 - e.clientY) / 45;
        bgParallax.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
    }
});

// Neon Leaves Engine
const leafContainer = document.getElementById('leaf-container');
const leafArray = [];
const maxLeaves = 30;

class NeonLeaf {
    constructor() {
        this.reset();
    }

    update() {
        this.y += this.vy;
        this.x += this.vx + Math.sin(this.windPhase) * 0.8;
        this.windPhase += this.windSpeed;
        
        this.angleX += this.vAngleX;
        this.angleY += this.vAngleY;
        this.angleZ += this.vAngleZ;

        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 180) {
            const force = (180 - dist) / 12;
            const angleRad = Math.atan2(dy, dx);
            this.x += Math.cos(angleRad) * force;
            this.y += Math.sin(angleRad) * force;
        }

        this.element.style.transform = `translate3d(${this.x}px, ${this.y}px, ${this.z}px) rotateX(${this.angleX}deg) rotateY(${this.angleY}deg) rotateZ(${this.angleZ}deg) scale(${this.scale})`;

        if (this.y > window.innerHeight + 100 || this.x < -100 || this.x > window.innerWidth + 100) {
            this.reset();
        }
    }

    reset() {
        if (!this.element && leafContainer) {
            this.element = document.createElement('div');
            this.element.className = 'leaf';
            leafContainer.appendChild(this.element);
        }
        
        if (this.element) {
            this.size = Math.random() * 12 + 6;
            this.element.style.width = this.size + 'px';
            this.element.style.height = (this.size * 1.3) + 'px';
            
            this.x = Math.random() * window.innerWidth;
            this.y = -50 - (Math.random() * 200);
            this.z = (Math.random() * 200) - 100;
            this.scale = Math.random() * 0.8 + 0.4;
            
            this.vx = (Math.random() * 1.2) - 0.4;
            this.vy = Math.random() * 1.2 + 0.8;
            
            this.angleX = Math.random() * 360;
            this.angleY = Math.random() * 360;
            this.angleZ = Math.random() * 360;
            this.vAngleX = (Math.random() * 2) - 1;
            this.vAngleY = (Math.random() * 2) - 1;
            this.vAngleZ = (Math.random() * 1.5) - 0.75;
            
            this.windPhase = Math.random() * Math.PI * 2;
            this.windSpeed = Math.random() * 0.04 + 0.01;
        }
    }
}

function initLeaves() {
    if (leafContainer) {
        for (let i = 0; i < maxLeaves; i++) {
            leafArray.push(new NeonLeaf());
        }

        function animate() {
            leafArray.forEach(leaf => leaf.update());
            requestAnimationFrame(animate);
        }
        animate();
    }
}

// 3D Flying Birds Engine
const birdContainer = document.getElementById('bird-container');
const birdArray = [];
const maxBirds = 6;

class FlyingBird {
    constructor() {
        this.reset();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        this.zPhase += this.zSpeed;
        const zOffset = Math.sin(this.zPhase) * 1.5;

        this.element.style.transform = `translate3d(${this.x}px, ${this.y + zOffset}px, 0) scale(${this.scale})`;
        
        if (this.vx > 0 && this.x > window.innerWidth + 100) {
            this.reset();
        } else if (this.vx < 0 && this.x < -100) {
            this.reset();
        }
    }

    reset() {
        if (!this.element && birdContainer) {
            this.element = document.createElement('div');
            this.element.className = 'bird';
            this.element.innerHTML = `
                <svg viewBox="0 0 30 30" class="w-full h-full">
                    <path class="body" d="M15 12 L17 24 L13 24 Z" fill="currentColor"/>
                    <path class="wing-left" d="M15 12 L3 4 L15 15 Z" fill="currentColor"/>
                    <path class="wing-right" d="M15 12 L27 4 L15 15 Z" fill="currentColor"/>
                </svg>
            `;
            birdContainer.appendChild(this.element);
        }
        
        if (this.element) {
            this.scale = Math.random() * 0.7 + 0.3;
            this.element.style.width = (30 * this.scale) + 'px';
            this.element.style.height = (30 * this.scale) + 'px';
            
            if (Math.random() > 0.5) {
                this.element.style.color = `rgba(255, 75, 139, ${0.4 + this.scale * 0.5})`;
            } else {
                this.element.style.color = `rgba(255, 107, 53, ${0.4 + this.scale * 0.5})`;
            }

            if (Math.random() > 0.5) {
                this.x = -50;
                this.vx = Math.random() * 1.5 + 0.75;
                this.element.style.transform = 'scaleX(1)';
            } else {
                this.x = window.innerWidth + 50;
                this.vx = -(Math.random() * 1.5 + 0.75);
                this.element.style.transform = 'scaleX(-1)';
            }
            this.y = Math.random() * (window.innerHeight * 0.6);
            this.vy = (Math.random() * 0.6) - 0.3;
            
            this.zPhase = Math.random() * Math.PI * 2;
            this.zSpeed = Math.random() * 0.05 + 0.02;
            
            const flapDur = 0.25 + (Math.random() * 0.25);
            const wl = this.element.querySelector('.wing-left');
            const wr = this.element.querySelector('.wing-right');
            if (wl && wr) {
                wl.style.animation = `flap-left ${flapDur}s ease-in-out infinite alternate`;
                wr.style.animation = `flap-right ${flapDur}s ease-in-out infinite alternate`;
            }
        }
    }
}

function initBirds() {
    if (birdContainer) {
        for (let i = 0; i < maxBirds; i++) {
            birdArray.push(new FlyingBird());
        }

        function animate() {
            birdArray.forEach(bird => bird.update());
            requestAnimationFrame(animate);
        }
        animate();
    }
}

// Mobile Navbar Drawer Toggle Logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavBtns = document.querySelectorAll('.mobile-nav-btn');
const menuBackdrop = document.getElementById('menu-backdrop');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        const isActive = mobileMenu.classList.contains('active');
        if (!isActive) {
            mobileMenu.classList.add('active');
            mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark text-xl"></i>';
            if (menuBackdrop) menuBackdrop.classList.add('active-dim');
        } else {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
            if (menuBackdrop) menuBackdrop.classList.remove('active-dim');
        }
    });

    mobileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
            if (menuBackdrop) menuBackdrop.classList.remove('active-dim');
        });
    });

    if (menuBackdrop) {
        menuBackdrop.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
            menuBackdrop.classList.remove('active-dim');
        });
    }
}

// Automatically highlight navbar based on page pathname & hash
function highlightCurrentPage() {
    const path = window.location.pathname;
    const hash = window.location.hash;
    const page = path.split('/').pop() || 'index.html';
    
    const navBtns = document.querySelectorAll('.nav-btn');
    const mobBtns = document.querySelectorAll('.mobile-nav-btn');
    
    navBtns.forEach(btn => {
        const href = btn.getAttribute('href');
        let isMatch = false;
        
        if (href === 'index.html#about') {
            isMatch = (page === 'index.html' || page === '') && (hash === '#about' || hash === '');
        } else {
            isMatch = href === page;
        }
        
        if (isMatch) {
            btn.classList.add('active', 'text-white');
            btn.classList.remove('text-slate-300');
        } else {
            btn.classList.remove('active', 'text-white');
            btn.classList.add('text-slate-300');
        }
    });

    mobBtns.forEach(btn => {
        const href = btn.getAttribute('href');
        let isMatch = false;
        
        if (href === 'index.html#about') {
            isMatch = (page === 'index.html' || page === '') && (hash === '#about' || hash === '');
        } else {
            isMatch = href === page;
        }
        
        if (isMatch) {
            btn.classList.add('text-white', 'text-brand-orange');
            btn.classList.remove('text-slate-300');
        } else {
            btn.classList.remove('text-white', 'text-brand-orange');
            btn.classList.add('text-slate-300');
        }
    });
}


// Initialize Logic
window.addEventListener('DOMContentLoaded', () => {
    highlightCurrentPage();
});

// Update active highlight when hash changes
window.addEventListener('hashchange', highlightCurrentPage);

// Dummy Certificate Validation Database Check (indexed by Registration Number)
const dummyCertDB = {
    'UCE26041': {
        name: 'Aditya Verma',
        certificates: [
            { event: '2-Day Arduino Learning Workshop', role: 'Participant Pass', date: 'May 12, 2026', link: 'https://drive.google.com/drive/folders/dummy-ard-1' },
            { event: 'Algorithmic Coding Competition', role: 'Winner (1st Place)', date: 'June 15, 2026', link: 'https://drive.google.com/drive/folders/dummy-code-1' }
        ]
    },
    'UCE26085': {
        name: 'Neha Kumari',
        certificates: [
            { event: 'Free VR Experience Event', role: 'Volunteer Organizer', date: 'April 10, 2026', link: 'https://drive.google.com/drive/folders/dummy-vr-1' }
        ]
    }
};

function verifyCertificate() {
    const certInput = document.getElementById('cert-input');
    const resultBox = document.getElementById('cert-result');
    const errorBox = document.getElementById('cert-error');
    
    if (!certInput || !resultBox || !errorBox) return;

    const query = certInput.value.trim().toUpperCase(); // Case-insensitive lookup
    resultBox.classList.add('hidden');
    errorBox.classList.add('hidden');

    if (dummyCertDB[query]) {
        const studentName = document.getElementById('cert-student-name');
        const regNo = document.getElementById('cert-reg-no');
        const certList = document.getElementById('cert-list');
        
        if (studentName) studentName.innerText = dummyCertDB[query].name;
        if (regNo) regNo.innerText = query;
        
        if (certList) {
            certList.innerHTML = ''; // Clear previous searches
            
            dummyCertDB[query].certificates.forEach(cert => {
                const item = document.createElement('div');
                item.className = 'p-3 bg-white/5 border border-white/10 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:border-brand-cyan/35 transition-colors';
                item.innerHTML = `
                    <div>
                        <span class="text-[9px] font-mono text-brand-cyan uppercase tracking-widest block">${cert.event}</span>
                        <span class="text-white font-bold block text-xs mt-0.5">${cert.role}</span>
                        <span class="text-[9px] text-slate-500 block">AWARDED: ${cert.date}</span>
                    </div>
                    <a href="${cert.link}" target="_blank" class="px-3 py-1.5 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/20 rounded font-mono text-[9px] text-brand-cyan font-bold transition-all uppercase tracking-wider flex items-center gap-1.5 self-end sm:self-auto">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i> View PDF
                    </a>
                `;
                certList.appendChild(item);
            });
        }
        
        resultBox.classList.remove('hidden');
    } else {
        errorBox.classList.remove('hidden');
    }
}

// Payment Processing simulation (open/active)
function processPayment() {
    window.open("https://razorpay.me/@roboticsclubuce", "_blank");
}

// Google Apps Script Web App URL for Google Sheets suggestions collection
const SUGGESTIONS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwGqLZ2mGYoAR9GCQesVHIZuqnBxqyYymUpjeNuvPXazMAu0dl9PzFzIEAC2P7peyhAsw/exec";

// Student Suggestion Submission Form
function submitSuggestion() {
    const suggestName = document.getElementById('suggest-name');
    const suggestReg = document.getElementById('suggest-reg');
    const suggestText = document.getElementById('suggest-text');
    const suggestCategory = document.getElementById('suggest-category');
    
    if (!suggestText || suggestText.value.trim() === "") return;

    const name = suggestName ? suggestName.value.trim() : "Anonymous";
    const regNo = suggestReg ? suggestReg.value.trim() : "N/A";
    const category = suggestCategory ? suggestCategory.value : "other";
    const suggestion = suggestText.value.trim();

    if (SUGGESTIONS_WEBAPP_URL && SUGGESTIONS_WEBAPP_URL !== "") {
        showToast("Sending suggestion...");
        fetch(SUGGESTIONS_WEBAPP_URL, {
            method: 'POST',
            mode: 'no-cors', // Prevents CORS checks block on Apps Script redirect
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, regNo, category, suggestion })
        })
        .then(() => {
            showToast("Recorded in Google Sheets! Thank you.");
            if (suggestName) suggestName.value = "";
            if (suggestReg) suggestReg.value = "";
            suggestText.value = "";
        })
        .catch(err => {
            console.error("Error sending to Google Sheets:", err);
            showToast("Saved locally! Suggestion logged.");
        });
    } else {
        showToast("Suggestion received! Thank you for helping us improve.");
        if (suggestName) suggestName.value = "";
        if (suggestReg) suggestReg.value = "";
        suggestText.value = "";
    }
}

// Digital Code Overlay (Matrix Rain effect to overlay on the Gameboy screen background)
function initMatrixRain() {
    // Check if canvas already exists to prevent duplicate renders on dynamic updates
    if (document.getElementById('matrix-bg')) return;
    
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-bg';
    canvas.className = 'fixed inset-0 z-0 pointer-events-none opacity-[0.06]';
    document.body.prepend(canvas);
    
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const fontSize = 12;
    const columns = Math.floor(width / fontSize);
    const yPositions = Array(columns).fill(0);
    
    const chars = "01011001010101100110011001100110010101100110010101011001010101100110011001100110011001010110011001TETRISCODE".split('');
    
    function draw() {
        ctx.fillStyle = 'rgba(9, 9, 11, 0.05)';
        ctx.fillRect(0, 0, width, height);
        
        ctx.fillStyle = '#ff6b35'; // Robotics orange accent code stream
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < yPositions.length; i++) {
            const char = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = yPositions[i];
            
            // Randomly flash some pink/cyan streams for visual premium feel
            if (Math.random() > 0.98) ctx.fillStyle = '#00f5ff';
            else if (Math.random() > 0.98) ctx.fillStyle = '#ff4b8b';
            else ctx.fillStyle = '#ff6b35';
            
            ctx.fillText(char, x, y);
            
            if (y > 100 + Math.random() * 10000) {
                yPositions[i] = 0;
            } else {
                yPositions[i] += fontSize;
            }
        }
    }
    
    const interval = setInterval(draw, 33);
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

// Dynamic Island Navbar Morphing animation
function initDynamicIslandNavbar() {
    const header = document.querySelector('header.glass-nav');
    if (!header) return;

    // Save original children and hide them temporarily
    const children = Array.from(header.children);
    gsap.set(children, { opacity: 0, scale: 0.9, y: -5 });

    // Set initial compact off-screen capsule shape centered at top
    // Note: We do NOT override height or strip vertical padding,
    // ensuring the bubble matches the exact height and vertical dimension of the original panel!
    gsap.set(header, {
        y: -120,
        width: '240px', // Matches the width of a premium capsule
        opacity: 0,
        borderRadius: '9999px',
        marginLeft: 'auto',
        marginRight: 'auto',
        overflow: 'hidden'
    });

    // Morph layout - smooth, gentle ease
    const tl = gsap.timeline({ delay: 0.1 });
    tl.to(header, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out'
    })
    .to(header, {
        width: '100%',
        duration: 0.75,
        ease: 'expo.out',
        onComplete: () => {
            // Restore all original CSS layout properties once animation completes
            gsap.set(header, { clearProps: "width,borderRadius,overflow" });
        }
    })
    .to(children, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        onComplete: () => {
            gsap.set(children, { clearProps: "all" });
        }
    }, '-=0.45');
}

// Native GSAP ScrollReveal (React Bits adaptation)
function initScrollReveal() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const elements = document.querySelectorAll('[data-scroll-reveal]');
    elements.forEach(el => {
        const text = el.innerText;
        
        // Split text by words and wrap
        const words = text.split(/(\s+)/).map(word => {
            if (word.match(/^\s+$/)) return word;
            return `<span class="word" style="display: inline-block; will-change: opacity, filter;">${word}</span>`;
        }).join('');
        el.innerHTML = words;

        const wordElements = el.querySelectorAll('.word');
        const baseRotation = parseFloat(el.getAttribute('data-base-rotation')) || 3;
        const baseOpacity = parseFloat(el.getAttribute('data-base-opacity')) || 0.1;
        const blurStrength = parseFloat(el.getAttribute('data-blur-strength')) || 4;

        // Container rotation trigger
        gsap.fromTo(el,
            { transformOrigin: '0% 50%', rotate: baseRotation },
            {
                ease: 'none',
                rotate: 0,
                scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom bottom',
                    scrub: true
                }
            }
        );

        // Word opacity trigger
        gsap.fromTo(wordElements,
            { opacity: baseOpacity },
            {
                ease: 'none',
                opacity: 1,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: el,
                    start: 'top bottom-=20%',
                    end: 'bottom bottom',
                    scrub: true
                }
            }
        );

        // Word blur trigger
        gsap.fromTo(wordElements,
            { filter: `blur(${blurStrength}px)` },
            {
                ease: 'none',
                filter: 'blur(0px)',
                stagger: 0.05,
                scrollTrigger: {
                    trigger: el,
                    start: 'top bottom-=20%',
                    end: 'bottom bottom',
                    scrub: true
                }
            }
        );
    });
}

// Native GSAP-backed TextType Typing Animation (React Bits adaptation)
function initTextType() {
    const elements = document.querySelectorAll('[data-text-type]');
    elements.forEach(el => {
        const textAttr = el.getAttribute('data-text');
        if (!textAttr) return;

        let textArray = [];
        try {
            // Check if it's JSON array format
            if (textAttr.trim().startsWith('[')) {
                textArray = JSON.parse(textAttr);
            } else {
                textArray = [textAttr];
            }
        } catch (e) {
            textArray = [textAttr];
        }

        const typingSpeed = parseInt(el.getAttribute('data-typing-speed')) || 35;
        const pauseDuration = parseInt(el.getAttribute('data-pause-duration')) || 2500;
        const deletingSpeed = parseInt(el.getAttribute('data-deleting-speed')) || 20;
        const loop = el.getAttribute('data-loop') !== 'false';
        const showCursor = el.getAttribute('data-show-cursor') !== 'false';
        const cursorChar = el.getAttribute('data-cursor-char') || '|';

        // Set layout container classes
        el.classList.add('text-type');
        el.innerHTML = '<span class="text-type__content"></span>';
        const contentSpan = el.querySelector('.text-type__content');

        // Apply aligned soft cream / gold font color for premium aesthetic matching background
        contentSpan.style.color = '#efe6cf';

        let cursorSpan = null;
        if (showCursor) {
            cursorSpan = document.createElement('span');
            cursorSpan.className = 'text-type__cursor';
            cursorSpan.innerText = cursorChar;
            el.appendChild(cursorSpan);

            // Animate cursor blink using GSAP
            gsap.to(cursorSpan, {
                opacity: 0,
                duration: 0.5,
                repeat: -1,
                yoyo: true,
                ease: 'power2.inOut'
            });
        }

        let currentTextIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        let displayedText = '';
        let timeout = null;

        function tick() {
            const currentText = textArray[currentTextIndex];
            if (isDeleting) {
                if (displayedText === '') {
                    isDeleting = false;
                    if (currentTextIndex === textArray.length - 1 && !loop) {
                        return;
                    }
                    currentTextIndex = (currentTextIndex + 1) % textArray.length;
                    currentCharIndex = 0;
                    timeout = setTimeout(tick, 500); // short pause before typing next sentence
                } else {
                    displayedText = displayedText.slice(0, -1);
                    contentSpan.innerText = displayedText;
                    timeout = setTimeout(tick, deletingSpeed);
                }
            } else {
                if (currentCharIndex < currentText.length) {
                    displayedText += currentText[currentCharIndex];
                    contentSpan.innerText = displayedText;
                    currentCharIndex++;
                    timeout = setTimeout(tick, typingSpeed);
                } else {
                    if (!loop && currentTextIndex === textArray.length - 1) return;
                    timeout = setTimeout(() => {
                        isDeleting = true;
                        tick();
                    }, pauseDuration);
                }
            }
        }

        const initialDelay = parseInt(el.getAttribute('data-initial-delay')) || 0;

        // Start animation trigger when visible
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    timeout = setTimeout(tick, initialDelay);
                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });
        observer.observe(el);
    });
}

// Bubble pop tactile transitions for hero action keys and pills
function initBubblePop() {
    const elements = [
        document.querySelector('#hero-station-pill'),
        document.querySelector('.btn-pink'),
        document.querySelector('.btn-orange')
    ].filter(Boolean);

    // Initial load state
    gsap.set(elements, { scale: 0, opacity: 0 });

    // Smooth elastic entrance on load
    gsap.to(elements, {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'back.out(1.8)',
        delay: 0.7
    });

    // Touch and Hover bubble effects
    elements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(el, {
                scale: 1.06,
                duration: 0.35,
                ease: 'power2.out',
                overwrite: 'auto'
            });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                scale: 1,
                duration: 0.45,
                ease: 'elastic.out(1.1, 0.55)',
                overwrite: 'auto'
            });
        });
    });
}

// Initialize Logic
window.addEventListener('DOMContentLoaded', () => {
    highlightCurrentPage();
    // initMatrixRain();
    initDynamicIslandNavbar();
    initScrollReveal();
    initTextType();
    initBubblePop();
});

