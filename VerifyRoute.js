const API_BASE_URL = "https://movenaija.onrender.com/api/v1";

// ==========================================
// GET ROUTE ID
// ==========================================

const urlParams = new URLSearchParams(window.location.search);
const routeId = urlParams.get("routeId");

console.log("Route selected for verification:", routeId);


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
        console.error("Authentication error:", error);

        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");

        window.location.replace("AdminSignIn.html");
        return false;
    }
}


// ==========================================
// SIDEBAR
// ==========================================

function initialiseSidebar() {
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

            const toggleIcon =
                sidebarToggle.querySelector(".toggle-icon");

            if (toggleIcon) {
                toggleIcon.textContent = isCollapsed ? "☰" : "✕";
            }
        });
    }

    const sidebarLinks = document.querySelectorAll(".sidebar-link");

    sidebarLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            sidebarLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });
}


// ==========================================
// LOGOUT
// ==========================================

function initialiseLogout() {
    const logoutButton = document.querySelector(".logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");

            window.location.replace("AdminSignIn.html");
        });
    }
}


// ==========================================
// NOTIFICATIONS
// ==========================================

function initialiseNotifications() {
    const notificationButton =
        document.querySelector(".notification-button");

    if (notificationButton) {
        notificationButton.addEventListener("click", function () {
            alert("Notifications will be available here.");
        });
    }
}


// ==========================================
// ADMIN PROFILE
// ==========================================

function initialiseAdminProfile() {
    const topbarAvatar = document.querySelector(".topbar-avatar");

    if (topbarAvatar) {
        topbarAvatar.addEventListener("click", function () {
            alert("Admin profile settings will be available here.");
        });
    }
}


// ==========================================
// VERIFICATION CHECKLIST
// ==========================================

const verificationChecks =
    document.querySelectorAll(".verification-check");

const verificationStatus =
    document.querySelector(".verification-status");

const statusText =
    document.querySelector(".status-text");

const approveButton =
    document.querySelector(".approve-route-button");

const rejectButton =
    document.querySelector(".reject-route-button");

const decisionFeedback =
    document.querySelector(".decision-feedback");


function updateVerificationStatus() {
    const totalChecks = verificationChecks.length;

    const completedChecks =
        document.querySelectorAll(".verification-check:checked").length;

    if (completedChecks === totalChecks && totalChecks > 0) {
        if (verificationStatus) {
            verificationStatus.classList.remove("incomplete");
        }

        if (statusText) {
            statusText.textContent = `All ${totalChecks} checks passed`;
        }

        if (approveButton) {
            approveButton.disabled = false;
        }

    } else {
        if (verificationStatus) {
            verificationStatus.classList.add("incomplete");
        }

        if (statusText) {
            statusText.textContent =
                `${completedChecks} of ${totalChecks} checks passed`;
        }

        if (approveButton) {
            approveButton.disabled = true;
        }
    }

    if (decisionFeedback) {
        decisionFeedback.textContent = "";
    }
}


verificationChecks.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateVerificationStatus);
});


// ==========================================
// APPROVAL MODAL
// ==========================================

const modalOverlay =
    document.querySelector(".confirmation-modal-overlay");

const cancelButton =
    document.querySelector(".cancel-publish-button");

const publishButton =
    document.querySelector(".confirm-publish-button");


if (approveButton && modalOverlay) {
    approveButton.addEventListener("click", function () {
        const completedChecks =
            document.querySelectorAll(".verification-check:checked").length;

        if (completedChecks !== verificationChecks.length) {
            if (decisionFeedback) {
                decisionFeedback.textContent =
                    "Please complete all verification checks before approving this route.";
            }

            return;
        }

        modalOverlay.hidden = false;
    });
}


// CLOSE APPROVAL MODAL

if (cancelButton && modalOverlay) {
    cancelButton.addEventListener("click", function () {
        modalOverlay.hidden = true;
    });
}


