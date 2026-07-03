function initBlurText() {
    const elements = document.querySelectorAll('[data-blur-text]');
    if (elements.length === 0 || typeof gsap === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.innerText.trim();
                const animateBy = el.getAttribute('data-animate-by') || 'words';
                const direction = el.getAttribute('data-direction') || 'top';
                const delayMs = parseInt(el.getAttribute('data-delay'), 10) || 200;
                const duration = parseFloat(el.getAttribute('data-step-duration')) || 0.35;
                const indexOffset = parseInt(el.getAttribute('data-index-offset'), 10) || 0;

                // Stop observing this element
                observer.unobserve(el);

                // Split text into words or characters
                let segments = [];
                if (animateBy === 'words') {
                    segments = text.split(/\s+/);
                } else {
                    segments = text.split('');
                }

                // Check for gradient classes that cause transparent inheritance issues on nested elements
                const isGradient = el.classList.contains('gradient-text-pink-orange');
                if (isGradient) {
                    el.classList.remove('gradient-text-pink-orange');
                }

                // Re-populate elements container with span elements
                el.innerHTML = '';
                
                // Ensure inline flex or inline block styles are respected
                if (!el.classList.contains('inline') && !el.classList.contains('inline-block')) {
                    el.style.display = 'inline-flex';
                    el.style.flexWrap = 'wrap';
                } else {
                    el.style.display = 'inline-flex';
                }

                const spans = segments.map((seg, index) => {
                    const span = document.createElement('span');
                    span.className = 'inline-block will-change-[transform,filter,opacity]';
                    
                    if (isGradient) {
                        span.classList.add('gradient-text-pink-orange');
                    }
                    
                    // Handle space mapping
                    if (seg === '') {
                        span.innerHTML = '&nbsp;';
                    } else {
                        span.innerText = seg;
                    }

                    el.appendChild(span);

                    // Add trailing non-breaking space if animating by words and not the last word
                    if (animateBy === 'words' && index < segments.length - 1) {
                        const spaceSpan = document.createElement('span');
                        spaceSpan.innerHTML = '&nbsp;';
                        el.appendChild(spaceSpan);
                    }

                    return span;
                });

                // Set initial states
                const yOffset = direction === 'top' ? -35 : 35;
                gsap.set(spans, {
                    filter: 'blur(8px)',
                    opacity: 0,
                    y: yOffset
                });

                // Run GSAP timelines
                spans.forEach((span, index) => {
                    const staggerIndex = index + indexOffset;
                    const tl = gsap.timeline({
                        delay: (staggerIndex * delayMs) / 1000
                    });

                    tl.to(span, {
                        filter: 'blur(4px)',
                        opacity: 0.5,
                        y: direction === 'top' ? 4 : -4,
                        duration: duration * 0.4,
                        ease: "power2.out"
                    }).to(span, {
                        filter: 'blur(0px)',
                        opacity: 1,
                        y: 0,
                        duration: duration * 0.6,
                        ease: "power2.inOut"
                    });
                });
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// Auto-initialize when DOM loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBlurText);
} else {
    initBlurText();
}
