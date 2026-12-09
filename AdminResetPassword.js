const newPassword = document.querySelector(".new-password-input");
const confirmPassword = document.querySelector(".confirm-password-input");

const toggleNewPassword = document.querySelector(".toggle-new-password");
const toggleConfirmPassword = document.querySelector(".toggle-confirm-password");

const resetForm = document.querySelector(".reset-password-form");
const successMessage = document.querySelector(".reset-success-message");

// Show or hide new password
toggleNewPassword.addEventListener("click", function () {
    if (newPassword.type === "password") {
        newPassword.type = "text";
        toggleNewPassword.textContent = "Hide";
        toggleNewPassword.setAttribute("aria-label", "Hide new password");
    } else {
        newPassword.type = "password";
        toggleNewPassword.textContent = "Show";
        toggleNewPassword.setAttribute("aria-label", "Show new password");
    }
});

// Show or hide confirm password
toggleConfirmPassword.addEventListener("click", function () {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        toggleConfirmPassword.textContent = "Hide";
        toggleConfirmPassword.setAttribute("aria-label", "Hide confirmed password");
    } else {
        confirmPassword.type = "password";
        toggleConfirmPassword.textContent = "Show";
        toggleConfirmPassword.setAttribute("aria-label", "Show confirmed password");
    }
});

// Validate password
resetForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const password = newPassword.value;
    const confirmedPassword = confirmPassword.value;

    const passwordPattern = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!passwordPattern.test(password)) {
        alert("Password must contain at least 8 characters, a number and a symbol.");
        return;
    }

    if (password !== confirmedPassword) {
        alert("Your passwords do not match. Please try again.");
        return;
    }

    // Display success message
    resetForm.hidden = true;
    successMessage.hidden = false;

    // Redirect to sign-in page after 2 seconds
    setTimeout(function () {
        window.location.href = "AdminSignIn.html";
    }, 2000);
});