// CONFIRM APPROVAL - DEMO MODE

if (publishButton && modalOverlay) {
    publishButton.addEventListener("click", function () {
        if (!routeId) {
            if (decisionFeedback) {
                decisionFeedback.textContent =
                    "Route ID is missing. Please return to the routes list.";
            }

            modalOverlay.hidden = true;
            return;
        }

        const decision = {
            routeId: routeId,
            status: "Published",
            decidedAt: new Date().toISOString()
        };

        sessionStorage.setItem(
            "routeDecision",
            JSON.stringify(decision)
        );

        sessionStorage.setItem(
            "routePublished",
            "The selected route has been approved in the demonstration."
        );

        modalOverlay.hidden = true;

        window.location.href = "ReviewAddedRoutes.html";
    });
}


// ==========================================
// REJECTION MODAL
// ==========================================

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

const closeRejectionModalButton =
    document.querySelector(".close-rejection-modal-button");


// OPEN REJECTION MODAL

if (rejectButton && rejectionModal) {
    rejectButton.addEventListener("click", function () {
        if (rejectionReason) {
            rejectionReason.value = "";
        }

        if (rejectionDetails) {
            rejectionDetails.value = "";
        }

        if (decisionFeedback) {
            decisionFeedback.textContent = "";
        }

        rejectionModal.hidden = false;
    });
}


// CLOSE REJECTION MODAL

function closeRejectionModal() {
    if (rejectionModal) {
        rejectionModal.hidden = true;
    }
}

if (cancelRejectionButton) {
    cancelRejectionButton.addEventListener(
        "click",
        closeRejectionModal
    );
}

if (closeRejectionModalButton) {
    closeRejectionModalButton.addEventListener(
        "click",
        closeRejectionModal
    );
}


// CONFIRM REJECTION - DEMO MODE

if (confirmRejectionButton) {
    confirmRejectionButton.addEventListener("click", function () {
        if (!routeId) {
            if (decisionFeedback) {
                decisionFeedback.textContent =
                    "Route ID is missing. Please return to the routes list.";
            }

            closeRejectionModal();
            return;
        }

        const selectedReason = rejectionReason
            ? rejectionReason.value
            : "";

        const additionalDetails = rejectionDetails
            ? rejectionDetails.value.trim()
            : "";

        if (!selectedReason) {
            if (rejectionReason) {
                rejectionReason.focus();
            }

            return;
        }

        const decision = {
            routeId: routeId,
            status: "Rejected",
            reason: selectedReason,
            details: additionalDetails,
            decidedAt: new Date().toISOString()
        };

        sessionStorage.setItem(
            "routeDecision",
            JSON.stringify(decision)
        );

        sessionStorage.setItem(
            "routeRejected",
            "The selected route has been rejected in the demonstration."
        );

        closeRejectionModal();

        window.location.href = "ReviewAddedRoutes.html";
    });
}


// ==========================================
// CLOSE MODALS
// ==========================================

if (rejectionModal) {
    rejectionModal.addEventListener("click", function (event) {
        if (event.target === rejectionModal) {
            closeRejectionModal();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        if (rejectionModal && !rejectionModal.hidden) {
            closeRejectionModal();
        }

        if (modalOverlay && !modalOverlay.hidden) {
            modalOverlay.hidden = true;
        }
    }
});


// ==========================================
// INITIALISE PAGE
// ==========================================

async function initialiseVerifyRoutePage() {
    const isAuthenticated = await verifyAdminAccess();

    if (!isAuthenticated) {
        return;
    }

    initialiseSidebar();
    initialiseLogout();
    initialiseNotifications();
    initialiseAdminProfile();

    if (!routeId) {
        console.warn("No route ID was provided to the verification page.");

        if (decisionFeedback) {
            decisionFeedback.textContent =
                "No route was selected. Please return to the routes list.";
        }
    }

    updateVerificationStatus();
}

initialiseVerifyRoutePage();