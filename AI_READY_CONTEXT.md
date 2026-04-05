# AI READY CODEBASE
> **LAST SYNC:** 11:13:29
> **TRIGGER:** assets\shaders\terrain.vert

## PROJECT STRUCTURE
``text
├── .vercel
│   ├── project.json
│   └── README.txt
├── api
│   └── portfolio-data.json
├── assets
│   ├── models
│   └── shaders
│       ├── model.frag
│       ├── model.vert
│       ├── terrain.frag
│       └── terrain.vert
├── css
│   └── core.css
├── js
│   ├── core
│   │   ├── CursorManager.js
│   │   ├── Engine.js
│   │   ├── GLBParser.js
│   │   ├── GodMode.js
│   │   ├── Math3D.js
│   │   ├── SpatialAudioManager.js
│   │   ├── UIManager.js
│   │   ├── WebGLMatrix.js
│   │   └── WebGLWorker.js
│   ├── utils
│   │   ├── EventBus.js
│   │   └── Performance.js
│   └── app.js
├── .gitignore
├── index.html
└── service-worker.js
``

## SOURCE CODE
---
### File: index.html
``text
<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>Procedural Terrain Matrix</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    
    <link rel="stylesheet" href="./css/core.css">
</head>
<body>
    
    <div id="lux-cursor" class="lux-cursor"></div>
    <canvas id="webgl-engine" aria-hidden="true"></canvas>

    <main id="universal-ui" class="ui-matrix" aria-live="polite">
        
        <div id="scroll-track" class="scroll-track"></div>

        <section id="ui-overlay" class="ui-overlay">
            
            <header class="luxury-header">
                <h1 class="hero-title" data-split-text>THE STREAM</h1>
                <div class="telemetry-data">
                    <span id="coord-display">Z-Depth: 0.000</span>
                </div>
            </header>

            <article class="data-grid" id="portfolio-data">
                </article>

        </section>
    </main>

    <script type="module" src="./js/app.js"></script>
</body>
</html>


``
---
### File: service-worker.js
``text
/**
 * @file service-worker.js
 * @description Phase 9: Offline Matrix (Cache Bumped for Edge Config JSON)
 */

// Bump version to flush old files and secure new architecture
const CACHE_NAME = 'terrain-matrix-OPTIMIZED-v11'; 
const ASSETS = [
    './',
    './index.html',
    './css/core.css',
    './js/app.js',
    './js/core/Engine.js',
    './js/core/WebGLMatrix.js',
    './js/core/WebGLWorker.js',
    './js/core/Math3D.js',
    './js/core/GLBParser.js',
    './js/core/UIManager.js',
    './js/core/CursorManager.js',
    './js/utils/EventBus.js',
    './js/utils/Performance.js',
    './assets/shaders/terrain.vert',
    './assets/shaders/terrain.frag',
    './assets/shaders/model.vert',
    './assets/shaders/model.frag',    './api/portfolio-data.json' // NEW: Cached API response
];

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Caching Application Matrix v3...');
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('[Service Worker] Flushing obsolete cache matrix:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            const fetchPromise = fetch(event.request).then((networkResponse) => {
                // Ensure query parameters (like ?v=Date.now) don't break strict caching
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        // Strip query string for cache key normalization if needed, but match() usually handles it
                        cache.put(event.request, responseToCache);
                    });
                }
                return networkResponse;
            }).catch(() => {
                return cachedResponse;
            });
            
            return cachedResponse || fetchPromise;
        })
    );
});














``
---
### File: .vercel\project.json
``text
{"projectId":"prj_Uapc7BAKW4TCS1w3sLetZMn2hisc","orgId":"team_6fHHcfmKb8Lg6u4V6JQBikFD","projectName":"terrain"}
``
---
### File: api\portfolio-data.json
``text
[
    { "id": "c1", "triggerId": "trig-1", "thresholdPosition": "15%", "title": "HYDRO-DYNAMICS", "val": "99.8% FLOW", "desc": "Procedural noise vector mapping active." },
    { "id": "c2", "triggerId": "trig-2", "thresholdPosition": "35%", "title": "BRIDGE TELEMETRY", "val": "STRUCTURAL OK", "desc": "Load-bearing geometric matrix stabilized." },
    { "id": "c3", "triggerId": "trig-3", "thresholdPosition": "55%", "title": "CANOPY OCCLUSION", "val": "Z-INDEX 84", "desc": "Spatial depth masking enabled for foliage." },
    { "id": "c4", "triggerId": "trig-4", "thresholdPosition": "75%", "title": "VOLUMETRIC LIGHT", "val": "LUX-MAX 400", "desc": "Raymarching algorithm rendering god-rays." }
]

``
---
### File: css\core.css
``text
/* * Phase 1: High-Performance Typography & Luxury Aesthetics
 * Level 7: Box Model Normalization 
 */
:root {
    /* Level 12: Custom CSS Properties (Live State Bridge) */
    --scroll-y: 0;
    --scroll-velocity: 0;
    --vw: 1vw;
    --vh: 1dvh;
    
    /* Aesthetics */
    --color-text: #FFFFFF;
    --color-glass: rgba(10, 15, 12, 0.4);
    --font-primary: system-ui, -apple-system, sans-serif;
    
    /* Level 11: Safe Area Insets */
    --safe-top: env(safe-area-inset-top, 0px);
    --safe-bottom: env(safe-area-inset-bottom, 0px);
}

*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* Level 20: Text-Rendering Optimization */
html {
    font-size: clamp(16px, 1.2vw + 1rem, 24px);
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overscroll-behavior: none; /* Prevents bounce effect on Mac/iOS */
    background-color: #050505; /* Fallback for WebGL */
}

body {
    font-family: var(--font-primary);
    color: var(--color-text);
    overflow-x: hidden;
    overflow-y: auto;
}

/* --- WebGL Canvas Layer --- */
#webgl-engine {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100dvh;
    z-index: 0;
    pointer-events: none; /* Level 14: Let clicks pass through initially */
}

/* --- UI Matrix Layer --- */
.ui-matrix {
    position: relative;
    width: 100%;
    z-index: 10;
}

/* Level 75: The "Spacer Div" Architecture */
.scroll-track {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 500vh; /* 5 screen lengths of scroll narrative */
    z-index: -1;
    pointer-events: none;
}

/* Level 13: Z-Index Stacking Contexts (Isolation) */
.ui-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100dvh;
    isolation: isolate; 
    pointer-events: none; /* Only children should intercept clicks */
    display: grid;
    grid-template-rows: auto 1fr;
    padding: calc(2rem + var(--safe-top)) 2rem calc(2rem + var(--safe-bottom));
}

.luxury-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    pointer-events: auto;
}

/* Level 19 & 25: Tracking and Text Shadows */
.hero-title {
    font-size: clamp(3rem, 8vw, 8rem);
    font-weight: 300;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    text-shadow: 0 10px 30px rgba(0,0,0,0.8);
    /* Transform bound to JS Proxy state for pure hardware acceleration */
    transform: translate3d(0, calc(var(--scroll-y) * -0.2px), 0);
    will-change: transform; /* Level 39 */
}

