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
