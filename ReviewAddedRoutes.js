const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

// ==========================================
// SIDEBAR
// ==========================================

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

        const toggleIcon = sidebarToggle.querySelector(".toggle-icon");

        if (toggleIcon) {
            toggleIcon.textContent = isCollapsed ? "☰" : "✕";
        }
    });
}


// ==========================================
// SIDEBAR ACTIVE NAVIGATION
// ==========================================

const sidebarLinks = document.querySelectorAll(".sidebar-link");

sidebarLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        sidebarLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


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
        console.error("Admin authentication error:", error);

        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.replace("AdminSignIn.html");
        return false;
    }
}


// ==========================================
// PENDING ROUTES COUNT
// ==========================================

async function loadPendingRoutesCount() {
    const token = localStorage.getItem("authToken");

    const pendingCountElements =
        document.querySelectorAll(".pending-routes-count");

    if (!token || pendingCountElements.length === 0) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/analytics/summary`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Unable to load pending routes count.");
        }

        const data = await response.json();

        if (!data.success || !data.analytics) {
            throw new Error("Invalid analytics response.");
        }

        const count = data.analytics.pendingModerationCount;

        pendingCountElements.forEach(function (element) {
            element.textContent = count;
        });

    } catch (error) {
        console.error("Pending routes count error:", error);
    }
}


// ==========================================
// ROUTE TABS AND SEARCH
// ==========================================

const routeTabs = document.querySelectorAll(".route-tab");

const routeRows = document.querySelectorAll(
    ".routes-table-body tr"
);

const searchInput = document.querySelector(".route-search-input");
const emptyState = document.querySelector(".empty-state");
const resultsCount = document.querySelector(".results-count");

let activeStatus = "Pending";


function filterRoutes() {
    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    let visibleCount = 0;

    routeRows.forEach(function (row) {
        const routeStatus = row.dataset.status;
        const routeSearch = row.dataset.search || "";

        const matchesStatus = routeStatus === activeStatus;
        const matchesSearch = routeSearch.toLowerCase().includes(searchTerm);

        const shouldDisplay = matchesStatus && matchesSearch;

        row.hidden = !shouldDisplay;

        if (shouldDisplay) {
            visibleCount++;
        }
    });

    if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
    }

    if (resultsCount) {
        resultsCount.textContent =
            `Showing ${visibleCount} ${activeStatus.toLowerCase()} routes`;
    }
}


// SWITCH TABS

routeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        routeTabs.forEach(function (item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        activeStatus = tab.dataset.status;

        filterRoutes();
    });
});


// SEARCH ROUTES

if (searchInput) {
    searchInput.addEventListener("input", filterRoutes);
}


// ==========================================
// PASS ROUTE ID TO ROUTE DETAILS PAGE
// ==========================================

routeRows.forEach(function (row) {
    const rowLinks = row.querySelectorAll("a[href]");

    let routeId = row.dataset.routeId || null;

    // Find an existing route ID in one of the row's links.
    rowLinks.forEach(function (link) {
        if (!routeId) {
            const linkUrl = new URL(link.href, window.location.href);
            routeId = linkUrl.searchParams.get("routeId");
        }
    });

    // Reuse the existing ID for links opening route details.
    if (routeId) {
        rowLinks.forEach(function (link) {
            if (link.href.includes("RouteReviewDetails.html")) {
                const linkUrl = new URL(link.href, window.location.href);

                linkUrl.searchParams.set("routeId", routeId);

                link.href = linkUrl.pathname + linkUrl.search;
            }
        });
    }
});


// ==========================================
// LOGOUT
// ==========================================

const logoutButton = document.querySelector(".logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.replace("AdminSignIn.html");
    });
}


// ==========================================
// NOTIFICATIONS
// ==========================================

const notificationButton =
    document.querySelector(".notification-button");

if (notificationButton) {
    notificationButton.addEventListener("click", function () {
        alert("Notifications will be available here.");
    });
}


// ==========================================
// ADMIN PROFILE
// ==========================================

const topbarAvatar = document.querySelector(".topbar-avatar");

if (topbarAvatar) {
    topbarAvatar.addEventListener("click", function () {
        alert("Admin profile settings will be available here.");
    });
}


// ==========================================
// APPROVAL FEEDBACK
// ==========================================

const publishedFeedback =
    document.querySelector(".route-published-feedback");

const feedbackDescription =
    document.querySelector(".feedback-description");

const dismissFeedbackButton =
    document.querySelector(".dismiss-feedback-button");

const publishedMessage =
    sessionStorage.getItem("routePublished");

if (publishedMessage && publishedFeedback && feedbackDescription) {
    feedbackDescription.textContent = publishedMessage;
    publishedFeedback.hidden = false;

    sessionStorage.removeItem("routePublished");
}

if (dismissFeedbackButton && publishedFeedback) {
    dismissFeedbackButton.addEventListener("click", function () {
        publishedFeedback.hidden = true;
    });
}


// ==========================================
// REJECTION FEEDBACK
// ==========================================

const rejectedFeedback =
    document.querySelector(".route-rejected-feedback");

const rejectedFeedbackDescription =
    document.querySelector(".rejected-feedback-description");

const dismissRejectedFeedbackButton =
    document.querySelector(".dismiss-rejected-feedback-button");

const rejectedMessage =
    sessionStorage.getItem("routeRejected");

if (
    rejectedMessage &&
    rejectedFeedback &&
    rejectedFeedbackDescription
) {
    rejectedFeedbackDescription.textContent = rejectedMessage;
    rejectedFeedback.hidden = false;

    sessionStorage.removeItem("routeRejected");
}

if (dismissRejectedFeedbackButton && rejectedFeedback) {
    dismissRejectedFeedbackButton.addEventListener("click", function () {
        rejectedFeedback.hidden = true;
    });
}


// ==========================================
// INITIALISE PAGE
// ==========================================

async function initialiseReviewPage() {
    const isAuthenticated = await verifyAdminAccess();

    if (!isAuthenticated) {
        return;
    }

    await loadPendingRoutesCount();

    filterRoutes();
}

initialiseReviewPage();