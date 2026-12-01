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


// BOOKMARK FUNCTIONALITY

const bookmarkButtons = document.querySelectorAll(".bookmark-btn");

bookmarkButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const routeCard = button.closest(".route-card");

        routeCard.remove();

    });

});