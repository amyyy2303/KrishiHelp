/**
 * Safe Browser LocalStorage Engine Abstraction Layer
 */
const StorageEngine = {
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error("Error reading key from storage core engine", e);
            return null;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error("Error committing dataset array payload to memory", e);
            return false;
        }
    },
    remove(key) {
        localStorage.removeItem(key);
    }
};