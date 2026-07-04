class MasonryGrid {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.items = options.items || [];
        this.ease = options.ease || 'power3.out';
        this.duration = options.duration !== undefined ? options.duration : 0.6;
        this.stagger = options.stagger !== undefined ? options.stagger : 0.05;
        this.animateFrom = options.animateFrom || 'bottom';
        this.scaleOnHover = options.scaleOnHover !== undefined ? options.scaleOnHover : true;
        this.hoverScale = options.hoverScale !== undefined ? options.hoverScale : 0.95;
        this.blurToFocus = options.blurToFocus !== undefined ? options.blurToFocus : true;
        this.colorShiftOnHover = options.colorShiftOnHover !== undefined ? options.colorShiftOnHover : false;

        this.imagesReady = false;
        this.hasMounted = false;
        this.resizeObserver = null;
        this.width = 0;
        this.columns = 1;

        this.init();
    }

    async init() {
        this.container.classList.add('list-masonry');
        
        // Setup ResizeObserver
        this.resizeObserver = new ResizeObserver(([entry]) => {
            this.width = entry.contentRect.width;
            this.updateColumns();
            if (this.imagesReady) {
                this.render();
            }
        });
        this.resizeObserver.observe(this.container);

        // Preload images
        await this.preloadImages();
        this.imagesReady = true;

        // Render initially
        this.render();

        // Setup Moments gravity void interactive parting effect
        this.setupMomentsInteraction();
    }

    updateColumns() {
        const width = window.innerWidth;
        if (width >= 1500) this.columns = 5;
        else if (width >= 1000) this.columns = 4;
        else if (width >= 600) this.columns = 3;
        else if (width >= 400) this.columns = 2;
        else this.columns = 1;
    }

    preloadImages() {
        const urls = this.items.map(item => item.img);
        return Promise.all(
            urls.map(src => new Promise(resolve => {
                const img = new Image();
                img.src = src;
                img.onload = img.onerror = () => resolve();
            }))
        );
    }

    getInitialPosition(item) {
        let direction = this.animateFrom;
        if (this.animateFrom === 'random') {
            const directions = ['top', 'bottom', 'left', 'right'];
            direction = directions[Math.floor(Math.random() * directions.length)];
        }

        switch (direction) {
            case 'top':
                return { x: item.x, y: -200 };
            case 'bottom':
                return { x: item.x, y: window.innerHeight + 200 };
            case 'left':
                return { x: -200, y: item.y };
            case 'right':
                return { x: window.innerWidth + 200, y: item.y };
            case 'center':
                return {
                    x: this.width / 2 - item.w / 2,
                    y: (this.container.offsetHeight || 300) / 2 - item.h / 2
                };
            default:
                return { x: item.x, y: item.y + 100 };
        }
    }

    calculateGrid() {
        if (!this.width) return [];
        const colHeights = new Array(this.columns).fill(0);
        const columnWidth = this.width / this.columns;

        return this.items.map(item => {
            const col = colHeights.indexOf(Math.min(...colHeights));
            const x = columnWidth * col;
            const baseWidth = 280; // Reference width for image proportions
            const height = (item.height / baseWidth) * columnWidth;
            const y = colHeights[col];
            colHeights[col] += height;
            return { ...item, x, y, w: columnWidth, h: height };
        });
    }

    render() {
        const gridItems = this.calculateGrid();
        
        // Set container height based on column heights
        const colHeights = new Array(this.columns).fill(0);
        gridItems.forEach(item => {
            const col = Math.floor(item.x / item.w);
            colHeights[col] = Math.max(colHeights[col], item.y + item.h);
        });
        const containerHeight = Math.max(...colHeights);
        this.container.style.height = `${containerHeight}px`;

        gridItems.forEach((item, index) => {
            let el = this.container.querySelector(`[data-key="${item.id}"]`);
            
            if (!el) {
                // Create item wrapper
                el = document.createElement('div');
                el.className = 'item-wrapper';
                el.setAttribute('data-key', item.id);
                el.onclick = () => window.open(item.url, '_blank', 'noopener');
                
                // Mouse event listeners
                el.addEventListener('mouseenter', (e) => this.handleMouseEnter(e, item));
                el.addEventListener('mouseleave', (e) => this.handleMouseLeave(e, item));

                // Image element
                const imgEl = document.createElement('div');
                imgEl.className = 'item-img';
                imgEl.style.backgroundImage = `url(${item.img})`;

                if (this.colorShiftOnHover) {
                    const overlay = document.createElement('div');
                    overlay.className = 'color-overlay';
                    overlay.style.position = 'absolute';
                    overlay.style.top = '0';
                    overlay.style.left = '0';
                    overlay.style.width = '100%';
                    overlay.style.height = '100%';
                    overlay.style.background = 'linear-gradient(45deg, rgba(255,0,150,0.5), rgba(0,150,255,0.5))';
                    overlay.style.opacity = '0';
                    overlay.style.pointerEvents = 'none';
                    overlay.style.borderRadius = '10px';
                    imgEl.appendChild(overlay);
                }

                el.appendChild(imgEl);
                this.container.appendChild(el);
            }

            const animationProps = {
                x: item.x,
                y: item.y,
                width: item.w,
                height: item.h
            };

            if (!this.hasMounted) {
                const initialPos = this.getInitialPosition(item);
                const initialState = {
                    opacity: 0,
                    x: initialPos.x,
                    y: initialPos.y,
                    width: item.w,
                    height: item.h
                };

                if (this.blurToFocus) {
                    gsap.set(el, { filter: 'blur(10px)' });
                }

                gsap.fromTo(el, initialState, {
                    opacity: 1,
                    ...animationProps,
                    duration: 0.8,
                    ease: 'power3.out',
                    delay: index * this.stagger,
                    onStart: () => {
                        if (this.blurToFocus) {
                            gsap.to(el, { filter: 'blur(0px)', duration: 0.8 });
                        }
                    }
                });
            } else {
                gsap.to(el, {
                    ...animationProps,
                    duration: this.duration,
                    ease: this.ease,
                    overwrite: 'auto'
                });
            }
        });

        this.hasMounted = true;
    }

    handleMouseEnter(e, item) {
        const el = e.currentTarget;
        if (this.scaleOnHover) {
            gsap.to(el, {
                scale: this.hoverScale,
                duration: 0.3,
                ease: 'power2.out'
            });
        }
        if (this.colorShiftOnHover) {
            const overlay = el.querySelector('.color-overlay');
            if (overlay) {
                gsap.to(overlay, {
                    opacity: 0.3,
                    duration: 0.3
                });
            }
        }
    }

    handleMouseLeave(e, item) {
        const el = e.currentTarget;
        if (this.scaleOnHover) {
            gsap.to(el, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        }
        if (this.colorShiftOnHover) {
            const overlay = el.querySelector('.color-overlay');
            if (overlay) {
                gsap.to(overlay, {
                    opacity: 0,
                    duration: 0.3
                });
            }
        }
    }

    setupMomentsInteraction() {
        this.container.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;

            // Interactive gravity parting values
            const radius = 250;
            const maxPush = 45;

            const gridItems = this.calculateGrid();
            gridItems.forEach((item) => {
                const el = this.container.querySelector(`[data-key="${item.id}"]`);
                if (!el) return;

                const itemX = item.x + item.w / 2;
                const itemY = item.y + item.h / 2;

                const dx = itemX - mx;
                const dy = itemY - my;
                const dist = Math.hypot(dx, dy);

                if (dist < radius) {
                    const factor = 1 - dist / radius;
                    const pushFactor = Math.pow(factor, 1.5);
                    const pushX = (dist > 0 ? (dx / dist) : 0) * maxPush * pushFactor;
                    const pushY = (dist > 0 ? (dy / dist) : 0) * maxPush * pushFactor;

                    gsap.to(el, {
                        x: item.x + pushX,
                        y: item.y + pushY,
                        duration: 0.4,
                        ease: 'power2.out',
                        overwrite: 'auto'
                    });
                } else {
                    gsap.to(el, {
                        x: item.x,
                        y: item.y,
                        duration: 0.6,
                        ease: 'power3.out',
                        overwrite: 'auto'
                    });
                }
            });
        });

        this.container.addEventListener('mouseleave', () => {
            const gridItems = this.calculateGrid();
            gridItems.forEach((item) => {
                const el = this.container.querySelector(`[data-key="${item.id}"]`);
                if (el) {
                    gsap.to(el, {
                        x: item.x,
                        y: item.y,
                        duration: 0.8,
                        ease: 'power3.out',
                        overwrite: 'auto'
                    });
                }
            });
        });
    }

    destroy() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
    }
}

// Auto-initialize when DOM loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById('masonry-container') && typeof masonryItems !== 'undefined') {
            new MasonryGrid('masonry-container', {
                items: masonryItems,
                animateFrom: 'bottom',
                blurToFocus: true,
                scaleOnHover: true,
                hoverScale: 0.95
            });
        }
    });
} else {
    if (document.getElementById('masonry-container') && typeof masonryItems !== 'undefined') {
        new MasonryGrid('masonry-container', {
            items: masonryItems,
            animateFrom: 'bottom',
            blurToFocus: true,
            scaleOnHover: true,
            hoverScale: 0.95
        });
    }
}
