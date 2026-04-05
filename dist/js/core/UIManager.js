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
