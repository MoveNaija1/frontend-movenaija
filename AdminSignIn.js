// Password visibility toggle
const passwordInput = document.querySelector(".password-input");
const togglePassword = document.querySelector(".toggle-password");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
        togglePassword.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
        togglePassword.setAttribute("aria-label", "Show password");
    }

});


// Admin sign-in form
const loginForm = document.querySelector(".admin-login-form");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Check that all required fields are valid
    if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }

    // Redirect to admin dashboard
    window.location.href = "AdminDashboard.html";
});


// Forgot password
const forgotPassword = document.querySelector(".forgot-password-link");

forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();

    window.location.href = "AdminForgotPassword.html";
});