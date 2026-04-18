// storage-handler.js
export const storage = {
    save(key, value) {
        // Al ser un objeto o string, lo ideal es stringificarlo por las dudas
        localStorage.setItem(key, JSON.stringify(value));
    },
    get(key) {
        const data = localStorage.getItem(key);
        try {
            return JSON.parse(data);
        } catch (e) {
            return data; // Si no es JSON, devuelve el string tal cual
        }
    },
    remove(key) {
        localStorage.removeItem(key);
    },
    clear() {
        localStorage.clear();
    }
};