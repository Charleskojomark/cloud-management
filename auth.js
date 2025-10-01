// Authentication System
class AuthSystem {
    constructor() {
        this.initializeAuth();
    }

    initializeAuth() {
        // Check if on login page
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Check if on signup page
        const signupForm = document.getElementById('signup-form');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
        }
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('remember-me').checked;

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Find user
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Store current user session
            const session = {
                userId: user.id,
                email: user.email,
                fullname: user.fullname,
                role: user.role,
                loginTime: Date.now()
            };
            
            localStorage.setItem('currentUser', JSON.stringify(session));
            
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
            }

            // Show success message
            this.showAlert('success', 'Login successful! Redirecting...');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            this.showAlert('error', 'Invalid email or password. Please try again.');
        }
    }

    handleSignup(e) {
        e.preventDefault();
        
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const role = document.getElementById('role').value;

        // Validate passwords match
        if (password !== confirmPassword) {
            this.showAlert('error', 'Passwords do not match!');
            return;
        }

        // Get existing users
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check if email already exists
        if (users.find(u => u.email === email)) {
            this.showAlert('error', 'Email already registered. Please login instead.');
            return;
        }

        // Create new user
        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            fullname,
            email,
            password,
            role,
            createdAt: Date.now(),
            status: 'active'
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        // Show success message
        this.showAlert('success', 'Account created successfully! Redirecting to login...');
        
        // Redirect to login
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }

    showAlert(type, message) {
        // Remove existing alerts
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) {
            existingAlert.remove();
        }

        // Create new alert
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.textContent = message;

        // Insert before form
        const form = document.querySelector('form');
        form.parentNode.insertBefore(alert, form);

        // Auto remove after 5 seconds
        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle');
    const eyeIcon = button.querySelector('.eye-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.textContent = '🙈';
    } else {
        input.type = 'password';
        eyeIcon.textContent = '👁️';
    }
}

// Initialize auth system
document.addEventListener('DOMContentLoaded', () => {
    new AuthSystem();
});
