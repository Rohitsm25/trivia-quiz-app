document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessageDiv = document.createElement('div');
    errorMessageDiv.className = 'error-message';
    errorMessageDiv.style.color = 'red';
    loginForm.insertBefore(errorMessageDiv, loginForm.firstChild);

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Validation check for empty fields
        if (!username || !password) {
            showError('Please fill in all fields.');
            return;
        }

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Find user with matching username
        const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());

        if (user) {
            // Check password
            if (user.password === password) {
                // Store logged-in user info
                localStorage.setItem('currentUser', JSON.stringify({
                    username: user.username,
                    email: user.email
                }));
                
                // Redirect to quiz categories
                window.location.href = '../quiz_categories/index.html';
            } else {
                showError('Incorrect password.');
            }
        } else {
            showError('Username not found. Please sign up first.');
        }
    });

    function showError(message) {
        errorMessageDiv.textContent = message;
        errorMessageDiv.style.display = 'block';

        // Hide error after 3 seconds
        setTimeout(() => {
            errorMessageDiv.style.display = 'none';
        }, 3000);
    }
});
