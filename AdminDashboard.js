const API_BASE_URL = "https://movenaija.onrender.com/api/v1";


// Check admin authentication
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
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Authentication failed");
        }

        const data = await response.json();
        const currentUser = data.user || data;

        if (String(currentUser.role).toUpperCase() !== "ADMIN") {
            throw new Error("Administrator access required");
        }

        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        return true;

    } catch (error) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.replace("AdminSignIn.html");
        return false;
    }
}


// Load dashboard analytics
async function loadDashboardAnalytics() {
    const token = localStorage.getItem("authToken");
    const pendingRoutesCount = document.querySelector(".pending-routes-count");

    if (!token || !pendingRoutesCount) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/analytics/summary`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load dashboard analytics.");
        }

        const data = await response.json();

        if (!data.success || !data.analytics) {
            throw new Error("Invalid analytics response.");
        }

        const pendingCount = data.analytics.pendingModerationCount;

        pendingRoutesCount.textContent = `${pendingCount} pending`;

    } catch (error) {
        console.error("Dashboard analytics error:", error);
        pendingRoutesCount.textContent = "Unavailable";
    }
}


// Initialise dashboard
async function initialiseDashboard() {

    const isAuthenticated = await verifyAdminAccess();

    if (!isAuthenticated) {
        return;
    }

    // Load analytics after authentication succeeds
    await loadDashboardAnalytics();


    // Sidebar toggle
    const dashboard = document.querySelector(".admin-dashboard");
    const sidebarToggle = document.querySelector(".sidebar-toggle");

    if (dashboard && sidebarToggle) {
        sidebarToggle.addEventListener("click", function () {
            dashboard.classList.toggle("sidebar-collapsed");

            const isCollapsed = dashboard.classList.contains("sidebar-collapsed");

            sidebarToggle.setAttribute(
                "aria-label",
                isCollapsed ? "Expand sidebar" : "Collapse sidebar"
            );

            sidebarToggle.querySelector(".toggle-icon").textContent =
                isCollapsed ? "☰" : "✕";
        });
    }


    // Sidebar navigation active state
    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    sidebarLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            sidebarLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });


    // Logout
    const logoutButton = document.querySelector(".logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");

            window.location.replace("AdminSignIn.html");
        });
    }


    // Notification placeholder
    const notificationButton = document.querySelector(".notification-button");

    if (notificationButton) {
        notificationButton.addEventListener("click", function () {
            alert("Notifications will be available here.");
        });
    }


    // Admin profile placeholder
    const topbarAvatar = document.querySelector(".topbar-avatar");

    if (topbarAvatar) {
        topbarAvatar.addEventListener("click", function () {
            alert("Admin profile settings will be available here.");
        });
    }
}


// Start dashboard
initialiseDashboard();