// Login Portal JavaScript Functions
// Author: Assistant
// Version: 1.0

/**
 * Toggle password visibility
 * @param {string} inputId - The ID of the password input field
 */
function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);
    const toggleButton = passwordInput.nextElementSibling;
    
    if (passwordInput.getAttribute('type') === 'password') {
        passwordInput.setAttribute('type', 'text');
        toggleButton.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
        `;
    } else {
        passwordInput.setAttribute('type', 'password');
        toggleButton.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `;
    }
}

/**
 * Show generic message (can be replaced with custom modal/toast)
 * @param {string} message - The message to display
 */
function showMessage(message) {
    // You can replace this with a custom modal or toast notification
    alert(message);
}

/**
 * Show the create account form
 */
function showCreateAccount() {
    const loginForm = document.getElementById('userForm');
    const createForm = document.getElementById('createAccountForm');
    const loginTitle = document.querySelector('.user-login .login-title');
    
    // Hide login form
    loginForm.style.display = 'none';
    
    // Show create account form with animation
    createForm.classList.add('active');
    
    // Update title
    loginTitle.textContent = 'Create Account';
    
    // Focus on first input
    setTimeout(() => {
        const firstInput = createForm.querySelector('input');
        if (firstInput) firstInput.focus();
    }, 300);
}

/**
 * Show the login form (back from create account)
 */
function showLogin() {
    const loginForm = document.getElementById('userForm');
    const createForm = document.getElementById('createAccountForm');
    const loginTitle = document.querySelector('.user-login .login-title');
    
    // Hide create account form
    createForm.classList.remove('active');
    
    // Show login form
    setTimeout(() => {
        loginForm.style.display = 'flex';
    }, 150);
    
    // Update title
    loginTitle.textContent = 'User Login';
    
    // Focus on first input
    setTimeout(() => {
        const firstInput = loginForm.querySelector('input');
        if (firstInput) firstInput.focus();
    }, 300);
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if email is valid
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Object with isValid boolean and message string
 */
function validatePassword(password) {
    const minLength = 6;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (password.length < minLength) {
        return {
            isValid: false,
            message: `Password must be at least ${minLength} characters long`
        };
    }
    
    if (!hasLowerCase) {
        return {
            isValid: false,
            message: 'Password must contain at least one lowercase letter'
        };
    }
    
    if (!hasNumbers) {
        return {
            isValid: false,
            message: 'Password must contain at least one number'
        };
    }
    
    return {
        isValid: true,
        message: 'Password is strong'
    };
}

/**
 * Show specific dashboard section
 * @param {string} sectionName - Name of the section to show
 */
function showDashboardSection(sectionName) {
    // Hide all dashboard sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Show the selected section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.style.display = 'block';
    }
    
    // Update sidebar navigation
    const navItems = document.querySelectorAll('.sidebar-nav ul li');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked item
    event.target.classList.add('active');
}

/**
 * Handle logout functionality
 * @param {string} userType - Type of user logging out ('user' or 'admin')
 */
function logout(userType) {
    // Clear all login data from both localStorage and sessionStorage
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userType');
    sessionStorage.removeItem('loggedInUser');
    sessionStorage.removeItem('userType');
    
    // Hide all dashboard containers
    const loginContainer = document.querySelector('.login-container');
    const userDashboardContainer = document.querySelector('.user-dashboard-container');
    const adminDashboardContainer = document.querySelector('.dashboard-container');
    
    if (userDashboardContainer) {
        userDashboardContainer.style.display = 'none';
    }
    
    if (adminDashboardContainer) {
        adminDashboardContainer.style.display = 'none';
    }
    
    // Show login container
    if (loginContainer) {
        loginContainer.style.display = 'flex';
    }
    
    // Reset forms
    const userForm = document.getElementById('userForm');
    const adminForm = document.getElementById('adminForm');
    const createAccountForm = document.getElementById('createAccountForm');
    
    if (userForm) userForm.reset();
    if (adminForm) adminForm.reset();
    if (createAccountForm) {
        createAccountForm.reset();
        createAccountForm.classList.remove('active');
    }
    
    // Ensure login form is visible and create account form is hidden
    showLogin();
    
    console.log(`${userType} logged out successfully`);
    showMessage(`Successfully logged out!`);
}

