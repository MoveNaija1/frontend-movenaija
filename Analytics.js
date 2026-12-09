const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

let analyticsData = {};
let selectedPeriod = "30";


// ELEMENTS
const dashboard = document.querySelector(".admin-dashboard");
const sidebarToggle = document.querySelector(".sidebar-toggle");
const logoutButton = document.querySelector(".logout-button");
const exportButton = document.querySelector(".export-report-button");


// API REQUEST
async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("authToken");

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers
        }
    });

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("The server returned an invalid response.");
    }

    if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.href = "AdminSignIn.html";
        throw new Error("Your session has expired.");
    }

    if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to retrieve analytics.");
    }

    return data;
}


// VERIFY ADMIN ACCESS
async function verifyAdminAccess() {
    const token = localStorage.getItem("authToken");

    if (!token) {
        window.location.href = "AdminSignIn.html";
        return false;
    }

    try {
        const data = await apiRequest("/auth/me", {
            method: "GET"
        });

        const user = data.user || data;

        if (!user || user.role !== "ADMIN") {
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");

            window.location.href = "AdminSignIn.html";
            return false;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));

        const adminName = document.querySelector(".admin-name");
        const adminAvatar = document.querySelector(".admin-avatar");
        const topbarAvatar = document.querySelector(".topbar-avatar");

        if (adminName) adminName.textContent = "Admin";
        if (adminAvatar) adminAvatar.textContent = "AD";
        if (topbarAvatar) topbarAvatar.textContent = "AD";

        return true;

    } catch (error) {
        console.error("Admin verification error:", error);

        if (error.message !== "Your session has expired.") {
            alert("Unable to verify your administrator account.");
        }

        return false;
    }
}


// FORMAT NUMBERS
function formatNumber(value) {
    if (value === null || value === undefined || value === "") {
        return "--";
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return "--";
    }

    return number.toLocaleString("en-NG");
}


// UPDATE METRIC CARD
function updateMetric(metricName, value) {
    const element = document.querySelector(
        `[data-metric="${metricName}"]`
    );

    if (element) {
        element.textContent = formatNumber(value);
    }
}


// UPDATE PENDING ROUTE COUNTS
function updatePendingRoutesCount(value) {
    document.querySelectorAll(".pending-routes-count").forEach(element => {
        element.textContent = formatNumber(value);
    });
}


// UPDATE LAST UPDATED TIME
function updateLastUpdated() {
    const element = document.querySelector(".last-updated");

    if (!element) return;

    const now = new Date();

    element.textContent = `Data updated today, ${now.toLocaleTimeString(
        "en-NG",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }
    )}`;
}


// LOAD ANALYTICS
async function loadAnalytics() {
    try {
        const data = await apiRequest("/analytics/summary", {
            method: "GET"
        });

        analyticsData = data.analytics || {};

        updateMetric(
            "contributions",
            analyticsData.weeklyContributions
        );

        updatePendingRouteCountsFromAnalytics();

        updateLastUpdated();

        console.log("Analytics loaded:", analyticsData);

    } catch (error) {
        console.error("Analytics loading error:", error);

        const lastUpdated = document.querySelector(".last-updated");

        if (lastUpdated) {
            lastUpdated.textContent = "Unable to update analytics";
        }
    }
}


// UPDATE ROUTE COUNTS
function updatePendingRouteCountsFromAnalytics() {
    if (analyticsData.pendingModerationCount !== undefined) {
        updatePendingRoutesCount(
            analyticsData.pendingModerationCount
        );
    }
}


// SIDEBAR COLLAPSE
function initialiseSidebar() {
    if (!dashboard || !sidebarToggle) {
        console.error("Sidebar or toggle button was not found.");
        return;
    }

    sidebarToggle.setAttribute("aria-expanded", "true");

    sidebarToggle.addEventListener("click", () => {
        const isCollapsed = dashboard.classList.toggle(
            "sidebar-collapsed"
        );

        sidebarToggle.setAttribute(
            "aria-expanded",
            String(!isCollapsed)
        );
    });
}


// DATE FILTERS
function initialiseDateFilters() {
    const filterButtons = document.querySelectorAll(
        ".date-filter-button"
    );

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectedPeriod = button.dataset.period;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            updateComparisonLabels();

            console.log(
                `Selected analytics period: Last ${selectedPeriod} days`
            );
        });
    });
}


// UPDATE COMPARISON LABELS
function updateComparisonLabels() {
    document.querySelectorAll(".metric-comparison").forEach(element => {
        element.textContent = `Selected period: last ${selectedPeriod} days`;
    });
}


// LOGOUT
function initialiseLogout() {
    if (!logoutButton) return;

    logoutButton.addEventListener("click", () => {
        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.href = "AdminSignIn.html";
    });
}


// CSV VALUE ESCAPING
function escapeCSV(value) {
    const safeValue = String(value ?? "--").replace(/"/g, '""');
    return `"${safeValue}"`;
}


// EXPORT ANALYTICS REPORT
function exportAnalyticsReport() {
    const rows = [
        ["MoveNaija Analytics Report"],
        ["Generated on", new Date().toLocaleString("en-NG")],
        [],
        ["Metric", "Value"],
        [
            "Route searches",
            document.querySelector('[data-metric="route-searches"]')?.textContent || "--"
        ],
        [
            "Active commuters",
            document.querySelector('[data-metric="active-commuters"]')?.textContent || "--"
        ],
        [
            "Weekly contributions",
            document.querySelector('[data-metric="contributions"]')?.textContent || "--"
        ],
        [
            "Problem reports",
            document.querySelector('[data-metric="problem-reports"]')?.textContent || "--"
        ],
        [
            "Routes awaiting review",
            analyticsData.pendingModerationCount ?? "--"
        ],
        [],
        ["Selected date filter", `Last ${selectedPeriod} days`]
    ];

    const csvContent = rows
        .map(row => row.map(escapeCSV).join(","))
        .join("\r\n");

    try {
        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const downloadUrl = URL.createObjectURL(blob);
        const downloadLink = document.createElement("a");

        downloadLink.href = downloadUrl;
        downloadLink.download = `MoveNaija-Analytics-${new Date()
            .toISOString()
            .slice(0, 10)}.csv`;

        downloadLink.style.display = "none";

        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();

        window.setTimeout(() => {
            URL.revokeObjectURL(downloadUrl);
        }, 1000);

        exportButton.textContent = "Report exported";

        window.setTimeout(() => {
            exportButton.textContent = "Export report";
        }, 2000);

    } catch (error) {
        console.error("Export error:", error);
        alert("Unable to export the report. Please try again.");
    }
}


// EXPORT BUTTON
function initialiseExport() {
    if (!exportButton) {
        console.error("Export button was not found.");
        return;
    }

    exportButton.addEventListener("click", exportAnalyticsReport);
}


// INITIALISE PAGE
async function initialisePage() {
    initialiseSidebar();
    initialiseDateFilters();
    initialiseLogout();
    initialiseExport();

    const isAdmin = await verifyAdminAccess();

    if (!isAdmin) return;

    await loadAnalytics();
}

initialisePage();