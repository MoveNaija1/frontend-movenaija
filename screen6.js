// Close login notice
const closeNotice = document.getElementById("closeNotice");

closeNotice.addEventListener("click", function () {
    document.getElementById("loginNotice").style.display = "none";
});


// Log in
document.getElementById("loginButton").addEventListener("click", function () {
    alert("Login screen will be connected later.");
});


// Sign up
document.getElementById("signupButton").addEventListener("click", function () {
    alert("Sign up screen will be connected later.");
});


// From field
document.getElementById("fromField").addEventListener("click", function () {
    window.location.href = "screen4.html";
});


// To field
document.getElementById("toField").addEventListener("click", function () {
    window.location.href = "screen3.html";
});


// Swap locations
document.getElementById("swapButton").addEventListener("click", function () {
    const fromField = document.getElementById("fromField");
    const toField = document.getElementById("toField");

    const fromText = fromField.querySelector("strong");
    const toText = toField.querySelector("strong");

    const temporaryText = fromText.textContent;

    fromText.textContent = toText.textContent;
    toText.textContent = temporaryText;
});


// Search routes
document.getElementById("searchRoutes").addEventListener("click", function () {
    alert("Route search screen will be connected later.");
});

// Account dropdown
const accountButton = document.getElementById("accountButton");
const accountDropdown = document.getElementById("accountDropdown");

accountButton.addEventListener("click", function () {
    accountDropdown.classList.toggle("show");
});

// Open logout confirmation
const logoutButton = document.getElementById("logoutButton");
const logoutModal = document.getElementById("logoutModal");

logoutButton.addEventListener("click", function () {
    accountDropdown.classList.remove("show");
    logoutModal.classList.add("show");
});

// Cancel logout
document.getElementById("cancelLogout").addEventListener("click", function () {
    logoutModal.classList.remove("show");
});

// Confirm logout
document.getElementById("confirmLogout").addEventListener("click", function () {
    logoutModal.classList.remove("show");
    alert("You have been logged out.");
    window.location.href = "screen6.html";
});