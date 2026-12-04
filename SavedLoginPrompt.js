// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

const mobileAccountBtn = document.getElementById("mobileAccountBtn");
const mobileAccountDetails = document.getElementById("mobileAccountDetails");

menuToggle.addEventListener("click", function () {
    const isOpen = !mobileMenu.hasAttribute("hidden");

    if (isOpen) {
        mobileMenu.setAttribute("hidden", "");
        mobileAccountDetails.setAttribute("hidden", "");
        mobileAccountBtn.setAttribute("aria-expanded", "false");
    } else {
        mobileMenu.removeAttribute("hidden");
    }

    menuToggle.textContent = isOpen ? "☰" : "✕";

    menuToggle.setAttribute("aria-expanded", !isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
    );
});


// DESKTOP ACCOUNT DROPDOWN

const accountBtn = document.getElementById("accountBtn");
const accountDropdown = document.getElementById("accountDropdown");

accountBtn.addEventListener("click", function () {
    const isOpen = !accountDropdown.hasAttribute("hidden");

    if (isOpen) {
        accountDropdown.setAttribute("hidden", "");
    } else {
        accountDropdown.removeAttribute("hidden");
    }
});


// MOBILE ACCOUNT DROPDOWN

mobileAccountBtn.addEventListener("click", function () {
    const isOpen = !mobileAccountDetails.hasAttribute("hidden");

    if (isOpen) {
        mobileAccountDetails.setAttribute("hidden", "");
    } else {
        mobileAccountDetails.removeAttribute("hidden");
    }

    mobileAccountBtn.setAttribute("aria-expanded", !isOpen);
});


// CLOSE DESKTOP ACCOUNT DROPDOWN WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {
    if (!event.target.closest(".account")) {
        accountDropdown.setAttribute("hidden", "");
    }
});


// LOGIN PROMPT MODAL

const modalOverlay = document.getElementById("modalOverlay");

const routeCards = document.querySelectorAll(".route-card");

const notNowBtn = document.getElementById("notNowBtn");

const loginBtn = document.getElementById("loginBtn");

const signupBtn = document.getElementById("signupBtn");


// OPEN MODAL WHEN A SAVED ROUTE IS CLICKED

routeCards.forEach(function (card) {
    card.addEventListener("click", function (event) {

        // Do not open the modal when the bookmark is clicked
        if (event.target.closest(".bookmark-btn")) {
            return;
        }

        modalOverlay.removeAttribute("hidden");
    });
});


// NOT NOW: CLOSE MODAL AND REMAIN ON SCREEN 40

notNowBtn.addEventListener("click", function () {
    modalOverlay.setAttribute("hidden", "");
});


// CLOSE MODAL WHEN CLICKING OUTSIDE IT

modalOverlay.addEventListener("click", function (event) {
    if (event.target === modalOverlay) {
        modalOverlay.setAttribute("hidden", "");
    }
});


// LOG IN

loginBtn.addEventListener("click", function () {
    window.location.href = "login.html";
});


// SIGN UP

signupBtn.addEventListener("click", function () {
    window.location.href = "signup.html";
});

// LOGIN
loginBtn.addEventListener("click", function () {
    window.location.href = "login.html";
});

// SIGN UP
signupBtn.addEventListener("click", function () {
    window.location.href = "signup.html";
});