/* Move Naija - Screen 1 interactions */

// Try Again button: request browser location permission
const tryAgainButton = document.getElementById("tryAgain");

tryAgainButton.addEventListener("click", function () {
  if (!navigator.geolocation) {
    alert("Location is not supported by this browser.");
    return;
  }

  alert("Requesting your location...");

  navigator.geolocation.getCurrentPosition(
    function () {
      alert("Location access is working.");
    },
    function (error) {
      alert("We could not access your location. Please check your browser permissions.");
    }
  );
});

// Pin on Map buttons
function openPinScreen() {
  window.location.href = "screen2.html";
}

document.getElementById("pinInstead").addEventListener("click", openPinScreen);
document.getElementById("pinOnMap").addEventListener("click", openPinScreen);
document.getElementById("movePin").addEventListener("click", openPinScreen);
document.getElementById("movePinCoverage").addEventListener("click", openPinScreen);

// Search by Name button
document.getElementById("searchName").addEventListener("click", function () {
  const place = prompt("Enter the name of a location:");

  if (place && place.trim() !== "") {
    alert("You searched for: " + place.trim());
    // Location search screen will be connected later.
  }
});