/* Authentication Logic */

const Auth = {
    // Hash password using Web Crypto API
    hashPassword: async (password) => {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    },

    register: async (userData) => {
        const users = Storage.get(Storage.KEYS.USERS) || [];

        // Check if email already exists
        if (users.find(u => u.email === userData.email)) {
            throw new Error('Email already registered');
        }

        // Hash password
        const hashedPassword = await Auth.hashPassword(userData.password);

        const newUser = {
            id: Utils.generateId(),
            username: userData.username,
            email: userData.email,
            password: hashedPassword,
            joinedAt: new Date().toISOString()
        };

        Storage.addItem(Storage.KEYS.USERS, newUser);
        return newUser;
    },

    login: async (email, password) => {
        const users = Storage.get(Storage.KEYS.USERS) || [];
        const hashedPassword = await Auth.hashPassword(password);

        const user = users.find(u => u.email === email && u.password === hashedPassword);

        if (user) {
            // Remove password from session
            const { password, ...userSession } = user;
            Storage.set(Storage.KEYS.CURRENT_USER, userSession);
            return userSession;
        } else {
            throw new Error('Invalid credentials');
        }
    },

    logout: () => {
        Storage.remove(Storage.KEYS.CURRENT_USER);
        window.location.href = 'index.html';
    },

    getCurrentUser: () => {
        return Storage.get(Storage.KEYS.CURRENT_USER);
    },

    checkAuth: () => {
        const user = Auth.getCurrentUser();
        if (!user) {
            window.location.href = 'index.html';
        }
        return user;
    },

    // Redirect to dashboard if already logged in (for login/register pages)
    redirectIfLoggedIn: () => {
        if (Auth.getCurrentUser()) {
            window.location.href = 'dashboard.html';
        }
    }
};
