class FadingVideo {
    constructor(videoElement, src) {
        this.video = videoElement;
        this.src = src;
        this.fadeRafId = null;
        this.fadingOut = false;
        this.fadeMs = 500;
        this.fadeOutLead = 0.55;

        // Initialize element
        this.video.style.opacity = '0';
        this.video.muted = true;
        this.video.playsInline = true;
        this.video.preload = "auto";
        this.video.src = this.src;

        // Setup event listeners
        this.onLoadedData = this.onLoadedData.bind(this);
        this.onTimeUpdate = this.onTimeUpdate.bind(this);
        this.onEnded = this.onEnded.bind(this);

        this.video.addEventListener('loadeddata', this.onLoadedData);
        this.video.addEventListener('timeupdate', this.onTimeUpdate);
        this.video.addEventListener('ended', this.onEnded);
    }

    fadeTo(targetOpacity, duration) {
        if (this.fadeRafId) {
            cancelAnimationFrame(this.fadeRafId);
        }

        const startOpacity = parseFloat(this.video.style.opacity) || 0;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = startOpacity + (targetOpacity - startOpacity) * progress;
            this.video.style.opacity = current.toString();

            if (progress < 1) {
                this.fadeRafId = requestAnimationFrame(animate);
            } else {
                this.fadeRafId = null;
            }
        };

        this.fadeRafId = requestAnimationFrame(animate);
    }

    onLoadedData() {
        this.video.style.opacity = '0';
        this.video.play().catch(e => console.log("Play interrupted:", e));
        this.fadeTo(1, this.fadeMs);
    }

    onTimeUpdate() {
        const duration = this.video.duration;
        const currentTime = this.video.currentTime;

        if (duration && !this.fadingOut && (duration - currentTime <= this.fadeOutLead) && (duration - currentTime > 0)) {
            this.fadingOut = true;
            this.fadeTo(0, this.fadeMs);
        }
    }

    onEnded() {
        this.video.style.opacity = '0';
        setTimeout(() => {
            this.video.currentTime = 0;
            this.video.play().catch(e => console.log("Play interrupted:", e));
            this.fadingOut = false;
            this.fadeTo(1, this.fadeMs);
        }, 100);
    }

    destroy() {
        if (this.fadeRafId) {
            cancelAnimationFrame(this.fadeRafId);
        }
        this.video.removeEventListener('loadeddata', this.onLoadedData);
        this.video.removeEventListener('timeupdate', this.onTimeUpdate);
        this.video.removeEventListener('ended', this.onEnded);
    }
}

// Global crossfader logic
document.addEventListener('DOMContentLoaded', () => {
    const heroVidElement = document.getElementById('hero-bg-video');
    const capVidElement = document.getElementById('capabilities-bg-video');

    if (heroVidElement && capVidElement) {
        const heroVideo = new FadingVideo(
            heroVidElement, 
            "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
        );
        const capVideo = new FadingVideo(
            capVidElement,
            "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        );

        // Track active states based on scroll position
        let lastSection = 'hero';
        
        // Initial setup - hide capabilities video, let hero load
        capVidElement.style.opacity = '0';
        capVidElement.style.display = 'none';

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const threshold = window.innerHeight * 0.6; // Scroll past 60% of viewport to trigger fade

            if (scrollY > threshold && lastSection === 'hero') {
                lastSection = 'capabilities';
                // Crossfade to capabilities video
                capVidElement.style.display = 'block';
                heroVideo.fadeTo(0, 500);
                capVideo.fadeTo(1, 500);
                setTimeout(() => {
                    if (lastSection === 'capabilities') {
                        heroVidElement.style.display = 'none';
                    }
                }, 500);
            } else if (scrollY <= threshold && lastSection === 'capabilities') {
                lastSection = 'hero';
                // Crossfade back to hero video
                heroVidElement.style.display = 'block';
                capVideo.fadeTo(0, 500);
                heroVideo.fadeTo(1, 500);
                setTimeout(() => {
                    if (lastSection === 'hero') {
                        capVidElement.style.display = 'none';
                    }
                }, 500);
            }
        });
    }
});
