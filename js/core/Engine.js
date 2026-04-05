/**
 * @file Engine.js
 * @description Phase 4 & 12: State Management & Scrollytelling with God Mode support.
 */

export class ScrollyTellingEngine {
    constructor() {
        this.state = new Proxy({
            scrollTarget: 0,
            scrollCurrent: 0,
            scrollVelocity: 0,
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight,
            progress: 0,
            godMode: false,
            gyroActive: false, // Epoch II Hardware
            timeScale: 1.0  
        }, {
            set: (target, property, value) => {
                target[property] = value;
                if (property === 'scrollCurrent') this._syncCSSVariables();
                
                // Ensure coordinate display updates even when God Mode overrides progress directly
                if (property === 'progress' && this.DOM.coordDisplay) {
                    this.DOM.coordDisplay.innerText = `Z-Depth: ${value.toFixed(4)}`;
                }
                return true;
            }
        });

        this.DOM = {
            html: document.documentElement,
            track: document.getElementById('scroll-track'),
            coordDisplay: document.getElementById('coord-display')
        };

        this.config = {
            lerpEase: 0.08, 
            maxScroll: 0
        };

        this._bindEvents();
        this._initResizeObserver();
        this._renderLoop();
    }

    _bindEvents() {
        window.addEventListener('scroll', () => {
            this.state.scrollTarget = window.scrollY;
        }, { passive: true });
    }

    _initResizeObserver() {
        const resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                this.state.viewportWidth = entry.contentRect.width;
                this.state.viewportHeight = entry.contentRect.height;
                this.config.maxScroll = this.DOM.track.offsetHeight - this.state.viewportHeight;
            }
        });
        resizeObserver.observe(document.body);
    }

    _syncCSSVariables() {
        this.DOM.html.style.setProperty('--scroll-y', this.state.scrollCurrent);
        this.DOM.html.style.setProperty('--scroll-velocity', this.state.scrollVelocity);
    }

    _mathLerp(start, end, factor) {
        return (1 - factor) * start + factor * end;
    }

    _renderLoop() {
        const render = () => {
            const previousScroll = this.state.scrollCurrent;
            let nextScroll = this.mathLerp(previousScroll, this.state.scrollTarget, this.config.lerpEase);
            
            if (Math.abs(this.state.scrollTarget - nextScroll) < 0.01) {
                nextScroll = this.state.scrollTarget;
            }

            this.state.scrollVelocity = nextScroll - previousScroll;
            this.state.scrollCurrent = nextScroll;
            
            // Level 58: If God Mode is ACTIVE, prevent scroll wheel from overwriting the Proxy progress
            if (!this.state.godMode) {
                if (this.config.maxScroll > 0) {
                    this.state.progress = this.state.scrollCurrent / this.config.maxScroll;
                }
            }

            requestAnimationFrame(render);
        };
        requestAnimationFrame(render);
    }

    mathLerp(start, end, factor) {
        return this._mathLerp(start, end, factor);
    }
}

