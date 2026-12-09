// Search starting point
const searchInput = document.getElementById("startingPointSearch");
const startingOptions = document.querySelectorAll(".starting-option");

searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    startingOptions.forEach(function (option) {
        const location = option.dataset.location.toLowerCase();

        if (location.includes(searchValue)) {
            option.style.display = "flex";
        } else {
            option.style.display = "none";
        }
    });
});


// Use current location
document.getElementById("currentLocation").addEventListener("click", function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function () {
                alert("Your current location is ready to use.");
            },
            function () {
                alert(
                    "We could not access your location. Please check your browser permission."
                );
            }
        );
    } else {
        alert("Geolocation is not supported by this browser.");
    }
});



// Select starting point
startingOptions.forEach(function (option) {
    option.addEventListener("click", function () {

        const location = this.dataset.location;

        // Save selected starting point
        localStorage.setItem("selectedStartingPoint", location);

        alert("Starting point selected: " + location);

        // Return to route search screen
        window.location.href = "screen5.html";
    });
});