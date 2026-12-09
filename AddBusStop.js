const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

// Page elements
const busStopForm = document.querySelector("#bus-stop-form");
const submitButton = document.querySelector("#submit-stop-button");
const messageBox = document.querySelector("#form-message");

const stopNameInput = document.querySelector("#stop-name");
const landmarkInput = document.querySelector("#nearby-landmark");
const coordinatesInput = document.querySelector("#coordinates");
const lgaInput = document.querySelector("#stop-lga");

const stopIdSummary = document.querySelector("#summary-stop-id");
const addedBySummary = document.querySelector("#summary-added-by");
const duplicateSummary = document.querySelector("#summary-duplicate");
const dateSummary = document.querySelector("#summary-date");
const statusSummary = document.querySelector("#summary-status");


// Display messages
function showMessage(message, type = "error") {
    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = `form-message ${type}`;
    messageBox.style.display = "block";
}

function clearMessage() {
    if (!messageBox) return;

    messageBox.textContent = "";
    messageBox.style.display = "none";
}


// Current date
function setSummaryDate() {
    if (!dateSummary) return;

    dateSummary.textContent = new Date().toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// Initial summary values
function initialiseSummary() {
    if (stopIdSummary) {
        stopIdSummary.textContent = "Generated on submit";
    }

    if (duplicateSummary) {
        duplicateSummary.textContent = "Not checked";
    }

    if (statusSummary) {
        statusSummary.textContent = "Not submitted";
    }

    setSummaryDate();
}


// Parse coordinates
function parseCoordinates(value) {
    const parts = value.split(",").map(part => part.trim());

    if (parts.length !== 2) {
        throw new Error(
            "Enter coordinates in this format: latitude, longitude."
        );
    }

    const latitude = Number(parts[0]);
    const longitude = Number(parts[1]);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        throw new Error("Please enter valid numeric coordinates.");
    }

    if (latitude < -90 || latitude > 90) {
        throw new Error("Latitude must be between -90 and 90.");
    }

    if (longitude < -180 || longitude > 180) {
        throw new Error("Longitude must be between -180 and 180.");
    }

    return { latitude, longitude };
}


// API request helper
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
        throw new Error("Your session has expired. Please sign in again.");
    }

    if (!response.ok || data.success === false) {
        throw new Error(data.message || "Something went wrong. Please try again.");
    }

    return data;
}


// Verify administrator access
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

        // Save the authenticated administrator
        localStorage.setItem("currentUser", JSON.stringify(user));

        // Keep the dashboard display consistent
        const adminName = document.querySelector(".admin-name");
        const adminAvatar = document.querySelector(".admin-avatar");
        const topbarAvatar = document.querySelector(".topbar-avatar");

        if (adminName) {
            adminName.textContent = "Admin";
        }

        if (adminAvatar) {
            adminAvatar.textContent = "AD";
        }

        if (topbarAvatar) {
            topbarAvatar.textContent = "AD";
        }

        // The summary reflects the actual logged-in administrator
        if (addedBySummary) {
            addedBySummary.textContent =
                user.fullName || user.name || user.email || "Admin";
        }

        return true;

    } catch (error) {
        console.error("Admin verification failed:", error);

        if (error.message !== "Your session has expired. Please sign in again.") {
            showMessage("Unable to verify your administrator account.");
        }

        return false;
    }
}


// Create bus stop
async function createBusStop(event) {
    event.preventDefault();
    clearMessage();

    const name = stopNameInput?.value.trim();
    const landmark = landmarkInput?.value.trim() || "";
    const coordinates = coordinatesInput?.value.trim();

    if (!name) {
        showMessage("Please enter the bus stop name.");
        return;
    }

    if (!coordinates) {
        showMessage("Please enter the bus stop coordinates.");
        return;
    }

    if (lgaInput && !lgaInput.value) {
        showMessage("Please select a Local Government Area.");
        return;
    }

    let parsedCoordinates;

    try {
        parsedCoordinates = parseCoordinates(coordinates);
    } catch (error) {
        showMessage(error.message);
        return;
    }

    const token = localStorage.getItem("authToken");

    if (!token) {
        showMessage("Your session has expired. Please sign in again.");
        window.location.href = "AdminSignIn.html";
        return;
    }

    // Only send fields supported by the documented API
    const payload = {
        name,
        latitude: parsedCoordinates.latitude,
        longitude: parsedCoordinates.longitude,
        aliases: landmark ? [landmark] : []
    };

    try {
        submitButton.disabled = true;
        submitButton.textContent = "Publishing...";

        const data = await apiRequest("/stops", {
            method: "POST",
            body: JSON.stringify(payload)
        });

        if (!data.success || !data.stop || !data.stop.id) {
            throw new Error(
                "The stop may have been created, but the server did not return its ID."
            );
        }

        const createdStop = data.stop;

        // Update summary using the actual backend response
        if (stopIdSummary) {
            stopIdSummary.textContent = createdStop.id;
        }

        if (statusSummary) {
            statusSummary.textContent = "Published on submit";
        }

        if (duplicateSummary) {
            duplicateSummary.textContent = "Not checked";
        }

        setSummaryDate();

        showMessage(
            `Bus stop "${createdStop.name}" was successfully created.`,
            "success"
        );

        // Reset the form after successful creation
        busStopForm.reset();

        console.log("Created bus stop:", createdStop);

    } catch (error) {
        console.error("Create bus stop error:", error);
        showMessage(error.message || "Unable to create the bus stop.");

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Publish Stop";
    }
}


// Sidebar and navigation
function initialiseNavigation() {
    const sidebarToggle = document.querySelector(".sidebar-toggle");
    const dashboard = document.querySelector(".admin-dashboard");

    sidebarToggle?.addEventListener("click", () => {
        dashboard?.classList.toggle("sidebar-collapsed");
    });

    document.querySelectorAll(".sidebar-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".sidebar-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    document.querySelector(".logout-button")?.addEventListener("click", () => {
        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.href = "AdminSignIn.html";
    });
}


// Start page
async function initialisePage() {
    initialiseSummary();
    initialiseNavigation();

    const isAdmin = await verifyAdminAccess();

    if (!isAdmin) return;

    busStopForm?.addEventListener("submit", createBusStop);
}

initialisePage();