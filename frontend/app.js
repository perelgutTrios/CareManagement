// Simple client-side authentication logic and registration UI
// In production, use secure server-side authentication and encryption

// Toggle between login and registration forms
document.getElementById('show-register-btn').addEventListener('click', function() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
});

document.getElementById('cancel-register-btn').addEventListener('click', function() {
    document.getElementById('register-form').reset();
    document.getElementById('register-message').textContent = '';
    document.getElementById('phone-verification').style.display = 'none';
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
});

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
    // Call backend login API
    try {
        const res = await fetch('http://localhost:8080/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        });
        const text = await res.text();
        if (text.includes('successful')) {
            message.style.color = '#43a047';
        } else {
            message.style.color = '#d32f2f';
        }
        message.textContent = text;
    } catch (err) {
        message.style.color = '#d32f2f';
        message.textContent = 'Server error. Please try again.';
    }
});

document.getElementById('register-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const firstName = document.getElementById('reg-firstname').value.trim();
    const lastName = document.getElementById('reg-lastname').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const message = document.getElementById('register-message');

    if (!validateEmail(email)) {
        message.textContent = 'Invalid email format.';
        return;
    }
    if (!validatePassword(password)) {
        message.textContent = 'Password does not meet complexity requirements.';
        return;
    }
    if (!firstName || !lastName) {
        message.textContent = 'First and last name are required.';
        return;
    }
    // Call backend registration API with extra fields
    let body = `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}&firstName=${encodeURIComponent(firstName)}&lastName=${encodeURIComponent(lastName)}`;
    if (phone) {
        body += `&phone=${encodeURIComponent(phone)}`;
    }
    try {
        const res = await fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body
        });
        const text = await res.text();
        if (text.includes('verification code sent')) {
            message.style.color = '#43a047';
            message.textContent = text;
            showVerifyPopup(phone);
        } else if (text.includes('successful')) {
            message.style.color = '#43a047';
            message.textContent = text;
            setTimeout(() => {
                document.getElementById('register-form').reset();
                document.getElementById('register-form').style.display = 'none';
                document.getElementById('login-form').style.display = 'block';
            }, 2000);
        } else {
            message.style.color = '#d32f2f';
            message.textContent = text;
        }
    } catch (err) {
        message.style.color = '#d32f2f';
        message.textContent = 'Server error. Please try again.';
    }
});

function showVerifyPopup(phone) {
    // Create popup dialog
    const popup = document.createElement('div');
    popup.setAttribute('id', 'verify-popup');
    popup.setAttribute('role', 'dialog');
    popup.style.position = 'fixed';
    popup.style.top = '0';
    popup.style.left = '0';
    popup.style.width = '100vw';
    popup.style.height = '100vh';
    popup.style.background = 'rgba(0,0,0,0.4)';
    popup.style.display = 'flex';
    popup.style.alignItems = 'center';
    popup.style.justifyContent = 'center';
    popup.innerHTML = `
        <div style="background:#fff;padding:2rem;border-radius:8px;max-width:350px;text-align:center;">
            <h3>Verify the Smartphone number?</h3>
            <p>Would you like to verify <b>${phone}</b> now?</p>
            <button id="verify-yes-btn">Yes</button>
            <button id="verify-notnow-btn">Not Now</button>
        </div>
    `;
    document.body.appendChild(popup);
    document.getElementById('verify-yes-btn').onclick = function() {
        document.body.removeChild(popup);
        showCodeEntry(phone);
    };
    document.getElementById('verify-notnow-btn').onclick = function() {
        document.body.removeChild(popup);
        document.getElementById('register-form').reset();
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
    };
}

function showCodeEntry(phone) {
    // Hide registration form
    document.getElementById('register-form').style.display = 'none';
    // Create code entry page
    const codePage = document.createElement('div');
    codePage.setAttribute('id', 'code-entry-page');
    codePage.style.position = 'fixed';
    codePage.style.top = '0';
    codePage.style.left = '0';
    codePage.style.width = '100vw';
    codePage.style.height = '100vh';
    codePage.style.background = 'rgba(0,0,0,0.4)';
    codePage.style.display = 'flex';
    codePage.style.alignItems = 'center';
    codePage.style.justifyContent = 'center';
    codePage.innerHTML = `
        <div style="background:#fff;padding:2rem;border-radius:8px;max-width:350px;text-align:center;">
            <h3>Enter the code sent to <b>${phone}</b></h3>
            <input type="text" id="popup-verification-code" maxlength="6" style="width:120px;font-size:1.2rem;" placeholder="Code">
            <div id="popup-verification-message" style="margin:1rem 0;color:#d32f2f;"></div>
            <button id="popup-verify-btn">Verify</button>
            <button id="popup-cancel-btn">Cancel</button>
        </div>
    `;
    document.body.appendChild(codePage);
    document.getElementById('popup-verify-btn').onclick = async function() {
        const code = document.getElementById('popup-verification-code').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const msg = document.getElementById('popup-verification-message');
        if (!code) {
            msg.textContent = 'Please enter the verification code.';
            return;
        }
        try {
            const res = await fetch('http://localhost:8080/api/auth/verify-phone', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `email=${encodeURIComponent(email)}&code=${encodeURIComponent(code)}`
            });
            const text = await res.text();
            if (text.includes('verified')) {
                msg.style.color = '#43a047';
                msg.textContent = text;
                setTimeout(() => {
                    document.body.removeChild(codePage);
                    document.getElementById('login-form').style.display = 'block';
                }, 2000);
            } else {
                msg.style.color = '#d32f2f';
                msg.textContent = text;
            }
        } catch (err) {
            msg.style.color = '#d32f2f';
            msg.textContent = 'Server error. Please try again.';
        }
    };
    document.getElementById('popup-cancel-btn').onclick = function() {
        document.body.removeChild(codePage);
        document.getElementById('login-form').style.display = 'block';
    };
}

document.getElementById('verify-phone-btn').addEventListener('click', async function() {
    const email = document.getElementById('reg-email').value.trim();
    const code = document.getElementById('verification-code').value.trim();
    const verificationMessage = document.getElementById('verification-message');
    if (!code) {
        verificationMessage.textContent = 'Please enter the verification code.';
        return;
    }
    // Call backend to verify phone
    try {
        const res = await fetch('http://localhost:8080/api/auth/verify-phone', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `email=${encodeURIComponent(email)}&code=${encodeURIComponent(code)}`
        });
        const text = await res.text();
        if (text.includes('verified')) {
            verificationMessage.style.color = '#43a047';
        } else {
            verificationMessage.style.color = '#d32f2f';
        }
        verificationMessage.textContent = text;
    } catch (err) {
        verificationMessage.style.color = '#d32f2f';
        verificationMessage.textContent = 'Server error. Please try again.';
    }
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

// Password hashing is handled securely in the backend
