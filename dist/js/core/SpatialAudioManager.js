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
