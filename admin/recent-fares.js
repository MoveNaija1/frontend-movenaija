document.addEventListener("DOMContentLoaded", function () {

    // GET PAGE ELEMENTS
    const tableBody = document.getElementById("faresTableBody");
    const searchInput = document.getElementById("fareSearch");
    const tabs = document.querySelectorAll(".fare-tab");

    const modal = document.getElementById("fareReviewModal");
    const modalDetails = document.getElementById("fareModalDetails");
    const officialFareInput = document.getElementById("officialFareInput");

    const closeModalButton = document.getElementById("closeFareModal");
    const makeOfficialButton = document.getElementById("makeOfficialButton");
    const clearFareButton = document.getElementById("clearFareButton");

    const notification = document.getElementById("fareNotification");
    const notificationTitle = document.getElementById("notificationTitle");
    const notificationMessage = document.getElementById("notificationMessage");
    const notificationSymbol = document.getElementById("notificationSymbol");
    const closeNotification = document.getElementById("closeNotification");

    const flaggedTabCount = document.getElementById("flaggedTabCount");
    const sidebarFareCount = document.getElementById("sidebarFareCount");
    const emptyMessage = document.getElementById("emptyFaresMessage");

    // CHECK THAT THE IMPORTANT ELEMENTS EXIST
    if (!tableBody || !modal || !searchInput) {
        console.error("Recent Rider Fares page elements are missing.");
        return;
    }

    let currentTab = "flagged";
    let selectedRow = null;

    // RESTORE SAVED DATA
    const storageKey = "moveNaijaRecentFares";

    let savedData = {};

    try {
        savedData = JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch (error) {
        savedData = {};
    }

    const rows = Array.from(tableBody.querySelectorAll("tr"));

    // APPLY PREVIOUSLY SAVED CHANGES
    rows.forEach(function (row) {

        const route = row.querySelector(".route-cell strong").textContent.trim();
        const saved = savedData[route];

        if (saved) {
            row.dataset.status = saved.status;

            if (saved.officialFare) {
                row.querySelector(".official-fare").textContent =
                    saved.officialFare;
            }

            if (saved.reportedFare) {
                row.querySelector(".reported-fare").textContent =
                    saved.reportedFare;
            }
        }

    });

    // SAVE CHANGES IN THE BROWSER
    function saveData() {

        const data = {};

        rows.forEach(function (row) {

            const route = row.querySelector(".route-cell strong").textContent.trim();

            data[route] = {
                status: row.dataset.status,
                officialFare: row.querySelector(".official-fare").textContent,
                reportedFare: row.querySelector(".reported-fare").textContent
            };

        });

        localStorage.setItem(storageKey, JSON.stringify(data));
    }

    // COUNT FARES
    function updateCounts() {

        const flaggedRows = rows.filter(function (row) {
            return row.dataset.status === "flagged";
        });

        flaggedTabCount.textContent = flaggedRows.length;
        sidebarFareCount.textContent = flaggedRows.length;

    }

    // DISPLAY NOTIFICATION
    function showNotification(title, message, type) {

        notification.className = "fare-notification " + type;

        notificationTitle.textContent = title;
        notificationMessage.textContent = message;

        notificationSymbol.textContent =
            type === "success" ? "✓" : "ⓘ";

        notification.style.display = "flex";

    }

    // FILTER TABLE
    function filterRows() {

        const searchText = searchInput.value.toLowerCase().trim();

        let visibleCount = 0;

        rows.forEach(function (row) {

            const statusMatches = row.dataset.status === currentTab;

            const textMatches = row.textContent
                .toLowerCase()
                .includes(searchText);

            if (statusMatches && textMatches) {
                row.style.display = "";
                visibleCount++;
            } else {
                row.style.display = "none";
            }

        });

        emptyMessage.style.display =
            visibleCount === 0 ? "block" : "none";

        updateCounts();

    }

    // SWITCH TABS
    tabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            tabs.forEach(function (item) {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            currentTab = tab.dataset.tab;

            filterRows();

        });

    });

    // SEARCH ROUTES
    searchInput.addEventListener("input", filterRows);

    // OPEN REVIEW MODAL
    tableBody.addEventListener("click", function (event) {

        const reviewButton = event.target.closest(".review-button");

        if (!reviewButton) return;

        selectedRow = reviewButton.closest("tr");

        const route = selectedRow.querySelector(
            ".route-cell strong"
        ).textContent;

        const vehicle = selectedRow.querySelector(
            ".vehicle-tag"
        ).textContent;

        const officialFare = selectedRow.querySelector(
            ".official-fare"
        ).textContent;

        const reportedFare = selectedRow.querySelector(
            ".reported-fare"
        ).textContent;

        const confirmations = selectedRow.children[4].textContent;

        modalDetails.innerHTML = `
            <strong>Route:</strong> ${route}<br>
            <strong>Vehicle:</strong> ${vehicle}<br>
            <strong>Official fare:</strong> ${officialFare}<br>
            <strong>Reported fare:</strong> ${reportedFare}<br>
            <strong>Confirmations:</strong> ${confirmations}
        `;

        officialFareInput.value = officialFare.replace(/[₦,]/g, "");

        modal.classList.add("show");

    });

    // CLOSE MODAL
    function closeModal() {
        modal.classList.remove("show");
        selectedRow = null;
    }

    closeModalButton.addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeModal();
        }

    });

    // MAKE FARE OFFICIAL
    makeOfficialButton.addEventListener("click", function () {

        if (!selectedRow) return;

        const newFare = Number(officialFareInput.value);

        if (!Number.isFinite(newFare) || newFare <= 0) {
            alert("Please enter a valid official fare.");
            officialFareInput.focus();
            return;
        }

        const route = selectedRow.querySelector(
            ".route-cell strong"
        ).textContent;

        const formattedFare = "₦" + newFare.toLocaleString("en-NG");

        selectedRow.querySelector(".official-fare").textContent =
            formattedFare;

        selectedRow.dataset.status = "official";

        saveData();
        updateCounts();
        closeModal();

        showNotification(
            "Fare made official",
            route + " fare is now " + formattedFare +
            " and commuters will see the updated fare.",
            "success"
        );

        filterRows();

    });

    // CLEAR REPORTED FARE
    clearFareButton.addEventListener("click", function () {

        if (!selectedRow) return;

        const route = selectedRow.querySelector(
            ".route-cell strong"
        ).textContent;

        const officialFare = selectedRow.querySelector(
            ".official-fare"
        ).textContent;

        selectedRow.dataset.status = "cleared";

        saveData();
        updateCounts();
        closeModal();

        showNotification(
            "Fare signal cleared",
            "The flagged fare for " + route +
            " was cleared. The official fare stays at " +
            officialFare + ".",
            "info"
        );

        filterRows();

    });

    // CLOSE NOTIFICATION
    closeNotification.addEventListener("click", function () {
        notification.style.display = "none";
    });

    // INITIAL PAGE DISPLAY
    filterRows();

});