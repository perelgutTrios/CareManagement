// Simple client-side authentication logic and registration UI
// In production, use secure server-side authentication and encryption

document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const email = document.getElementById('userid').value.trim();
    const password = document.getElementById('password').value;
    const message = document.getElementById('auth-message');

    if (!validateEmail(email)) {
        message.textContent = 'Invalid email format.';
        return;
    }
    if (!validatePassword(password)) {
        message.textContent = 'Password does not meet complexity requirements.';
        return;
    }
    // Simulate login (replace with backend call)
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email] && users[email] === hashPassword(password)) {
        message.style.color = '#43a047';
        message.textContent = 'Login successful!';
    } else {
        message.style.color = '#d32f2f';
        message.textContent = 'Invalid credentials.';
    }
});

document.getElementById('register-btn').addEventListener('click', function() {
    const email = document.getElementById('userid').value.trim();
    const password = document.getElementById('password').value;
    const message = document.getElementById('auth-message');

    if (!validateEmail(email)) {
        message.textContent = 'Invalid email format.';
        return;
    }
    if (!validatePassword(password)) {
        message.textContent = 'Password does not meet complexity requirements.';
        return;
    }
    // Simulate registration (replace with backend call)
    let users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email]) {
        message.textContent = 'User already exists.';
        return;
    }
    users[email] = hashPassword(password);
    localStorage.setItem('users', JSON.stringify(users));
    message.style.color = '#43a047';
    message.textContent = 'Registration successful! You can now log in.';
});

function validateEmail(email) {
    const re = /^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}

function validatePassword(password) {
    return /[a-z]/.test(password) &&
           /[A-Z]/.test(password) &&
           /\d/.test(password) &&
           /[@#$%^&*!=]/.test(password) &&
           password.length >= 8;
}

function hashPassword(password) {
    // Simple hash for demo (replace with secure hash in backend)
    return btoa(password.split('').reverse().join(''));
}
