// SIDEBAR COLLAPSE

const dashboard = document.querySelector(".admin-dashboard");
const sidebarToggle = document.querySelector(".sidebar-toggle");

sidebarToggle.addEventListener("click", function () {

    dashboard.classList.toggle("sidebar-collapsed");

    const isCollapsed =
        dashboard.classList.contains("sidebar-collapsed");

    sidebarToggle.setAttribute(
        "aria-label",
        isCollapsed ? "Expand sidebar" : "Collapse sidebar"
    );

    sidebarToggle.querySelector(".toggle-icon").textContent =
        isCollapsed ? "☰" : "✕";

});


// SIDEBAR NAVIGATION ACTIVE STATE

const sidebarLinks = document.querySelectorAll(".sidebar-link");

sidebarLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        sidebarLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ROUTE TABS

const routeTabs = document.querySelectorAll(".route-tab");
const routeRows = document.querySelectorAll(".routes-table-body tr");
const searchInput = document.querySelector(".route-search-input");
const emptyState = document.querySelector(".empty-state");
const resultsCount = document.querySelector(".results-count");

let activeStatus = "Pending";


// FILTER ROUTES

function filterRoutes() {

    const searchTerm = searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    routeRows.forEach(function (row) {

        const routeStatus = row.dataset.status;
        const routeSearch = row.dataset.search || "";

        const matchesStatus = routeStatus === activeStatus;
        const matchesSearch = routeSearch.includes(searchTerm);

        const shouldDisplay = matchesStatus && matchesSearch;

        row.hidden = !shouldDisplay;

        if (shouldDisplay) {
            visibleCount++;
        }

    });

    emptyState.hidden = visibleCount !== 0;

    resultsCount.textContent =
        `Showing ${visibleCount} ${activeStatus.toLowerCase()} routes`;

}


// SWITCH BETWEEN TABS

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

searchInput.addEventListener("input", filterRoutes);


// LOGOUT PLACEHOLDER

const logoutButton = document.querySelector(".logout-button");

logoutButton.addEventListener("click", function () {

    alert(
        "Admin logout will be connected when authentication is implemented."
    );

});


// NOTIFICATION PLACEHOLDER

const notificationButton = document.querySelector(".notification-button");

notificationButton.addEventListener("click", function () {

    alert(
        "Notifications will be connected when the notification feature is implemented."
    );

});


// ADMIN PROFILE PLACEHOLDER

const topbarAvatar = document.querySelector(".topbar-avatar");

topbarAvatar.addEventListener("click", function () {

    alert("Admin profile settings will be available here.");

});

// ROUTE PUBLISHED FEEDBACK
const publishedFeedback = document.querySelector(".route-published-feedback");
const feedbackDescription = document.querySelector(".feedback-description");
const dismissFeedbackButton = document.querySelector(".dismiss-feedback-button");

const publishedMessage = sessionStorage.getItem("routePublished");

if (publishedMessage && publishedFeedback) {
    feedbackDescription.textContent = publishedMessage;
    publishedFeedback.hidden = false;

    sessionStorage.removeItem("routePublished");
}

// DISMISS FEEDBACK
if (dismissFeedbackButton) {
    dismissFeedbackButton.addEventListener("click", function () {
        publishedFeedback.hidden = true;
    });
}

// ROUTE REJECTED FEEDBACK
const rejectedFeedback = document.querySelector(".route-rejected-feedback");
const rejectedFeedbackDescription = document.querySelector(
    ".rejected-feedback-description"
);
const dismissRejectedFeedbackButton = document.querySelector(
    ".dismiss-rejected-feedback-button"
);

const rejectedMessage = sessionStorage.getItem("routeRejected");

if (rejectedMessage && rejectedFeedback) {
    rejectedFeedbackDescription.textContent = rejectedMessage;
    rejectedFeedback.hidden = false;

    sessionStorage.removeItem("routeRejected");
}

// DISMISS REJECTION FEEDBACK
if (dismissRejectedFeedbackButton) {
    dismissRejectedFeedbackButton.addEventListener("click", function () {
        rejectedFeedback.hidden = true;
    });
}

// INITIAL PAGE LOAD

filterRoutes();