.telemetry-data {
    font-family: monospace;
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    opacity: 0.7;
    /* Level 21: Glassmorphism */
    background: var(--color-glass);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 0.5rem 1rem;
    border-radius: 4px;
    border: 1px solid rgba(255,255,255,0.1);
}


/* --- Phase 3/4 Additions: Dynamic Data Grid & FLIP Cards --- */
.scroll-trigger {
    position: absolute;
    width: 100%;
    height: 1px;
    pointer-events: none;
    /* border-top: 1px solid red; Uncomment to debug tripwire geometry */
}

/* Level 5: CSS Grid Architecture */
.data-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    align-content: end;
    width: 100%;
    pointer-events: auto; /* Re-enable clicks for cards */
}

/* Level 21 & 22: Glassmorphism & GPU Accelerated UI */
.portfolio-card {
    background: var(--color-glass);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 8px;
    padding: 1.5rem;
    position: relative;
    overflow: hidden;
    will-change: transform, opacity;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.card-title {
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: rgba(255, 255, 255, 0.6);
}

.card-metric {
    font-family: monospace;
    font-size: 1.8rem;
    font-weight: 300;
    color: #ffffff;
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
}

.card-desc {
    font-size: 0.85rem;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 0.5rem;
}

/* Level 29: Magnetic UI Hover State prep */
.portfolio-card:hover {
    background: rgba(20, 25, 22, 0.6);
    border-top: 1px solid rgba(255, 255, 255, 0.4);
    transform: translateY(-2px) !important;
    transition: all 0.3s ease;
    cursor: pointer;
}


/* --- Phase 6 Additions: Hardware Cursor & Magnetic Physics --- */

/* Disable native cursor globally on pointing devices */
@media (pointer: fine) {
    body, *, *::before, *::after {
        cursor: none !important;
    }
}

/* Level 27: Hardware-Accelerated Cursor */
.lux-cursor {
    position: fixed;
    top: 0; 
    left: 0;
    width: 20px; 
    height: 20px;
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    pointer-events: none; /* Let clicks pass through to UI */
    z-index: 9999;
    transform: translate3d(-50%, -50%, 0);
    /* Level 39: Force GPU allocation */
    will-change: transform, width, height, background-color;
    transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
                height 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
                background-color 0.3s ease,
                border-color 0.3s ease;
}

/* Magnetic Interaction State */
.lux-cursor.is-magnetic {
    width: 60px; 
    height: 60px;
    background-color: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    border-color: rgba(255, 255, 255, 0.1);
}

/* Level 29 prep: Smooth release for magnetic elements */
.card-content {
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    will-change: transform;
}

/* Override fast transition during active JS tracking */
.portfolio-card.is-active .card-content {
    transition: transform 0.05s linear;
}


/* --- Phase 8 Additions: Hardware-Accelerated Variable Morphing --- */

/* Establish transition physics on all elements consuming variables */
html, body, .telemetry-data, .hero-title, .card-title, .card-metric, .card-desc {
    transition: background-color 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                color 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                border-color 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                text-shadow 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Base theme is 'stream' (implied). The 'canopy' theme overwrites memory variables. */
html[data-theme="canopy"] {
    /* Deep forest aesthetics */
    --color-text: #C4E3D4; /* Soft luminescent green */
    --color-glass: rgba(5, 12, 8, 0.85); /* Deep, dense occlusion */
}

/* Shift the hero text shadow to match the darker environment */
html[data-theme="canopy"] .hero-title {
    text-shadow: 0 10px 40px rgba(0, 20, 10, 0.9);
}


/* --- Phase 12 Additions: God Mode Admin Panel --- */
.god-mode-panel {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 340px;
    background: rgba(5, 8, 10, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(0, 255, 204, 0.3);
    border-radius: 8px;
    padding: 1.5rem;
    color: #fff;
    font-family: monospace;
    z-index: 10000;
    box-shadow: 0 20px 50px rgba(0,0,0,0.8);
    transform: translateY(150%) scale(0.9);
    opacity: 0;
    pointer-events: none;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
}

.god-mode-panel.is-visible {
    transform: translateY(0) scale(1);
    opacity: 1;
    pointer-events: auto;
}

.gm-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    padding-bottom: 1rem;
    margin-bottom: 1rem;
}

.gm-header h3 { font-size: 0.9rem; color: #00ffcc; letter-spacing: 1px; }
.gm-status { font-size: 0.7rem; color: #00ffcc; letter-spacing: 1px; }

.gm-control-group { margin-bottom: 1.2rem; }
.gm-label-row { display: flex; justify-content: space-between; align-items: center; }
.gm-control-group label { display: block; font-size: 0.75rem; color: #888; margin-bottom: 0.5rem; letter-spacing: 0.5px; }

.gm-btn {
    background: transparent;
    border: 1px solid #888;
    color: #888;
    padding: 0.3rem 0.8rem;
    font-family: monospace;
    font-size: 0.7rem;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
}

.gm-btn:hover { border-color: #fff; color: #fff; }
.gm-btn.is-active { background: rgba(255, 51, 102, 0.2); border-color: #ff3366; color: #ff3366; }

.gm-slider {
    width: 100%;
    accent-color: #00ffcc;
    cursor: pointer;
    margin-bottom: 0.3rem;
}

.gm-slider:disabled { opacity: 0.3; cursor: not-allowed; }
.gm-val-display { font-size: 0.85rem; color: #fff; text-align: right; }

``
---
### File: js\app.js
``text
/**
 * @file app.js
 * @description Master Bootstrapper (Epoch II Integrated)
 */
import { EventBus } from './utils/EventBus.js';
import { debounce } from './utils/Performance.js';
import { ScrollyTellingEngine } from './core/Engine.js';
import { WebGLMatrix } from './core/WebGLMatrix.js';
import { UIManager } from './core/UIManager.js';
import { CursorManager } from './core/CursorManager.js';
import { GodMode } from './core/GodMode.js'; 
import { SpatialAudioManager } from './core/SpatialAudioManager.js'; // NEW

class App {
    constructor() {
        console.log("[App] Initializing Epoch II: Universal Matrix...");
        this._initServiceWorker();
        
        this.engine = new ScrollyTellingEngine();
        this._bindGlobalEvents();
        this.init();
    }

    _initServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./service-worker.js', { scope: './' })
                    .catch(error => console.error('[App] SW Registration Failure:', error));
            });
        }
    }

    _bindGlobalEvents() {
        const debouncedResize = debounce(() => { EventBus.emit('system:resize'); }, 200);
        window.addEventListener('resize', debouncedResize, { passive: true });
        window.addEventListener('orientationchange', debouncedResize, { passive: true });

        EventBus.on('theme:update', (themeName) => {
            console.log(`[App] Environmental Shift Detected: ${themeName.toUpperCase()}`);
            document.documentElement.setAttribute('data-theme', themeName);
        });
    }

    async init() {
        try {
            this.webgl = new WebGLMatrix('webgl-engine', this.engine.state);
            await this.webgl.init();
            
            this.ui = new UIManager(this.engine.state);
            await this.ui.init(); 

            this.cursor = new CursorManager();
            this.admin = new GodMode(this.engine.state);
            
            // Initiate Spatial Audio (Waits for first click internally)
            this.audio = new SpatialAudioManager(this.engine.state);

            console.log("[App] All primary matrices fully operational. Sensory Engine ready.");
        } catch (error) {
            console.error("[App] System Failure:", error);
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new App());
} else {
    new App();
}

``
---
### File: js\core\CursorManager.js
``text
/**
 * @file CursorManager.js
 * @description Hardware cursor tracking and EventBus Audio triggers with Element Identity.
 */
import { EventBus } from '../utils/EventBus.js';

export class CursorManager {
    constructor() {
        this.cursor = document.getElementById('lux-cursor');
        if (!this.cursor) return;

        this.pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        this.target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        this.lerpAmt = 0.2; 
        
        this.activeCard = null;
        this.magneticPullForce = 0.15; 

        if (window.matchMedia("(pointer: fine)").matches) {
            this._bindEvents();
            this._renderLoop();
        } else {
            this.cursor.style.display = 'none';
        }
    }

    _bindEvents() {
        window.addEventListener('mousemove', (e) => {
            this.target.x = e.clientX;
            this.target.y = e.clientY;
            this._calculateMagneticPhysics(e);
        }, { passive: true });
    }

    _calculateMagneticPhysics(e) {
        const hitTarget = e.target.closest('.portfolio-card');

        if (hitTarget) {
            if (this.activeCard !== hitTarget) {
                this.cursor.classList.add('is-magnetic');
                hitTarget.classList.add('is-active');
                this.activeCard = hitTarget;
                
                // CTO UPGRADE: Broadcast the exact ID of the card being hovered
                EventBus.emit('ui:hover', hitTarget.id);
            }

            const rect = hitTarget.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distX = e.clientX - centerX;
            const distY = e.clientY - centerY;

            const content = hitTarget.querySelector('.card-content');
            if (content) {
                content.style.transform = `translate3d(${distX * this.magneticPullForce}px, ${distY * this.magneticPullForce}px, 0)`;
            }
        } else if (this.activeCard) {
            this.cursor.classList.remove('is-magnetic');
            this.activeCard.classList.remove('is-active');
            
            const content = this.activeCard.querySelector('.card-content');
            if (content) content.style.transform = `translate3d(0, 0, 0)`;
            this.activeCard = null;
        }
    }

    _mathLerp(start, end, factor) { return (1 - factor) * start + factor * end; }

    _renderLoop() {
        this.pos.x = this._mathLerp(this.pos.x, this.target.x, this.lerpAmt);
        this.pos.y = this._mathLerp(this.pos.y, this.target.y, this.lerpAmt);
        this.cursor.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0) translate3d(-50%, -50%, 0)`;
        requestAnimationFrame(() => this._renderLoop());
    }
}

``
---
### File: js\core\Engine.js
``text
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


``
---
### File: js\core\GLBParser.js
``text
/**
 * @file GLBParser.js
 * @description Epoch III: Universal recursive scene graph and binary texture parser.
 * (HOTFIX APPLIED: Byte-Length Validation Shield)
 */
import { Math3D } from './Math3D.js';

export class GLBParser {
    static async loadModel(gl, url) {
        console.log(`[GLBParser] Fetching Binary Geometry: ${url}`);
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`[GLBParser] HTTP Error: ${response.status}`);
        }

        const buffer = await response.arrayBuffer();
        
        // CTO FIREWALL: Check if the file is empty or corrupted before reading
        if (buffer.byteLength < 20) {
            throw new Error(`[GLBParser] Asset Corrupted. Buffer size is only ${buffer.byteLength} bytes.`);
        }

        const dataView = new DataView(buffer);

        if (dataView.getUint32(0, true) !== 0x46546C67) {
            throw new Error("[GLBParser] Invalid GLB Magic Number.");
        }

        const jsonLength = dataView.getUint32(12, true);
        const jsonChunk = new Uint8Array(buffer, 20, jsonLength);
        const json = JSON.parse(new TextDecoder().decode(jsonChunk));
        const binOffset = 20 + jsonLength + 8; 

        // 1. Extract and Decode Binary Textures on Background Thread
        const textures = [];
        if (json.images) {
            for (let img of json.images) {
                const view = json.bufferViews[img.bufferView];
                const offset = binOffset + (view.byteOffset || 0);
                const chunk = new Uint8Array(buffer, offset, view.byteLength);
                const blob = new Blob([chunk], { type: img.mimeType });
                const bitmap = await createImageBitmap(blob);
                
                const tex = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, tex);
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
                gl.generateMipmap(gl.TEXTURE_2D);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
                textures.push(tex);
            }
        }

        const renderableMeshes = [];

        // 2. Recursive Scene Graph Traversal
        const parseNode = (nodeIdx, parentMatrix) => {
            const node = json.nodes[nodeIdx];
            const localMatrix = Math3D.createMat4();

            if (node.matrix) {
                localMatrix.set(node.matrix);
            } else {
                const t = node.translation || [0,0,0];
                const r = node.rotation || [0,0,0,1];
                const s = node.scale || [1,1,1];
                Math3D.compose(localMatrix, t, r, s);
            }

            const globalMatrix = Math3D.createMat4();
            Math3D.multiply(globalMatrix, parentMatrix, localMatrix);

            if (node.mesh !== undefined) {
                const mesh = json.meshes[node.mesh];
                for (let prim of mesh.primitives) {
                    const meshData = this._buildPrimitive(gl, json, buffer, binOffset, prim, globalMatrix, textures);
                    if (meshData) renderableMeshes.push(meshData);
                }
            }

            if (node.children) {
                for (let childIdx of node.children) parseNode(childIdx, globalMatrix);
            }
        };

        const scene = json.scenes[json.scene || 0];
        const rootMatrix = Math3D.createMat4();
        for (let rootNodeIdx of scene.nodes) parseNode(rootNodeIdx, rootMatrix);

        console.log(`[GLBParser] Universal Parse Complete. Sub-meshes compiled: ${renderableMeshes.length}`);
        return { meshes: renderableMeshes };
    }

    static _buildPrimitive(gl, json, buffer, binOffset, primitive, transformMatrix, textures) {
        const posAccessor = json.accessors[primitive.attributes.POSITION];
        const normAccessor = json.accessors[primitive.attributes.NORMAL];
        const uvAccessor = json.accessors[primitive.attributes.TEXCOORD_0];
        const idxAccessor = json.accessors[primitive.indices];

        if (!posAccessor || !idxAccessor) return null;

        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);

        this._bindBuffer(gl, json, buffer, binOffset, posAccessor, 0, 3);
        if (normAccessor) this._bindBuffer(gl, json, buffer, binOffset, normAccessor, 1, 3);
        if (uvAccessor) this._bindBuffer(gl, json, buffer, binOffset, uvAccessor, 2, 2);

        const idxView = json.bufferViews[idxAccessor.bufferView];
        const idxDataOffset = binOffset + (idxView.byteOffset || 0) + (idxAccessor.byteOffset || 0);
        const ebo = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
        
        let indexType = gl.UNSIGNED_SHORT;
        if (idxAccessor.componentType === 5123) {
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(buffer, idxDataOffset, idxAccessor.count), gl.STATIC_DRAW);
        } else if (idxAccessor.componentType === 5125) {
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(buffer, idxDataOffset, idxAccessor.count), gl.STATIC_DRAW);
            indexType = gl.UNSIGNED_INT;
        }

        gl.bindVertexArray(null);

        let activeTexture = null;
        if (primitive.material !== undefined) {
            const mat = json.materials[primitive.material];
            const texIdx = mat.pbrMetallicRoughness?.baseColorTexture?.index;
            if (texIdx !== undefined) {
                const textureInfo = json.textures[texIdx];
                if (textureInfo && textureInfo.source !== undefined) {
                    activeTexture = textures[textureInfo.source];
                }
            }
        }

        return {
            vao: vao,
            indexCount: idxAccessor.count,
            indexType: indexType,
            transform: transformMatrix,
            texture: activeTexture
        };
    }

    static _bindBuffer(gl, json, buffer, binOffset, accessor, locationIndex, size) {
        const view = json.bufferViews[accessor.bufferView];
        const dataOffset = binOffset + (view.byteOffset || 0) + (accessor.byteOffset || 0);
        const floatArray = new Float32Array(buffer, dataOffset, accessor.count * size);
        
        const vbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, floatArray, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(locationIndex);
        gl.vertexAttribPointer(locationIndex, size, gl.FLOAT, false, 0, 0);
    }
}

``
---
### File: js\core\GodMode.js
``text
/**
 * @file GodMode.js
 * @description Administrative Override Panel with Hardware DeviceOrientation Tracking.
 */
import { EventBus } from '../utils/EventBus.js';

export class GodMode {
    constructor(stateRef) {
        this.state = stateRef;
        this.isActive = false;
        
        this._initDOM();
        this._bindEvents();
    }

    _initDOM() {
        this.panel = document.createElement('div');
        this.panel.className = 'god-mode-panel';
        this.panel.innerHTML = `
            <div class="gm-header">
                <h3>LEVEL 58 // GOD MODE</h3>
                <span class="gm-status">STANDBY</span>
            </div>
            
            <div class="gm-control-group">
                <div class="gm-label-row">
                    <label>MANUAL OVERRIDE</label>
                    <button id="gm-toggle" class="gm-btn">ENGAGE</button>
                </div>
            </div>

            <div class="gm-control-group">
                <div class="gm-label-row">
                    <label>GYROSCOPE LINK</label>
                    <button id="gm-gyro" class="gm-btn">CONNECT</button>
                </div>
            </div>

            <div class="gm-control-group">
                <label>Z-DEPTH PROGRESS (u_progress)</label>
                <input type="range" id="gm-progress" class="gm-slider" min="0" max="1" step="0.001" value="${this.state.progress}" disabled>
                <div class="gm-val-display" id="gm-val-progress">${this.state.progress.toFixed(3)}</div>
            </div>

            <div class="gm-control-group">
                <label>PROCEDURAL VELOCITY (u_timeScale)</label>
                <input type="range" id="gm-time" class="gm-slider" min="0" max="5" step="0.1" value="1.0">
                <div class="gm-val-display" id="gm-val-time">1.0x</div>
            </div>
        `;
        document.body.appendChild(this.panel);

        this.ui = {
            toggle: document.getElementById('gm-toggle'),
            gyroToggle: document.getElementById('gm-gyro'),
            progressSlider: document.getElementById('gm-progress'),
            timeSlider: document.getElementById('gm-time'),
            progressVal: document.getElementById('gm-val-progress'),
            timeVal: document.getElementById('gm-val-time'),
            statusText: this.panel.querySelector('.gm-status')
        };
    }

    _bindEvents() {
        // Keyboard Shortcut (Ctrl + G)
        window.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.code === 'KeyG') {
                e.preventDefault();
                this.isActive = !this.isActive;
                this.panel.classList.toggle('is-visible', this.isActive);
                if (this.isActive) {
                    this.ui.progressSlider.value = this.state.progress;
                    this.ui.progressVal.innerText = this.state.progress.toFixed(3);
                }
            }
        });

        // Toggle Override Mode
        this.ui.toggle.addEventListener('click', () => {
            this.state.godMode = !this.state.godMode;
            if (this.state.godMode) {
                this.ui.toggle.innerText = 'DISENGAGE';
                this.ui.toggle.classList.add('is-active');
                this.ui.statusText.innerText = 'OVERRIDE ACTIVE';
                this.ui.statusText.style.color = '#ff3366';
                this.ui.progressSlider.disabled = false;
                this.ui.progressSlider.value = this.state.progress; 
            } else {
                this.ui.toggle.innerText = 'ENGAGE';
                this.ui.toggle.classList.remove('is-active');
                this.ui.statusText.innerText = 'SCROLL LINKED';
                this.ui.statusText.style.color = '#00ffcc';
                this.ui.progressSlider.disabled = true;
            }
        });

        // Toggle Hardware Gyroscope (DeviceOrientation)
        this.ui.gyroToggle.addEventListener('click', async () => {
            // iOS 13+ requires explicit permission via user interaction
            if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                try {
                    const permission = await DeviceOrientationEvent.requestPermission();
                    if (permission === 'granted') {
                        this._toggleGyro();
                    } else {
                        this.ui.gyroToggle.innerText = 'DENIED';
                        this.ui.gyroToggle.style.borderColor = '#ff3366';
                    }
                } catch (e) {
                    console.error("[GodMode] Gyroscope Permission Error:", e);
                }
            } else {
                // Non-iOS devices
                this._toggleGyro();
            }
        });

        this.ui.progressSlider.addEventListener('input', (e) => {
            if (this.state.godMode) {
                const val = parseFloat(e.target.value);
                this.state.progress = val;
                this.ui.progressVal.innerText = val.toFixed(3);
                if (val >= 0.55 && val < 0.6) EventBus.emit('theme:update', 'canopy');
                if (val < 0.55 && val > 0.5) EventBus.emit('theme:update', 'stream');
            }
        });

        this.ui.timeSlider.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            this.state.timeScale = val;
            this.ui.timeVal.innerText = val.toFixed(1) + 'x';
        });
    }

    _toggleGyro() {
        this.state.gyroActive = !this.state.gyroActive;
        if (this.state.gyroActive) {
            this.ui.gyroToggle.innerText = 'ACTIVE';
            this.ui.gyroToggle.classList.add('is-active');
            EventBus.emit('hardware:gyro', true);
        } else {
            this.ui.gyroToggle.innerText = 'CONNECT';
            this.ui.gyroToggle.classList.remove('is-active');
            EventBus.emit('hardware:gyro', false);
        }
    }
}

``
---
### File: js\core\Math3D.js
``text
/**
 * @file Math3D.js
 * @description Epoch IV: Native 4x4 Matrix Math including full XYZ Rotation Gimbal.
 */
export class Math3D {
    static createMat4() { return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); }
    
    static perspective(out, fovy, aspect, near, far) {
        const f = 1.0 / Math.tan(fovy / 2);
        let nf;
        out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
        out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
        out[8] = 0; out[9] = 0; out[11] = -1;
        out[12] = 0; out[13] = 0; out[15] = 0;
        if (far != null && far !== Infinity) {
            nf = 1 / (near - far);
            out[10] = (far + near) * nf;
            out[14] = (2 * far * near) * nf;
        } else {
            out[10] = -1;
            out[14] = -2 * near;
        }
        return out;
    }
    
    static multiply(out, a, b) {
        let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
        let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
        let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
        let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
        let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
        out[0] = b0*a00 + b1*a10 + b2*a20 + b3*a30; out[1] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
        out[2] = b0*a02 + b1*a12 + b2*a22 + b3*a32; out[3] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
        b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7];
        out[4] = b0*a00 + b1*a10 + b2*a20 + b3*a30; out[5] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
        out[6] = b0*a02 + b1*a12 + b2*a22 + b3*a32; out[7] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
        b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11];
        out[8] = b0*a00 + b1*a10 + b2*a20 + b3*a30; out[9] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
        out[10] = b0*a02 + b1*a12 + b2*a22 + b3*a32; out[11] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
        b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15];
        out[12] = b0*a00 + b1*a10 + b2*a20 + b3*a30; out[13] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
        out[14] = b0*a02 + b1*a12 + b2*a22 + b3*a32; out[15] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
        return out;
    }
    
    // CTO UPGRADE: X-Axis Rotation (Pitch / Look Up-Down)
    static rotateX(out, a, rad) {
        let s = Math.sin(rad), c = Math.cos(rad);
        let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
        let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
        out[0] = a[0]; out[1] = a[1]; out[2] = a[2]; out[3] = a[3];
        out[4] = a10 * c - a20 * s; out[5] = a11 * c - a21 * s;
        out[6] = a12 * c - a22 * s; out[7] = a13 * c - a23 * s;
        out[8] = a10 * s + a20 * c; out[9] = a11 * s + a21 * c;
        out[10] = a12 * s + a22 * c; out[11] = a13 * s + a23 * c;
        out[12] = a[12]; out[13] = a[13]; out[14] = a[14]; out[15] = a[15];
        return out;
    }
    
    // Y-Axis Rotation (Yaw / Look Left-Right)
    static rotateY(out, a, rad) {
        let s = Math.sin(rad), c = Math.cos(rad);
        let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
        let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
        out[0] = a00 * c - a20 * s; out[1] = a01 * c - a21 * s;
        out[2] = a02 * c - a22 * s; out[3] = a03 * c - a23 * s;
        out[8] = a00 * s + a20 * c; out[9] = a01 * s + a21 * c;
        out[10] = a02 * s + a22 * c; out[11] = a03 * s + a23 * c;
        out[4] = a[4]; out[5] = a[5]; out[6] = a[6]; out[7] = a[7];
        out[12] = a[12]; out[13] = a[13]; out[14] = a[14]; out[15] = a[15];
        return out;
    }
    
    static translate(out, a, v) {
        let x = v[0], y = v[1], z = v[2];
        out[0] = a[0]; out[1] = a[1]; out[2] = a[2]; out[3] = a[3];
        out[4] = a[4]; out[5] = a[5]; out[6] = a[6]; out[7] = a[7];
        out[8] = a[8]; out[9] = a[9]; out[10] = a[10]; out[11] = a[11];
        out[12] = a[0]*x + a[4]*y + a[8]*z + a[12]; out[13] = a[1]*x + a[5]*y + a[9]*z + a[13];
        out[14] = a[2]*x + a[6]*y + a[10]*z + a[14]; out[15] = a[3]*x + a[7]*y + a[11]*z + a[15];
        return out;
    }

    static compose(out, t, r, s) {
        let x = r[0], y = r[1], z = r[2], w = r[3];
        let x2 = x + x, y2 = y + y, z2 = z + z;
        let xx = x * x2, xy = x * y2, xz = x * z2;
        let yy = y * y2, yz = y * z2, zz = z * z2;
        let wx = w * x2, wy = w * y2, wz = w * z2;
        let sx = s[0], sy = s[1], sz = s[2];
        out[0] = (1 - (yy + zz)) * sx; out[1] = (xy + wz) * sx; out[2] = (xz - wy) * sx; out[3] = 0;
        out[4] = (xy - wz) * sy; out[5] = (1 - (xx + zz)) * sy; out[6] = (yz + wx) * sy; out[7] = 0;
        out[8] = (xz + wy) * sz; out[9] = (yz - wx) * sz; out[10] = (1 - (xx + yy)) * sz; out[11] = 0;
        out[12] = t[0]; out[13] = t[1]; out[14] = t[2]; out[15] = 1;
        return out;
    }
}

``
---
### File: js\core\SpatialAudioManager.js
``text
/**
 * @file SpatialAudioManager.js
 * @description Procedural 3D Audio Synthesis Matrix with Distinct UI Waveforms.
 */
import { EventBus } from '../utils/EventBus.js';

export class SpatialAudioManager {
    constructor(stateRef) {
        this.state = stateRef;
        this.initialized = false;
        this._bindInteraction();
    }

    _bindInteraction() {
        const initAudio = () => {
            if(this.initialized) return;
            this.initialized = true;
            this._setupContext();
            this._generateProceduralSoundscapes();
            this._bindEventBus();
            this._startRenderLoop();
            
            console.log("[SpatialAudioManager] Audio Context Unlocked. Distinct Sensory Matrix Online.");
            
            ['click', 'keydown', 'touchstart'].forEach(evt => window.removeEventListener(evt, initAudio));
        };
        ['click', 'keydown', 'touchstart'].forEach(evt => window.addEventListener(evt, initAudio, { once: true, passive: true }));
    }

    _setupContext() {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
        
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -10;
        this.compressor.ratio.value = 12;
        this.compressor.connect(this.ctx.destination);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.5;
        this.masterGain.connect(this.compressor);

        const listener = this.ctx.listener;
        if(listener.positionX) { listener.positionZ.value = -10; } 
        else { listener.setPosition(0, 0, -10); }
    }

    _createNoiseBuffer() {
        const bufferSize = this.ctx.sampleRate * 2; 
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
        return buffer;
    }

    _generateProceduralSoundscapes() {
        const noiseBuffer = this._createNoiseBuffer();

        // 1. Deep Rumble (Waterfall)
        this.streamSource = this.ctx.createBufferSource();
        this.streamSource.buffer = noiseBuffer;
        this.streamSource.loop = true;

        this.streamFilter = this.ctx.createBiquadFilter();
        this.streamFilter.type = 'lowpass';
        this.streamFilter.frequency.value = 250; 

        this.streamPanner = this.ctx.createPanner();
        this.streamPanner.panningModel = 'HRTF';
        this.streamPanner.distanceModel = 'exponential';
        if (this.streamPanner.positionX) { this.streamPanner.positionX.value = 5.0; } 
        else { this.streamPanner.setPosition(5.0, 0.0, 0.0); }

        this.streamGain = this.ctx.createGain();
        this.streamGain.gain.value = 0.0;

        this.streamSource.connect(this.streamFilter).connect(this.streamPanner).connect(this.streamGain).connect(this.masterGain);
        this.streamSource.start();
        this.streamGain.gain.setTargetAtTime(1.5, this.ctx.currentTime, 2.0); 

        // 2. High Swell (Wind)
        this.canopySource = this.ctx.createBufferSource();
        this.canopySource.buffer = noiseBuffer;
        this.canopySource.loop = true;

        this.canopyFilter = this.ctx.createBiquadFilter();
        this.canopyFilter.type = 'bandpass';
        this.canopyFilter.frequency.value = 1000; 

        this.windLFO = this.ctx.createOscillator();
        this.windLFO.frequency.value = 0.15; 
        this.windLFOGain = this.ctx.createGain();
        this.windLFOGain.gain.value = 600; 
        this.windLFO.connect(this.windLFOGain).connect(this.canopyFilter.frequency);
        this.windLFO.start();

        this.canopyGain = this.ctx.createGain();
        this.canopyGain.gain.value = 0.0;

        this.canopySource.connect(this.canopyFilter).connect(this.canopyGain).connect(this.masterGain);
        this.canopySource.start();
    }

    _bindEventBus() {
        EventBus.on('theme:update', (themeName) => {
            if(!this.initialized) return;
            const now = this.ctx.currentTime;
            if (themeName === 'canopy') {
                this.streamFilter.frequency.setTargetAtTime(100, now, 1.0);
                this.canopyGain.gain.setTargetAtTime(0.8, now, 1.5);
            } else {
                this.streamFilter.frequency.setTargetAtTime(250, now, 1.0);
                this.canopyGain.gain.setTargetAtTime(0.0, now, 1.5);
            }
        });

        // CTO UPGRADE: Distinct Synthesizer based on Element ID
        EventBus.on('ui:hover', (cardId) => {
            if(!this.initialized) return;
            
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const now = this.ctx.currentTime;

            // Distinct Mathematical Waveforms for different cards
            switch(cardId) {
                case 'ui-c1':
                    osc.type = 'sine'; // Smooth, pure tone
                    osc.frequency.setValueAtTime(880, now); 
                    osc.frequency.exponentialRampToValueAtTime(440, now + 0.1); 
                    break;
                case 'ui-c2':
                    osc.type = 'square'; // Harsh, mechanical digital click
                    osc.frequency.setValueAtTime(150, now); 
                    osc.frequency.exponentialRampToValueAtTime(100, now + 0.15); 
                    break;
                case 'ui-c3':
                    osc.type = 'triangle'; // Soft, hollow chirp
                    osc.frequency.setValueAtTime(600, now); 
                    osc.frequency.linearRampToValueAtTime(1200, now + 0.1); 
                    break;
                case 'ui-c4':
                    osc.type = 'sawtooth'; // Aggressive, sharp buzz
                    osc.frequency.setValueAtTime(300, now); 
                    osc.frequency.exponentialRampToValueAtTime(50, now + 0.2); 
                    break;
                default:
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(1000, now); 
            }
            
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            
            osc.connect(gain);
            gain.connect(this.masterGain);
            
            osc.start();
            osc.stop(now + 0.2);
        });
    }

    _startRenderLoop() {
        const render = () => {
            if (this.ctx && this.state) {
                const cameraZ = (this.state.progress * 20.0) - 10.0;
                if(this.ctx.listener.positionZ) this.ctx.listener.positionZ.value = cameraZ;
                else this.ctx.listener.setPosition(0, 0, cameraZ);
            }
            requestAnimationFrame(render);
        };
        requestAnimationFrame(render);
    }
}

``
---
### File: js\core\UIManager.js
``text
// @ts-check
/**
 * @file UIManager.js
 * @description Phase 4, 8 & Level 55: Async DOM Hydration, JSON Parsing, & Validation.
 */
import { EventBus } from '../utils/EventBus.js';

/**
 * @typedef {Object} PortfolioCard
 * @property {string} id 
 * @property {string} triggerId 
 * @property {string} thresholdPosition 
 * @property {string} title 
 * @property {string} val 
 * @property {string} desc 
 */

export class UIManager {
    /**
     * @param {Object} stateRef 
     */
    constructor(stateRef) {
        this.state = stateRef;
        /** @type {HTMLElement | null} */
        this.grid = document.getElementById('portfolio-data');
        /** @type {HTMLElement | null} */
        this.track = document.getElementById('scroll-track');
        
        if (!this.grid || !this.track) throw new Error("[UIManager] CRITICAL: Required DOM elements missing.");
        
        /** @type {PortfolioCard[]} */
        this.dataSchema = [];
        /** @type {Map<string, HTMLElement>} */
        this.renderedNodes = new Map();
        /** @type {IntersectionObserver | null} */
        this.observer = null;
    }

    /**
     * @description Fetches external JSON config, validates it, and mounts the observer matrix.
     */
    async init() {
        try {
            console.log("[UIManager] Fetching Edge Config Payload...");
            // Cache-busting parameter prevents browsers from serving stale JSON during dev
            const response = await fetch(`./api/portfolio-data.json?v=${Date.now()}`);
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
            
            const rawData = await response.json();
            
            // Firewall check before trusting data
            this._validateSchema(rawData);
            this.dataSchema = rawData;
            
            this._injectTripwires();
            this._initObserver();
            console.log("[UIManager] Edge Config Parsed and Hydration Matrix Online.");
        } catch (error) {
            console.error("[UIManager] Data Fetch Failure. Aborting DOM injection:", error);
            // Level 57 prep: We fail safely here. WebGL continues running, but UI cards simply won't generate.
        }
    }

    /**
     * @param {PortfolioCard[]} data 
     */
    _validateSchema(data) {
        const requiredKeys = ['id', 'triggerId', 'thresholdPosition', 'title', 'val', 'desc'];
        data.forEach((item, index) => {
            requiredKeys.forEach(key => {
                if (!(key in item)) throw new Error(`[UIManager] Schema Violation at Index ${index}: Missing '${key}'`);
                // @ts-ignore
                if (typeof item[key] !== 'string') throw new TypeError(`[UIManager] Type Violation at Index ${index}: Key '${key}' must be a string.`);
            });
        });
    }

    _injectTripwires() {
        this.dataSchema.forEach(item => {
            const trigger = document.createElement('div');
            trigger.id = item.triggerId;
            trigger.className = 'scroll-trigger';
            trigger.style.top = item.thresholdPosition;
            trigger.dataset.cardId = item.id;
            // @ts-ignore
            this.track.appendChild(trigger);
        });
    }

    _initObserver() {
        const options = { root: null, rootMargin: '0px', threshold: 0.0 };

        /** @type {IntersectionObserverCallback} */
        const observerCallback = (entries) => {
            entries.forEach(entry => {
                const target = /** @type {HTMLElement} */ (entry.target);
                const cardId = target.dataset.cardId;
                if (!cardId) return;

                const dataItem = this.dataSchema.find(d => d.id === cardId);
                if (!dataItem) return;
                
                if (entry.isIntersecting) {
                    this._hydrateAndFlip(dataItem);
                    if (dataItem.id === 'c3') EventBus.emit('theme:update', 'canopy');
                } else {
                    if (entry.boundingClientRect.y > 0) {
                        this._removeCard(cardId);
                        if (dataItem.id === 'c3') EventBus.emit('theme:update', 'stream');
                    }
                }
            });
        };

        this.observer = new IntersectionObserver(observerCallback, options);
        document.querySelectorAll('.scroll-trigger').forEach(node => {
            if (this.observer) this.observer.observe(node);
        });
    }

    /**
     * @param {PortfolioCard} item 
     */
    _hydrateAndFlip(item) {
        if (this.renderedNodes.has(item.id)) return;

        const card = document.createElement('article');
        card.className = 'portfolio-card';
        card.id = `ui-${item.id}`;
        card.innerHTML = `
            <div class="card-content">
                <h3 class="card-title">${item.title}</h3>
                <div class="card-metric">${item.val}</div>
                <p class="card-desc">${item.desc}</p>
            </div>
            <div class="card-glow"></div>
        `;

        // @ts-ignore
        this.grid.appendChild(card);
        this.renderedNodes.set(item.id, card);

        card.style.opacity = '0';
        card.style.transform = `translateY(80px) scale(0.95)`;
        
        void card.offsetWidth;

        card.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease-out, background-color 1.2s ease, border-color 1.2s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
    }

    /**
     * @param {string} id 
     */
    _removeCard(id) {
        const card = this.renderedNodes.get(id);
        if (card) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px) scale(0.98)';
            setTimeout(() => {
                if (card.parentNode) card.parentNode.removeChild(card);
                this.renderedNodes.delete(id);
            }, 800);
        }
    }
}

``
---
### File: js\core\WebGLMatrix.js
``text
/**
 * @file WebGLMatrix.js
 * @description Epoch IV: 360-Degree Hardware Gimbal. (HOTFIX: Layout Thrashing & GC Pauses Removed)
 */
import { EventBus } from '../utils/EventBus.js';

export class WebGLMatrix {
    constructor(canvasId, stateRef) {
        this.canvas = document.getElementById(canvasId);
        this.state = stateRef;

        if (!('OffscreenCanvas' in window) || !this.canvas.transferControlToOffscreen) {
            throw new Error("[CTO Ops] CRITICAL: OffscreenCanvas not supported.");
        }

        this.offscreen = this.canvas.transferControlToOffscreen();
        this.worker = new Worker('./js/core/WebGLWorker.js', { type: 'module' });
        
        this.mouseTarget = { x: 0.0, y: 0.0 };
        this.syncData = new Float32Array(20); 
        this.gyroEnabled = false;

        this.isDragging = false;
        this.lastInput = { x: 0, y: 0 };

        // CTO HOTFIX: Memory Caching to prevent 60FPS Layout Thrashing
        this.cachedCards = document.getElementsByClassName('portfolio-card'); // Live HTMLCollection (Zero-cost)
        this.dpr = window.devicePixelRatio || 1;
        this.viewportHeight = window.innerHeight;

        this._bindPointerEvents();
        this._bindHardwareEvents();
        EventBus.on('system:resize', () => this._handleResize());
    }

    async init() {
        const [vertSource, fragSource] = await Promise.all([
            fetch(`./assets/shaders/terrain.vert?v=${Date.now()}`).then(r => r.text()),
            fetch(`./assets/shaders/terrain.frag?v=${Date.now()}`).then(r => r.text())
        ]);

        this.worker.postMessage({
            type: 'init',
            payload: { canvas: this.offscreen, vertSource, fragSource }
        }, [this.offscreen]);

        this._handleResize();
        this._syncLoop();
    }

    _handleResize() {
        // Cache layout variables to prevent forced synchronous layouts during render loop
        this.dpr = window.devicePixelRatio || 1;
        this.viewportHeight = window.innerHeight;
        this.worker.postMessage({ type: 'resize', payload: { width: window.innerWidth * this.dpr, height: this.viewportHeight * this.dpr } });
    }

    _bindPointerEvents() {
        const onDown = (clientX, clientY) => {
            if (this.gyroEnabled) return;
            this.isDragging = true;
            this.lastInput.x = clientX;
            this.lastInput.y = clientY;
            document.body.style.cursor = 'grabbing';
        };

        const onMove = (clientX, clientY) => {
            if (this.gyroEnabled || !this.isDragging) return;
            const dx = clientX - this.lastInput.x;
            const dy = clientY - this.lastInput.y;
            
            this.mouseTarget.x += dx * 0.004; 
            this.mouseTarget.y += dy * 0.004; 
            
            this.mouseTarget.y = Math.max(-1.5, Math.min(1.5, this.mouseTarget.y));
            
            this.lastInput.x = clientX;
            this.lastInput.y = clientY;
        };

        const onUp = () => {
            this.isDragging = false;
            document.body.style.cursor = '';
        };

        window.addEventListener('mousedown', e => onDown(e.clientX, e.clientY));
        window.addEventListener('mousemove', e => onMove(e.clientX, e.clientY));
        window.addEventListener('mouseup', onUp);

        window.addEventListener('touchstart', e => {
            if(e.touches.length > 0) onDown(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });
        window.addEventListener('touchmove', e => {
            if(e.touches.length > 0) onMove(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });
        window.addEventListener('touchend', onUp);
    }

    _bindHardwareEvents() {
        this._handleDeviceOrientation = (e) => {
            if (!this.gyroEnabled) return;
            
            let gamma = e.gamma; 
            let beta = e.beta;   
            
            this.mouseTarget.x = gamma * (Math.PI / 180);
            this.mouseTarget.y = (beta - 45) * (Math.PI / 180); 
            this.mouseTarget.y = Math.max(-1.5, Math.min(1.5, this.mouseTarget.y));
        };

        EventBus.on('hardware:gyro', (status) => {
            this.gyroEnabled = status;
            if (status) window.addEventListener('deviceorientation', this._handleDeviceOrientation, { passive: true });
            else window.removeEventListener('deviceorientation', this._handleDeviceOrientation);
        });
    }

    _syncLoop() {
        this.syncData[0] = this.state.progress;
        this.syncData[1] = this.state.timeScale;
        this.syncData[2] = this.mouseTarget.x;
        this.syncData[3] = this.mouseTarget.y;

        for (let i = 4; i < 20; i++) this.syncData[i] = 0;
        
        let index = 0;
        // CTO HOTFIX: Fast HTMLCollection iteration. Zero DOM queries executed here.
        for (let i = 0; i < this.cachedCards.length; i++) {
            if (index >= 4) break;
            const rect = this.cachedCards[i].getBoundingClientRect();
            this.syncData[4 + index * 4 + 0] = rect.left * this.dpr;
            this.syncData[4 + index * 4 + 1] = (this.viewportHeight - rect.bottom) * this.dpr; 
            this.syncData[4 + index * 4 + 2] = rect.width * this.dpr;
            this.syncData[4 + index * 4 + 3] = rect.height * this.dpr;
            index++;
        }

        this.worker.postMessage({ type: 'sync', payload: this.syncData });
        requestAnimationFrame(() => this._syncLoop());
    }
}

``
---
### File: js\core\WebGLWorker.js
``text
/**
 * @file WebGLWorker.js
 * @description Epoch IV: Perfectly Synchronized 360-Degree Dual-Pass Matrix.
 */
import { Math3D } from './Math3D.js';
import { GLBParser } from './GLBParser.js';

let canvas, gl, progRaymarch, progModel;
let locRaymarch = {}, locModel = {};
let bgQuadBuffer, modelData = null;

let time = 0, canvasWidth = 800, canvasHeight = 600;
let syncData = new Float32Array(20);

// Initialize look angles at 0 Radians
let mouseCurrent = { x: 0.0, y: 0.0 };

const matModelRoot = Math3D.createMat4();
const matView = Math3D.createMat4();
const matProj = Math3D.createMat4();
const matTempProjView = Math3D.createMat4();
const matTemp = Math3D.createMat4();
const matMVP = Math3D.createMat4();

self.onmessage = async (e) => {
    const { type, payload } = e.data;
    if (type === 'init') {
        canvas = payload.canvas;
        gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: "high-performance" });
        
        progRaymarch = _compileProgram(payload.vertSource, payload.fragSource);
        const [mVert, mFrag] = await Promise.all([
            fetch('../../assets/shaders/model.vert').then(r => r.text()),
            fetch('../../assets/shaders/model.frag').then(r => r.text())
        ]);
        progModel = _compileProgram(mVert, mFrag);

        _setupGeometry();
        _mapUniforms();

        try { modelData = await GLBParser.loadModel(gl, '../../assets/models/Shoe.glb'); } 
        catch (err) { console.warn('[WebGLWorker] 3D Model load bypassed.', err); }
        
        _renderLoop();
    } 
    else if (type === 'resize') {
        canvasWidth = payload.width; canvasHeight = payload.height;
        if (canvas) { canvas.width = canvasWidth; canvas.height = canvasHeight; }
        if (gl) gl.viewport(0, 0, canvasWidth, canvasHeight);
    } 
    else if (type === 'sync') syncData.set(payload);
};

function _compileProgram(vCode, fCode) {
    const vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, vCode); gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, fCode); gl.compileShader(fs);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    return prog;
}

function _setupGeometry() {
    bgQuadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bgQuadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
}

function _mapUniforms() {
    locRaymarch.time = gl.getUniformLocation(progRaymarch, "u_time");
    locRaymarch.resolution = gl.getUniformLocation(progRaymarch, "u_resolution");
    locRaymarch.progress = gl.getUniformLocation(progRaymarch, "u_progress");
    locRaymarch.mouse = gl.getUniformLocation(progRaymarch, "u_mouse");
    locRaymarch.uiBoxes = gl.getUniformLocation(progRaymarch, "u_uiBoxes");

    locModel.mvpMatrix = gl.getUniformLocation(progModel, "u_mvpMatrix");
    locModel.modelMatrix = gl.getUniformLocation(progModel, "u_modelMatrix");
    locModel.progress = gl.getUniformLocation(progModel, "u_progress");
    locModel.uiBoxes = gl.getUniformLocation(progModel, "u_uiBoxes");
    locModel.uTex = gl.getUniformLocation(progModel, "u_tex");
    locModel.uHasTex = gl.getUniformLocation(progModel, "u_hasTex");
}

function _renderLoop() {
    const progress = syncData[0], timeScale = syncData[1], targetX = syncData[2], targetY = syncData[3], uiBoxes = syncData.subarray(4, 20);
    
    time += 0.01 * timeScale;
    
    // Smooth Lerping applied directly to the Radians
    mouseCurrent.x += (targetX - mouseCurrent.x) * 0.05; 
    mouseCurrent.y += (targetY - mouseCurrent.y) * 0.05;

    gl.clearColor(0,0,0,1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // PASS 1: BACKGROUND (Raymarching uses Trigonometric Sphere)
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(progRaymarch);
    gl.bindBuffer(gl.ARRAY_BUFFER, bgQuadBuffer);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(locRaymarch.time, time); gl.uniform2f(locRaymarch.resolution, canvasWidth, canvasHeight);
    gl.uniform1f(locRaymarch.progress, progress); 
    gl.uniform2f(locRaymarch.mouse, mouseCurrent.x, mouseCurrent.y); // Pass raw radians to shader
    gl.uniform4fv(locRaymarch.uiBoxes, uiBoxes);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // PASS 2: FOREGROUND (Rasterizer locked to same Gimbal)
    if (modelData) {
        gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progModel);

        Math3D.perspective(matProj, Math.PI / 4, canvasWidth / canvasHeight, 0.1, 100.0);
        
        // CTO UPGRADE: Perfect Camera Gimbal (Pitch & Yaw)
        Math3D.createMat4().set([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); 
        Math3D.rotateX(matView, Math3D.createMat4(), -mouseCurrent.y); // Look up/down (Pitch)
        Math3D.rotateY(matView, matView, -mouseCurrent.x); // Look left/right (Yaw)
        Math3D.translate(matView, matView, [0, -0.5, -5.0]); // Push model 5 units away from camera
        
        Math3D.createMat4().set([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); 
        Math3D.rotateY(matModelRoot, Math3D.createMat4(), time * 0.5 + (progress * 15.0)); 
        
        Math3D.multiply(matTempProjView, matProj, matView);
        gl.uniform1f(locModel.progress, progress);
        gl.uniform4fv(locModel.uiBoxes, uiBoxes);

        for (let mesh of modelData.meshes) {
            Math3D.multiply(matTemp, matModelRoot, mesh.transform); 
            Math3D.multiply(matMVP, matTempProjView, matTemp);
            
            gl.uniformMatrix4fv(locModel.mvpMatrix, false, matMVP);
            gl.uniformMatrix4fv(locModel.modelMatrix, false, matTemp);

            if (mesh.texture) {
                gl.activeTexture(gl.TEXTURE0);
                gl.bindTexture(gl.TEXTURE_2D, mesh.texture);
                gl.uniform1i(locModel.uTex, 0);
                gl.uniform1i(locModel.uHasTex, 1);
            } else { gl.uniform1i(locModel.uHasTex, 0); }

            gl.bindVertexArray(mesh.vao);
            gl.drawElements(gl.TRIANGLES, mesh.indexCount, mesh.indexType, 0);
        }
        gl.bindVertexArray(null);
    }
    requestAnimationFrame(_renderLoop);
}


``
---
### File: js\utils\EventBus.js
``text
/**
 * @file EventBus.js
 * @description Decoupled Pub/Sub architecture for system-wide messaging.
 */
class EventBusSystem {
    constructor() {
        this.events = new Map();
    }

    /**
     * @param {string} event 
     * @param {Function} callback 
     */
    on(event, callback) {
        if (!this.events.has(event)) {
            this.events.set(event, []);
        }
        this.events.get(event).push(callback);
    }

    /**
     * @param {string} event 
     * @param {any} [data]
     */
    emit(event, data = null) {
        if (this.events.has(event)) {
            this.events.get(event).forEach(callback => callback(data));
        }
    }
}

// Export as Singleton
export const EventBus = new EventBusSystem();

``
---
### File: js\utils\Performance.js
``text
/**
 * @file Performance.js
 * @description Level 77: Throttling and Debouncing utilities to protect the main thread.
 */
export const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(null, args);
        }, delay);
    };
};

``
