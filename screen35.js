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


// ROUTE CARD INTERACTION

const routeCards = document.querySelectorAll(".route-card");

routeCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const routeStatus = card.dataset.route;

        console.log("Selected route status:", routeStatus);

    });

});