// Load shared navbar
fetch("navbar.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not load navbar.html");
        }
        return response.text();
    })
    .then(html => {
        const container = document.getElementById("shared-navbar");

        if (container) {
            container.innerHTML = html;
        }
    })
    .catch(error => {
        console.error("Navbar loading error:", error);
    });

// Handle navbar buttons and logout confirmation
document.addEventListener("click", function (event) {

    // Open and close account dropdown
    const toggle = event.target.closest(".account-toggle");
    const dropdown = document.querySelector(".account-dropdown");

    if (toggle && dropdown) {
        dropdown.classList.toggle("show");
        return;
    }

    if (dropdown && !event.target.closest(".account-area")) {
        dropdown.classList.remove("show");
    }

    // Open logout confirmation
    if (event.target.closest(".logout-button")) {
        const modal = document.getElementById("logoutModal");

        if (modal) {
            modal.classList.add("show");
        }
    }

    // Cancel logout
    if (event.target.closest("#cancelLogout")) {
        document.getElementById("logoutModal")?.classList.remove("show");
    }

    // Confirm logout
    if (event.target.closest("#confirmLogout")) {
        window.location.href = "index.html";
    }

    // Close modal when clicking outside
    if (event.target.id === "logoutModal") {
        event.target.classList.remove("show");
    }
});