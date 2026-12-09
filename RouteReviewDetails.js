const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

// ==========================================
// GET SELECTED ROUTE ID
// ==========================================

const urlParams = new URLSearchParams(window.location.search);
const routeId = urlParams.get("routeId");

console.log("Selected Route ID:", routeId);


// ==========================================
// ADMIN AUTHENTICATION
// ==========================================

async function verifyAdminAccess() {
    const token = localStorage.getItem("authToken");

    if (!token) {
        window.location.replace("AdminSignIn.html");
        return false;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Authentication failed.");
        }

        const data = await response.json();
        const currentUser = data.user || data;

        if (String(currentUser.role).toUpperCase() !== "ADMIN") {
            throw new Error("Administrator access required.");
        }

        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );

        return true;

    } catch (error) {
        console.error("Authentication error:", error);

        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.replace("AdminSignIn.html");
        return false;
    }
}


// ==========================================
// SIDEBAR
// ==========================================

function initialiseSidebar() {
    const dashboard = document.querySelector(".admin-dashboard");
    const sidebarToggle = document.querySelector(".sidebar-toggle");

    if (dashboard && sidebarToggle) {
        sidebarToggle.addEventListener("click", function () {
            dashboard.classList.toggle("sidebar-collapsed");

            const isCollapsed =
                dashboard.classList.contains("sidebar-collapsed");

            sidebarToggle.setAttribute(
                "aria-label",
                isCollapsed ? "Expand sidebar" : "Collapse sidebar"
            );

            const toggleIcon =
                sidebarToggle.querySelector(".toggle-icon");

            if (toggleIcon) {
                toggleIcon.textContent = isCollapsed ? "☰" : "✕";
            }
        });
    }

    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    sidebarLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            sidebarLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });
}


// ==========================================
// PASS ROUTE ID TO VERIFICATION PAGE
// ==========================================

function initialiseVerificationNavigation() {
    const startVerificationButton =
        document.querySelector(".start-verification-button");

    if (!startVerificationButton) {
        return;
    }

    if (!routeId) {
        startVerificationButton.addEventListener("click", function (event) {
            event.preventDefault();

            alert("No route ID was provided. Please return to the routes list.");
        });

        return;
    }

    startVerificationButton.href =
        `VerifyRoute.html?routeId=${encodeURIComponent(routeId)}`;
}


// ==========================================
// LOGOUT
// ==========================================

function initialiseLogout() {
    const logoutButton = document.querySelector(".logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");

            window.location.replace("AdminSignIn.html");
        });
    }
}


// ==========================================
// NOTIFICATIONS
// ==========================================

function initialiseNotifications() {
    const notificationButton =
        document.querySelector(".notification-button");

    if (notificationButton) {
        notificationButton.addEventListener("click", function () {
            alert("Notifications will be available here.");
        });
    }
}


// ==========================================
// ADMIN PROFILE
// ==========================================

function initialiseAdminProfile() {
    const topbarAvatar = document.querySelector(".topbar-avatar");

    if (topbarAvatar) {
        topbarAvatar.addEventListener("click", function () {
            alert("Admin profile settings will be available here.");
        });
    }
}


// ==========================================
// INITIALISE PAGE
// ==========================================

async function initialiseRouteDetails() {
    const isAuthenticated = await verifyAdminAccess();

    if (!isAuthenticated) {
        return;
    }

    initialiseSidebar();
    initialiseVerificationNavigation();
    initialiseLogout();
    initialiseNotifications();
    initialiseAdminProfile();
}

initialiseRouteDetails();