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
