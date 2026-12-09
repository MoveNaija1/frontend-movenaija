// Retry Button Functionality //

const retryBtn =
document.getElementById("retryBtn");
const submissionMessage =
document.getElementById("submissionMessage");

retryBtn.addEventListener("click", function () {
    retryBtn.textContent = "Retrying....";
    retryBtn.disabled = true;

    // Simulate a submission attempt 
    setTimeout(function () {
        submissionMessage.textContent =
          "We could not submit your route. Please check your connection and try again.";
        retryBtn.textContent = "Try Again";
        retryBtn.disabled = false;
    }, 1500);
});

// Mobile Menu Toggle

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", function () {
    const isOpen = !mobileMenu.hasAttribute("hidden");

    if (isOpen) {
        mobileMenu.setAttribute("hidden", "");
    } else {
        mobileMenu.removeAttribute("hidden");
    }

    menuToggle.textContent = isOpen ? "☰" : "✕";

    menuToggle.setAttribute("aria-expanded", !isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
    );

    // Close mobile account section when menu closes
    if (isOpen) {
        mobileAccountDetails.setAttribute("hidden", "");
        mobileAccountBtn.setAttribute("aria-expanded", "false");
    }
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

const mobileAccountBtn = document.getElementById("mobileAccountBtn");
const mobileAccountDetails = document.getElementById("mobileAccountDetails");

mobileAccountBtn.addEventListener("click", function () {
    const isOpen = !mobileAccountDetails.hasAttribute("hidden");

    if (isOpen) {
        mobileAccountDetails.setAttribute("hidden", "");
    } else {
        mobileAccountDetails.removeAttribute("hidden");
    }

    mobileAccountBtn.setAttribute("aria-expanded", !isOpen);
});


// CLOSE DESKTOP DROPDOWN WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {
    if (
        !event.target.closest(".account")
    ) {
        accountDropdown.setAttribute("hidden", "");
    }
});