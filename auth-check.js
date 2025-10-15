document.addEventListener('DOMContentLoaded', () => {
    // Check local storage for the login status
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const LOGIN_PAGE = 'login.html';

    if (!isLoggedIn) {
        // Redirect if not logged in
        alert("Access Denied. Please log in first.");
        window.location.replace(LOGIN_PAGE); // Use replace to prevent back button issues
    }
});