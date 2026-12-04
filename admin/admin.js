// Move Naija Admin

document.addEventListener("DOMContentLoaded", function () {

    // ===============================
    // ADD BUS STOP ELEMENTS
    // ===============================

    const addBusStopButton =
        document.getElementById("addBusStopButton");

    const busStopModal =
        document.getElementById("busStopModal");

    const closeBusStopModal =
        document.getElementById("closeBusStopModal");

    const cancelBusStop =
        document.getElementById("cancelBusStop");

    const saveBusStopButton =
        document.getElementById("saveBusStopButton");

    const busStopName =
        document.getElementById("busStopName");

    const busStopArea =
        document.getElementById("busStopArea");

    const busStopLandmark =
        document.getElementById("busStopLandmark");

    const table =
        document.getElementById("busStopsTable");

    const searchInput =
        document.getElementById("searchBusStops");


    // ===============================
    // EDIT BUS STOP ELEMENTS
    // ===============================

    const editBusStopModal =
        document.getElementById("editBusStopModal");

    const closeEditBusStopModal =
        document.getElementById("closeEditBusStopModal");

    const cancelEditBusStop =
        document.getElementById("cancelEditBusStop");

    const saveEditBusStop =
        document.getElementById("saveEditBusStop");

    const editBusStopName =
        document.getElementById("editBusStopName");

    const editBusStopArea =
        document.getElementById("editBusStopArea");

    const editBusStopLandmark =
        document.getElementById("editBusStopLandmark");


    // This stores the row currently being edited
    let rowBeingEdited = null;


    // ===============================
    // OPEN ADD BUS STOP MODAL
    // ===============================

    if (addBusStopButton) {

        addBusStopButton.addEventListener("click", function () {

            busStopModal.classList.add("show");

            busStopName.focus();

        });

    }


    // ===============================
    // CLOSE ADD BUS STOP MODAL
    // ===============================

    function closeAddModal() {

        busStopModal.classList.remove("show");

        busStopName.value = "";
        busStopArea.value = "";
        busStopLandmark.value = "";

    }


    if (closeBusStopModal) {

        closeBusStopModal.addEventListener(
            "click",
            closeAddModal
        );

    }


    if (cancelBusStop) {

        cancelBusStop.addEventListener(
            "click",
            closeAddModal
        );

    }


    // ===============================
    // ADD NEW BUS STOP
    // ===============================

    if (saveBusStopButton) {

        saveBusStopButton.addEventListener(
            "click",
            function () {

                const name =
                    busStopName.value.trim();

                const area =
                    busStopArea.value.trim();

                const landmark =
                    busStopLandmark.value.trim();


                if (name === "") {

                    alert(
                        "Please enter the bus stop name."
                    );

                    busStopName.focus();

                    return;

                }


                if (area === "") {

                    alert(
                        "Please enter the Area (LGA)."
                    );

                    busStopArea.focus();

                    return;

                }


                if (landmark === "") {

                    alert(
                        "Please enter the nearby landmark."
                    );

                    busStopLandmark.focus();

                    return;

                }


                const newRow =
                    document.createElement("tr");


                newRow.innerHTML = `
                    <td>
                        <strong>${name}</strong>
                        <small>NEW</small>
                    </td>

                    <td>${area}</td>

                    <td>${landmark}</td>

                    <td>Admin</td>

                    <td>
                        ${new Date().toLocaleDateString(
                            "en-GB",
                            {
                                day: "2-digit",
                                month: "short",
                                year: "numeric"
                            }
                        )}
                    </td>

                    <td>
                        <button class="edit-button">
                            ✎ Edit
                        </button>
                    </td>
                `;


                table.prepend(newRow);


                attachEditButton(
                    newRow.querySelector(".edit-button")
                );


                closeAddModal();


                alert(
                    "Bus stop added successfully."
                );

            }
        );

    }


    // ===============================
    // OPEN EDIT MODAL
    // ===============================

    function attachEditButton(button) {

        if (!button) {
            return;
        }


        button.addEventListener(
            "click",
            function () {

                const row =
                    button.closest("tr");

                if (!row) {
                    return;
                }


                rowBeingEdited = row;


                const cells =
                    row.querySelectorAll("td");


                const nameElement =
                    row.querySelector("strong");


                editBusStopName.value =
                    nameElement.textContent;


                editBusStopArea.value =
                    cells[1].textContent;


                editBusStopLandmark.value =
                    cells[2].textContent;


                editBusStopModal.classList.add(
                    "show"
                );


                editBusStopName.focus();

            }
        );

    }


    // ===============================
    // SAVE EDITED BUS STOP
    // ===============================

    if (saveEditBusStop) {

        saveEditBusStop.addEventListener(
            "click",
            function () {

                if (!rowBeingEdited) {
                    return;
                }


                const newName =
                    editBusStopName.value.trim();

                const newArea =
                    editBusStopArea.value.trim();

                const newLandmark =
                    editBusStopLandmark.value.trim();


                if (newName === "") {

                    alert(
                        "Please enter the bus stop name."
                    );

                    editBusStopName.focus();

                    return;

                }


                if (newArea === "") {

                    alert(
                        "Please enter the Area (LGA)."
                    );

                    editBusStopArea.focus();

                    return;

                }


                if (newLandmark === "") {

                    alert(
                        "Please enter the nearby landmark."
                    );

                    editBusStopLandmark.focus();

                    return;

                }


                const cells =
                    rowBeingEdited.querySelectorAll("td");


                const nameElement =
                    rowBeingEdited.querySelector("strong");


                nameElement.textContent =
                    newName;

                cells[1].textContent =
                    newArea;

                cells[2].textContent =
                    newLandmark;


                closeEditModal();


                alert(
                    "Bus stop updated successfully."
                );

            }
        );

    }


    // ===============================
    // CLOSE EDIT MODAL
    // ===============================

    function closeEditModal() {

        editBusStopModal.classList.remove(
            "show"
        );

        editBusStopName.value = "";
        editBusStopArea.value = "";
        editBusStopLandmark.value = "";

        rowBeingEdited = null;

    }


    if (closeEditBusStopModal) {

        closeEditBusStopModal.addEventListener(
            "click",
            closeEditModal
        );

    }


    if (cancelEditBusStop) {

        cancelEditBusStop.addEventListener(
            "click",
            closeEditModal
        );

    }


    // Close edit modal by clicking outside

    if (editBusStopModal) {

        editBusStopModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === editBusStopModal
                ) {

                    closeEditModal();

                }

            }
        );

    }


    // ===============================
    // SEARCH BUS STOPS
    // ===============================

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                const searchValue =
                    searchInput.value
                        .toLowerCase()
                        .trim();


                const rows =
                    table.querySelectorAll("tr");


                rows.forEach(function (row) {

                    const rowText =
                        row.textContent.toLowerCase();


                    if (
                        rowText.includes(searchValue)
                    ) {

                        row.style.display = "";

                    } else {

                        row.style.display = "none";

                    }

                });

            }
        );

    }
      
    // ===============================
