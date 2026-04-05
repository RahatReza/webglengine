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
