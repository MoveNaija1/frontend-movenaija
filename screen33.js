// GET HTML ELEMENTS

const confirmRoute = document.getElementById("confirmRoute");
const submitBtn = document.getElementById("submitBtn");
const feedbackMessage = document.getElementById("feedbackMessage");


// CHECK CONFIRMATION BEFORE SUBMISSION

submitBtn.addEventListener("click", function () {

    if (!confirmRoute.checked) {

        feedbackMessage.textContent =
            "Please confirm that your route information is accurate.";

        feedbackMessage.style.color = "red";

        return;
    }

    submitBtn.textContent = "Submitting...";
    submitBtn.disabled = true;

    feedbackMessage.textContent = "";

    // Simulate submission

    setTimeout(function () {

        feedbackMessage.textContent =
            "Your route has been submitted successfully!";

        feedbackMessage.style.color = "green";

        submitBtn.textContent = "Submitted";

    }, 1500);

});


// MOBILE MENU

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