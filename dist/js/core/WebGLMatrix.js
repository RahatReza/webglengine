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
