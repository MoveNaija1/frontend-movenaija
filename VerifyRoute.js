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


// VERIFICATION CHECKLIST

const verificationChecks =
    document.querySelectorAll(".verification-check");

const verificationStatus =
    document.querySelector(".verification-status");

const statusText =
    document.querySelector(".status-text");

const approveButton =
    document.querySelector(".approve-route-button");

const decisionFeedback =
    document.querySelector(".decision-feedback");

const rejectButton = 
    document.querySelector(".reject-route-button");


// UPDATE VERIFICATION STATUS

function updateVerificationStatus() {

    const totalChecks = verificationChecks.length;

    const completedChecks =
        document.querySelectorAll(".verification-check:checked").length;

    if (completedChecks === totalChecks) {

        verificationStatus.classList.remove("incomplete");

        statusText.textContent =
            `All ${totalChecks} checks passed`;

        approveButton.disabled = false;

    } else {

        verificationStatus.classList.add("incomplete");

        statusText.textContent =
            `${completedChecks} of ${totalChecks} checks passed`;

        approveButton.disabled = true;

    }

    decisionFeedback.textContent = "";

}


// LISTEN FOR CHECKBOX CHANGES

verificationChecks.forEach(function (checkbox) {

    checkbox.addEventListener("change", updateVerificationStatus);

});


// APPROVE ROUTE

const modalOverlay =
    document.querySelector(".confirmation-modal-overlay");

const cancelButton =
    document.querySelector(".cancel-publish-button");

const publishButton =
    document.querySelector(".confirm-publish-button");

approveButton.addEventListener("click", function () {

    const allChecksPassed =
        document.querySelectorAll(".verification-check:checked").length ===
        verificationChecks.length;

    if (!allChecksPassed) {

        decisionFeedback.textContent =
            "Please complete all verification checks before approving this route.";

        return;

    }

    modalOverlay.hidden = false;

});


// CLOSE APPROVAL MODAL

cancelButton.addEventListener("click", function () {

    modalOverlay.hidden = true;

});


// CONFIRM PUBLISH

publishButton.addEventListener("click", function () {
    modalOverlay.hidden = true;

    sessionStorage.setItem(
        "routePublished",
        "Yaba to Ikeja City Mall is now live and commuters can find it."
    );

    window.location.href = "ReviewAddedRoutes.html";
});


// REJECT ROUTE MODAL

const rejectionModal =
    document.querySelector(".rejection-modal-overlay");

const rejectionReason =
    document.querySelector(".rejection-reason");

const rejectionDetails =
    document.querySelector(".rejection-details");

const cancelRejectionButton =
    document.querySelector(".cancel-rejection-button");

const confirmRejectionButton =
    document.querySelector(".confirm-rejection-button");


// OPEN REJECTION MODAL

rejectButton.addEventListener("click", function () {

    rejectionReason.value = "";
    rejectionDetails.value = "";

    decisionFeedback.textContent = "";

    rejectionModal.hidden = false;

});


// CLOSE REJECTION MODAL

function closeRejectionModal() {

    rejectionModal.hidden = true;

}

cancelRejectionButton.addEventListener("click", closeRejectionModal);

const closeRejectionModalButton = document.querySelector(".close-rejection-modal-button");
closeRejectionModalButton.addEventListener("click", function () {
    closeRejectionModal();
});

// CONFIRM REJECTION

confirmRejectionButton.addEventListener("click", function () {
    const selectedReason = rejectionReason.value;
    const additionalDetails = rejectionDetails.value.trim();

    if (selectedReason === "") {
        rejectionReason.focus();
        return;
    }

    sessionStorage.setItem(
        "routeRejected",
        "Yaba to Ikeja City Mall was rejected. The reason is saved and its status is now Rejected."
    );

    // Keep the rejection information for the frontend prototype
    sessionStorage.setItem("rejectionReason", selectedReason);
    sessionStorage.setItem("rejectionDetails", additionalDetails);

    window.location.href = "ReviewAddedRoutes.html";
});


// CLOSE REJECTION MODAL WHEN CLICKING OUTSIDE

rejectionModal.addEventListener("click", function (event) {

    if (event.target === rejectionModal) {
        closeRejectionModal();
    }

});


// CLOSE MODALS WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (!rejectionModal.hidden) {
            closeRejectionModal();
        }

        if (!modalOverlay.hidden) {
            modalOverlay.hidden = true;
        }

    }

});

// INITIAL PAGE LOAD

updateVerificationStatus();