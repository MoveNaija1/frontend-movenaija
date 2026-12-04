const forgotForm = document.querySelector(".forgot-password-form");

forgotForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailInput = document.querySelector(".forgot-email-input");
    const email = emailInput.value.trim();

    if (email === "") {
        alert("Please enter your admin email address.");
        return;
    }

    alert("Password reset functionality will be connected to the backend.");
});