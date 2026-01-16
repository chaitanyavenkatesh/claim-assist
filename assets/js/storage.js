/* LocalStorage Wrapper */

const Storage = {
    KEYS: {
        USERS: 'insurance_users',
        CURRENT_USER: 'insurance_current_user',
        CLAIMS: 'insurance_claims',
        POLICIES: 'insurance_policies',
        HOSPITALS: 'insurance_hospitals',
        DOCUMENTS: 'insurance_documents'
    },

    get: (key) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },

    remove: (key) => {
        localStorage.removeItem(key);
    },

    // Array manipulation helpers
    addItem: (key, item) => {
        const items = Storage.get(key) || [];
        items.push(item);
        Storage.set(key, items);
        return items;
    },

    updateItem: (key, idField, idValue, updates) => {
        const items = Storage.get(key) || [];
        const index = items.findIndex(i => i[idField] === idValue);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates };
            Storage.set(key, items);
            return true;
        }
        return false;
    },

    findItem: (key, idField, idValue) => {
        const items = Storage.get(key) || [];
        return items.find(i => i[idField] === idValue);
    },

    // Check if data is initialized
    isInitialized: () => {
        return !!Storage.get(Storage.KEYS.HOSPITALS);
    }
};