// TABS
// ===============================

const tabs = document.querySelectorAll(".tab");

tabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        tabs.forEach(function (item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        const addedByMe =
            tab.textContent.includes("Added by me");

        const rows =
            table.querySelectorAll("tr");

        rows.forEach(function (row) {

            const addedBy =
                row.cells[3].textContent.trim();

            if (addedByMe) {

                if (addedBy === "Admin") {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            } else {

                row.style.display = "";

            }

        });

    });

});


    // ===============================
// PAGINATION
// ===============================

const paginationButtons =
    document.querySelectorAll(".pagination button");

const allRows =
    Array.from(table.querySelectorAll("tr"));

const rowsPerPage = 6;

let currentPage = 1;

function showPage(page) {

    const totalPages =
        Math.ceil(allRows.length / rowsPerPage);

    if (page < 1) {
        page = 1;
    }

    if (page > totalPages) {
        page = totalPages;
    }

    currentPage = page;


    allRows.forEach(function (row, index) {

        const start =
            (currentPage - 1) * rowsPerPage;

        const end =
            start + rowsPerPage;

        if (
            index >= start &&
            index < end
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });


    paginationButtons.forEach(
        function (button) {

            button.classList.remove(
                "current"
            );

        }
    );


    paginationButtons.forEach(
        function (button) {

            if (
                Number(button.textContent) ===
                currentPage
            ) {

                button.classList.add(
                    "current"
                );

            }

        }
    );

}


// Page number buttons

paginationButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const value =
                    button.textContent.trim();


                if (value === "‹") {

                    showPage(
                        currentPage - 1
                    );

                    return;

                }


                if (value === "›") {

                    showPage(
                        currentPage + 1
                    );

                    return;

                }


                if (value === "...") {

                    return;

                }


                const pageNumber =
                    Number(value);


                if (!isNaN(pageNumber)) {

                    showPage(pageNumber);

                }

            }
        );

    }
);


// Show first page when the Admin screen opens

showPage(1);

    // ===============================
    // INITIAL EDIT BUTTONS
    // ===============================

    const editButtons =
        document.querySelectorAll(
            ".edit-button"
        );


    editButtons.forEach(function (button) {

        attachEditButton(button);

    });

});