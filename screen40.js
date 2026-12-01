// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", function () {

    mobileMenu.classList.toggle("active");

    const isOpen = mobileMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// MODAL ELEMENTS

const modalOverlay = document.getElementById("modalOverlay");

const notNowBtn = document.getElementById("notNowBtn");

const loginBtn = document.getElementById("loginBtn");

const signupBtn = document.getElementById("signupBtn");


// CLOSE MODAL

notNowBtn.addEventListener("click", function () {

    modalOverlay.style.display = "none";

});


// LOGIN BUTTON

loginBtn.addEventListener("click", function () {

    console.log("Redirect user to Login page.");

});


// SIGN UP BUTTON

signupBtn.addEventListener("click", function () {

    console.log("Redirect user to Sign Up page.");

});