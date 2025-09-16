export function saveAuth(token, user) {
    try {
        localStorage.setItem('authToken', token);
        localStorage.setItem('authUser', JSON.stringify(user));
    } catch (_) {}
}

export function getAuthToken() {
    try {
        return localStorage.getItem('authToken');
    } catch (_) { return null; }
}

export function requireAuthOrRedirect(loginPath = 'index.html') {
    const token = getAuthToken();
    if (!token) {
        window.location.href = loginPath;
    }
}