/**
 * Handle user login form submission
 * @param {Event} e - Form submission event
 */
function handleUserLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const username = form.querySelector('input[type="text"]').value.trim();
    const password = form.querySelector('input[type="password"]').value;
    const rememberMe = form.querySelector('#rememberUser').checked;
    
    // Basic validation
    if (!username || !password) {
        showMessage('Please fill in all fields');
        return;
    }
    
    if (username.length < 3) {
        showMessage('Username must be at least 3 characters long');
        return;
    }
    
    // Simulate login process
    console.log('User Login Attempt:', {
        username: username,
        rememberMe: rememberMe,
        timestamp: new Date().toISOString()
    });
    
    // Save login state to localStorage if rememberMe is checked
    if (rememberMe) {
        localStorage.setItem('loggedInUser', username);
        localStorage.setItem('userType', 'user');
    } else {
        sessionStorage.setItem('loggedInUser', username);
        sessionStorage.setItem('userType', 'user');
    }
    
    // Show success message
    showMessage(`User login successful for: ${username}`);
    
    // Hide login container and show user dashboard container
    const loginContainer = document.querySelector('.login-container');
    const userDashboardContainer = document.querySelector('.user-dashboard-container');
    if (loginContainer && userDashboardContainer) {
        loginContainer.style.display = 'none';
        userDashboardContainer.style.display = 'flex';
    }
    
    // Here you would typically send the data to your backend
    // Example: submitLoginData('user', { username, password, rememberMe });
}

/**
 * Check login state on page load and restore UI accordingly
 */
function checkLoginState() {
    const loggedInUser = localStorage.getItem('loggedInUser') || sessionStorage.getItem('loggedInUser');
    const userType = localStorage.getItem('userType') || sessionStorage.getItem('userType');
    
    if (loggedInUser && userType) {
        // Hide login container
        const loginContainer = document.querySelector('.login-container');
        if (loginContainer) {
            loginContainer.style.display = 'none';
        }
        
        if (userType === 'user') {
            // Show user dashboard
            const userDashboardContainer = document.querySelector('.user-dashboard-container');
            if (userDashboardContainer) {
                userDashboardContainer.style.display = 'flex';
            }
        } else if (userType === 'admin') {
            // Show admin dashboard
            const adminDashboardContainer = document.querySelector('.dashboard-container');
            if (adminDashboardContainer) {
                adminDashboardContainer.style.display = 'flex';
            }
        }
        
        console.log(`Session restored for ${userType}: ${loggedInUser}`);
    }
}

/**
 * Handle admin login form submission
 * @param {Event} e - Form submission event
 */
function handleAdminLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const username = form.querySelector('input[type="text"]').value.trim();
    const password = form.querySelector('input[type="password"]').value;
    
    // Basic validation
    if (!username || !password) {
        showMessage('Please fill in all fields');
        return;
    }
    
    if (username.length < 3) {
        showMessage('Username must be at least 3 characters long');
        return;
    }
    
    // Additional admin validation (example)
    if (!username.includes('admin') && !username.includes('super')) {
        showMessage('Invalid admin credentials format');
        return;
    }
    
    // Simulate admin login process
    console.log('Admin Login Attempt:', {
        username: username,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    });
    
    // Save admin login state
    sessionStorage.setItem('loggedInUser', username);
    sessionStorage.setItem('userType', 'admin');
    
    // Show success message
    showMessage(`Admin login successful for: ${username}`);
    
    // Hide login container and show dashboard container
    const loginContainer = document.querySelector('.login-container');
    const dashboardContainer = document.querySelector('.dashboard-container');
    if (loginContainer && dashboardContainer) {
        loginContainer.style.display = 'none';
        dashboardContainer.style.display = 'flex';
    }
    
    // Here you would typically send the data to your backend
    // Example: submitLoginData('admin', { username, password });
}

