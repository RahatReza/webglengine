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
