const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

// ELEMENTS
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const accountBtn = document.querySelector(".account-btn");
const accountDropdown = document.querySelector(".account-dropdown");
const mobileAccountBtn = document.querySelector(".mobile-account-btn");
const mobileAccountDetails = document.querySelector(".mobile-account-details");
const routesContainer = document.querySelector(".saved-routes-container");


// MOBILE NAVIGATION
if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
        const isOpen = !mobileMenu.hasAttribute("hidden");

        if (isOpen) {
            mobileMenu.setAttribute("hidden", "");
        } else {
            mobileMenu.removeAttribute("hidden");
        }

        menuToggle.textContent = isOpen ? "☰" : "✕";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));

        if (isOpen && mobileAccountDetails) {
            mobileAccountDetails.setAttribute("hidden", "");
            mobileAccountBtn?.setAttribute("aria-expanded", "false");
        }
    });
}


// DESKTOP ACCOUNT DROPDOWN
if (accountBtn && accountDropdown) {
    accountBtn.addEventListener("click", function () {
        const isOpen = !accountDropdown.hasAttribute("hidden");

        if (isOpen) {
            accountDropdown.setAttribute("hidden", "");
        } else {
            accountDropdown.removeAttribute("hidden");
        }
    });
}


// MOBILE ACCOUNT DROPDOWN
if (mobileAccountBtn && mobileAccountDetails) {
    mobileAccountBtn.addEventListener("click", function () {
        const isOpen = !mobileAccountDetails.hasAttribute("hidden");

        if (isOpen) {
            mobileAccountDetails.setAttribute("hidden", "");
        } else {
            mobileAccountDetails.removeAttribute("hidden");
        }

        mobileAccountBtn.setAttribute("aria-expanded", String(!isOpen));
    });
}


// CLOSE DESKTOP DROPDOWN WHEN CLICKING OUTSIDE
document.addEventListener("click", function (event) {
    if (
        accountDropdown &&
        !event.target.closest(".account")
    ) {
        accountDropdown.setAttribute("hidden", "");
    }
});


// DISPLAY LOGGED-IN USER DETAILS
function loadUserDetails() {
    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser) return;

    const name =
        currentUser.fullName ||
        currentUser.name ||
        "Commuter";

    const email = currentUser.email || "";

    document.querySelectorAll(".user-name").forEach(element => {
        element.textContent = name;
    });

    document.querySelectorAll(".user-email").forEach(element => {
        element.textContent = email;
    });

    const avatar = document.querySelector(".avatar");

    if (avatar) {
        avatar.textContent = name.charAt(0).toUpperCase();
    }
}


// LOGOUT
function logout() {
    localStorage.removeItem("authToken");
    localStorage.removeItem("currentUser");

    window.location.href = "Login.html";
}

document.querySelectorAll(".logout-btn").forEach(button => {
    button.addEventListener("click", logout);
});


// DISPLAY MESSAGE
function showMessage(message) {
    if (!routesContainer) return;

    routesContainer.innerHTML = "";

    const paragraph = document.createElement("p");
    paragraph.className = "saved-routes-message";
    paragraph.textContent = message;

    routesContainer.appendChild(paragraph);
}


// CREATE ROUTE CARD
function createRouteCard(route) {
    const card = document.createElement("article");
    card.className = "route-card";

    const link = document.createElement("a");
    link.href = "screen39.html";
    link.className = "route-link";

    const information = document.createElement("div");
    information.className = "route-information";

    const heading = document.createElement("h2");

    const origin =
        route.origin?.name ||
        route.originName ||
        route.origin ||
        "";

    const destination =
        route.destination?.name ||
        route.destinationName ||
        route.destination ||
        "";

    heading.textContent =
        route.label ||
        (origin && destination
            ? `${origin} → ${destination}`
            : "Saved route");

    information.appendChild(heading);

    const transportTypes = document.createElement("div");
    transportTypes.className = "transport-types";

    const modes = route.transportTypes || route.modes || [];

    if (Array.isArray(modes)) {
        modes.forEach(mode => {
            const badge = document.createElement("span");
            badge.className = "transport";
            badge.textContent = mode;
            transportTypes.appendChild(badge);
        });
    }

    if (transportTypes.children.length > 0) {
        information.appendChild(transportTypes);
    }

    const price = document.createElement("div");
    price.className = "route-price";

    if (route.minFare !== undefined || route.maxFare !== undefined) {
        const fare = document.createElement("strong");
        fare.textContent = route.minFare === route.maxFare
            ? `₦${route.minFare}`
            : `₦${route.minFare ?? "—"} - ₦${route.maxFare ?? "—"}`;

        price.appendChild(fare);
    }

    if (route.durationMin !== undefined) {
        const duration = document.createElement("span");
        duration.textContent = `${route.durationMin} min`;
        price.appendChild(duration);
    }

    link.appendChild(information);

    if (price.children.length > 0) {
        link.appendChild(price);
    }

    const bookmark = document.createElement("button");
    bookmark.className = "bookmark-btn saved";
    bookmark.type = "button";
    bookmark.setAttribute("aria-label", "Remove route from saved");
    bookmark.setAttribute("aria-pressed", "true");

    bookmark.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3.5h12v17l-6-4-6 4v-17z"/>
        </svg>
    `;

    // Deletion will be connected when the backend endpoint is confirmed.
    bookmark.addEventListener("click", function () {
        alert("Route removal will be available once the removal API is connected.");
    });

    card.appendChild(link);
    card.appendChild(bookmark);

    return card;
}


// LOAD SAVED ROUTES
async function loadSavedRoutes() {
    const token = localStorage.getItem("authToken");

    if (!token) {
        showMessage("Please sign in to view your saved routes.");
        return;
    }

    showMessage("Loading your saved routes...");

    try {
        const response = await fetch(
            `${API_BASE_URL}/routes/saved`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load saved routes.");
        }

        console.log("Saved routes API response:", data);

        // Accept common response structures until the exact response is confirmed.
        const routes =
            Array.isArray(data) ? data :
            Array.isArray(data.routes) ? data.routes :
            Array.isArray(data.savedRoutes) ? data.savedRoutes :
            Array.isArray(data.data) ? data.data :
            Array.isArray(data.data?.routes) ? data.data.routes :
            null;

        if (!routes) {
            showMessage("We received a response, but couldn't identify the saved routes. Please check the console.");
            return;
        }

        routesContainer.innerHTML = "";

        if (routes.length === 0) {
            showMessage("You haven't saved any routes yet.");
            return;
        }

        routes.forEach(route => {
            routesContainer.appendChild(createRouteCard(route));
        });

    } catch (error) {
        console.error("Saved routes error:", error);
        showMessage(error.message || "Something went wrong while loading your saved routes.");
    }
}


// INITIALISE PAGE
loadUserDetails();
loadSavedRoutes();