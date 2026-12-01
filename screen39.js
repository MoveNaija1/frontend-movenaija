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


// REMOVE FROM SAVED

const removeBtn = document.getElementById("removeBtn");

removeBtn.addEventListener("click", function () {

    window.location.href = "screen41.html";

});