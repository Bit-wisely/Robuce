function initCountUp() {
    const elements = document.querySelectorAll('[data-count-to]');
    if (elements.length === 0 || typeof gsap === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
                const from = parseInt(el.getAttribute('data-count-from'), 10) || 0;
                const duration = parseFloat(el.getAttribute('data-count-duration')) || 2.0;
                const suffix = el.getAttribute('data-count-suffix') || '';
                const delay = parseFloat(el.getAttribute('data-count-delay')) || 0;

                // Stop observing this element once triggered
                observer.unobserve(el);

                // Run GSAP transition animation
                const obj = { val: from };
                gsap.to(obj, {
                    val: target,
                    duration: duration,
                    delay: delay,
                    ease: "power2.out",
                    onUpdate: () => {
                        el.innerText = Math.floor(obj.val) + suffix;
                    }
                });
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// Support DOM ready trigger check
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCountUp);
} else {
    initCountUp();
}
