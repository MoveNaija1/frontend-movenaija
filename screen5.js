// Swap From and To
const fromLocation = document.getElementById("fromLocation");
const toDestination = document.getElementById("toDestination");
const swapRoute = document.getElementById("swapRoute");

// Get saved starting point
const savedStartingPoint = localStorage.getItem("selectedStartingPoint");

if (savedStartingPoint) {
    fromLocation.textContent = savedStartingPoint;
    localStorage.removeItem("selectedStartingPoint");
}

// Get saved destination
const savedDestination = localStorage.getItem("selectedDestination");

if (savedDestination) {
    toDestination.textContent = savedDestination;
    localStorage.removeItem("selectedDestination");
}

// Choose starting point
fromLocation.parentElement.addEventListener("click", function () {
    window.location.href = "screen4.html";
});

swapRoute.addEventListener("click", function () {
    const oldFrom = fromLocation.textContent;
    const oldTo = toDestination.textContent;

    fromLocation.textContent = oldTo;
    toDestination.textContent = oldFrom;
});


// Choose destination
toDestination.parentElement.addEventListener("click", function () {
    window.location.href = "screen3.html";
});


// Search routes
document.getElementById("searchRoutes").addEventListener("click", function () {
    alert("Route search will be connected later.");
});


// Recent searches
const recentRoutes = document.querySelectorAll(".recent-route");

recentRoutes.forEach(function (route) {
    route.addEventListener("click", function () {

        const from = this.dataset.from;
        const to = this.dataset.to;

        fromLocation.textContent = from;
        toDestination.textContent = to;
    });
});


// Clear recent searches
document.getElementById("clearRecent").addEventListener("click", function () {

    recentRoutes.forEach(function (route) {
        route.style.display = "none";
    });

});