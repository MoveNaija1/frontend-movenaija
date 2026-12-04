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


// LOGOUT PLACEHOLDER

const logoutButton = document.querySelector(".logout-button");

logoutButton.addEventListener("click", function () {

    alert("Admin logout will be connected when authentication is implemented.");

});


// NOTIFICATION PLACEHOLDER

const notificationButton = document.querySelector(".notification-button");

notificationButton.addEventListener("click", function () {

    alert("Notifications will be connected when the notification feature is implemented.");

});


// ADMIN PROFILE PLACEHOLDER

const topbarAvatar = document.querySelector(".topbar-avatar");

topbarAvatar.addEventListener("click", function () {

    alert("Admin profile settings will be available here.");

});


// START VERIFICATION

const startVerificationButton =
    document.querySelector(".start-verification-button");

startVerificationButton.addEventListener("click", function () {
});