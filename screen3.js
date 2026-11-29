// Search destination
const searchInput = document.getElementById("destinationSearch");
const destinationOptions = document.querySelectorAll(".destination-option");

searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    destinationOptions.forEach(function (option) {
        const destination = option.dataset.destination.toLowerCase();

        if (destination.includes(searchValue)) {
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
            function (position) {
                alert(
                    "Your current location is ready to use."
                );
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


// Select destination
destinationOptions.forEach(function (option) {
    option.addEventListener("click", function () {

        const destination = this.dataset.destination;

        // Save selected destination
        localStorage.setItem("selectedDestination", destination);

        alert("Destination selected: " + destination);

        // Return to the route search screen
        window.location.href = "screen5.html";
    });
});