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


// UNDO BUTTON

const undoBtn = document.getElementById("undoBtn");

undoBtn.addEventListener("click", function () {

    const message = document.querySelector(".neutral-message");

    message.textContent = "Route restored to your saved routes.";

    undoBtn.textContent = "Restored";
    undoBtn.disabled = true;

});


// SEARCH FOR ROUTES BUTTON

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {

    console.log("Redirect user to Find a Route page.");

});


// RETRY BUTTON

const retryBtn = document.getElementById("retryBtn");
const retryMessage = document.getElementById("retryMessage");

retryBtn.addEventListener("click", function () {

    retryBtn.textContent = "Retrying...";
    retryBtn.disabled = true;

    retryMessage.textContent = "";

    setTimeout(function () {

        retryBtn.textContent = "Retry";

        retryBtn.disabled = false;

        retryMessage.textContent =
            "Still unable to connect. Please try again.";

        retryMessage.style.color = "#bd4141";

    }, 1500);

});