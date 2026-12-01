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

    mobileMenu.classList.toggle("active");

    const isOpen = mobileMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});