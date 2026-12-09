const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

// Password visibility toggle
const passwordInput = document.querySelector(".password-input");
const togglePassword = document.querySelector(".toggle-password");

if (passwordInput && togglePassword) {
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
}


// Admin sign-in form
const loginForm = document.querySelector(".admin-login-form");
const emailInput = loginForm.querySelector('input[type="email"]');
const loginButton = loginForm.querySelector('button[type="submit"]');

// Create an error message area
const loginError = document.createElement("p");
loginError.className = "admin-login-error";
loginError.style.color = "#d93025";
loginError.style.fontSize = "13px";
loginError.style.marginBottom = "12px";
loginError.style.display = "none";

loginForm.prepend(loginError);


loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }

    loginError.style.display = "none";
    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: emailInput.value.trim(),
                password: passwordInput.value
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to sign in. Please check your details.");
        }

        // Confirm that the response contains authentication details
        if (!data.token || !data.user) {
            throw new Error("The server did not return the required login information.");
        }

        // Only administrators can access the admin dashboard
        if (String(data.user.role).toUpperCase() !== "ADMIN") {
            throw new Error("Access denied. This account does not have administrator privileges.");
        }

        // Store the authentication details
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("currentUser", JSON.stringify(data.user));

        // Redirect to the admin dashboard
        window.location.href = "AdminDashboard.html";

    } catch (error) {
        loginError.textContent = error.message || "Something went wrong. Please try again.";
        loginError.style.display = "block";

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
    }
});


// Forgot password
const forgotPassword = document.querySelector(".forgot-password-link");

if (forgotPassword) {
    forgotPassword.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = "AdminForgotPassword.html";
    });
}