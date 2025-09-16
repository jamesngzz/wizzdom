import { saveAuth } from './auth.js';

const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('loginButton');
const errorBox = document.getElementById('loginError');

function setLoading(isLoading) {
    if (isLoading) {
        loginButton.disabled = true;
        loginButton.dataset.originalText = loginButton.textContent;
        loginButton.textContent = 'Đang đăng nhập...';
    } else {
        loginButton.disabled = false;
        if (loginButton.dataset.originalText) {
            loginButton.textContent = loginButton.dataset.originalText;
        }
    }
}

function showError(message) {
    if (!errorBox) return;
    errorBox.textContent = message || 'Sai thông tin đăng nhập, vui lòng xem lại';
    errorBox.style.display = 'block';
}

function clearError() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.style.display = 'none';
}

async function handleLogin(e) {
    if (e) e.preventDefault();
    clearError();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    if (!username || !password) {
        showError('Vui lòng nhập đầy đủ thông tin đăng nhập!');
        return;
    }

    setLoading(true);
    try {
        const res = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            showError('Sai thông tin đăng nhập, vui lòng xem lại');
            return;
        }
        const data = await res.json();
        saveAuth(data.token, data.user);
        window.location.href = 'welcome.html';
    } catch (_) {
        showError('Không thể kết nối máy chủ. Vui lòng thử lại.');
    } finally {
        setLoading(false);
    }
}

loginButton.addEventListener('click', handleLogin);
[usernameInput, passwordInput].forEach((input) => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin(e);
    });
});