/**
 * Handle create account form submission
 * @param {Event} e - Form submission event
 */
function handleCreateAccount(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input');
    const fullName = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const username = inputs[2].value.trim();
    const password = inputs[3].value;
    const confirmPassword = inputs[4].value;
    
    // Validation
    if (!fullName || !email || !username || !password || !confirmPassword) {
        showMessage('Please fill in all fields');
        return;
    }
    
    if (fullName.length < 2) {
        showMessage('Full name must be at least 2 characters long');
        return;
    }
    
    if (!validateEmail(email)) {
        showMessage('Please enter a valid email address');
        return;
    }
    
    if (username.length < 3) {
        showMessage('Username must be at least 3 characters long');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match');
        return;
    }
    
    // Validate password strength
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
        showMessage(passwordValidation.message);
        return;
    }
    
    // Simulate account creation
    console.log('Account Creation Attempt:', {
        fullName: fullName,
        email: email,
        username: username,
        timestamp: new Date().toISOString()
    });
    
    // Show success message
    showMessage(`Account created successfully for: ${username}`);
    
    // Clear form and return to login
    form.reset();
    showLogin();
    
    // Here you would typically send the data to your backend
    // Example: submitRegistrationData({ fullName, email, username, password });
}

/**
 * Add input event listeners for real-time validation
 */
function addInputValidation() {
    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#ff4757';
                this.style.boxShadow = '0 0 0 2px rgba(255, 71, 87, 0.3)';
            } else {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(255, 71, 87)') {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }
        });
    });
    
    // Password confirmation validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const createPasswordInput = document.getElementById('createPassword');
    
    if (confirmPasswordInput && createPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            if (this.value && createPasswordInput.value && this.value !== createPasswordInput.value) {
                this.style.borderColor = '#ff4757';
                this.style.boxShadow = '0 0 0 2px rgba(255, 71, 87, 0.3)';
            } else {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }
        });
    }
}

/**
 * Initialize the application when DOM is loaded
 */
function initializeApp() {
    console.log('Login Portal Initialized');
    
    // Check if user is already logged in
    checkLoginState();
    
    // Get form elements
    const userForm = document.getElementById('userForm');
    const adminForm = document.getElementById('adminForm');
    const createAccountForm = document.getElementById('createAccountForm');
    
    // Add form event listeners
    if (userForm) {
        userForm.addEventListener('submit', handleUserLogin);
    }
    
    if (adminForm) {
        adminForm.addEventListener('submit', handleAdminLogin);
    }
    
    if (createAccountForm) {
        createAccountForm.addEventListener('submit', handleCreateAccount);
    }
    
    // Add input validation
    addInputValidation();
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        // ESC key to go back to login if on create account
        if (e.key === 'Escape') {
            const createForm = document.getElementById('createAccountForm');
            if (createForm && createForm.classList.contains('active')) {
                showLogin();
            }
        }
    });
    
    // Add focus management
    const allInputs = document.querySelectorAll('input');
    allInputs.forEach(input => {
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const form = this.closest('form');
                const inputs = form.querySelectorAll('input');
                const currentIndex = Array.from(inputs).indexOf(this);
                const nextInput = inputs[currentIndex + 1];
                
                if (nextInput) {
                    e.preventDefault();
                    nextInput.focus();
                }
            }
        });
    });
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();

    // Simulate vehicle active status (true or false)
    const vehicleActive = true; // Change to false to test inactive state

    const statusToggle = document.getElementById('statusToggle');
    if (statusToggle) {
        if (vehicleActive) {
            statusToggle.classList.add('active');
            statusToggle.classList.remove('inactive');
        } else {
            statusToggle.classList.add('inactive');
            statusToggle.classList.remove('active');
        }
    }
});

// Export functions for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        togglePassword,
        showMessage,
        showCreateAccount,
        showLogin,
        validateEmail,
        validatePassword
    };
}