// SIDEBAR TOGGLE
const dashboard = document.querySelector(".admin-dashboard");
const sidebarToggle = document.querySelector(".sidebar-toggle");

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


// REPORT TABS AND SEARCH
const reportTabs = document.querySelectorAll(".report-tab");
const reportRows = document.querySelectorAll(".reports-table-body tr");
const searchInput = document.querySelector(".reports-search-input");
const noReportsMessage = document.querySelector(".no-reports-message");

let activeReportStatus = "open";


// FILTER REPORTS
function filterReports() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleReports = 0;

    reportRows.forEach(function (row) {

        const reportStatus = row.dataset.status;
        const reportText = row.textContent.toLowerCase();

        const matchesStatus = reportStatus === activeReportStatus;
        const matchesSearch = reportText.includes(searchValue);

        if (matchesStatus && matchesSearch) {
            row.style.display = "";
            visibleReports++;
        } else {
            row.style.display = "none";
        }

    });

    noReportsMessage.hidden = visibleReports !== 0;

}


// TAB CLICK EVENTS
reportTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        reportTabs.forEach(function (item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        activeReportStatus = tab.dataset.status;

        filterReports();

    });

});


// SEARCH INPUT EVENT
searchInput.addEventListener("input", function () {
    filterReports();
});


// INITIAL REPORT FILTER
filterReports();


// REVIEW BUTTON PLACEHOLDER
const reviewButtons = document.querySelectorAll(".review-report-button");

reviewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const reportRow = button.closest("tr");
        const reportName = reportRow.querySelector(".report-name").textContent;
        const reportId = reportRow.querySelector(".report-id").textContent;

        alert(
            "You selected: " + reportName + "\n" +
            "Report ID: " + reportId +
            "\n\nThe report details page will be connected here."
        );

    });

});