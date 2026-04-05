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
