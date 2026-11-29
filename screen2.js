// Move Naija - Screen 2

// Create the Leaflet map
const map = L.map("map").setView([6.4474, 3.4726], 14);


// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);


// Main location pin
const mainPin = L.marker([6.4474, 3.4726], {
  draggable: true
}).addTo(map);


// Add the 500m coverage circle
const converageCircle = L.circle([6.4474, 3.4726], {
  radius: 500,
  color: "#07858d",
  fillColor: "#07858d",
  fillOpacity: 0.08,
  weight: 2
}).addTo(map);


// Bus stops
const busStops = [
  {
    name: "Lekki Phase 1 Gate",
    distance: "120 m",
    position: [6.4490, 3.4740]
  },
  {
    name: "Admiralty Way Bus Stop",
    distance: "240 m",
    position: [6.4458, 3.4755]
  },
  {
    name: "Fola Osibo Bus Stop",
    distance: "380 m",
    position: [6.4435, 3.4708]
  },
  {
    name: "Lekki Phase 1 Terminal",
    distance: "450 m",
    position: [6.4510, 3.4695]
  }
];


// Add bus stop markers
busStops.forEach(function (stop) {

  const marker = L.circleMarker(stop.position, {
    radius: 7,
    color: "#07858d",
    fillColor: "#07858d",
    fillOpacity: 1
  }).addTo(map);

  marker.bindPopup(
    `<strong>${stop.name}</strong><br>${stop.distance}`
  );

});


// Update the map when the main pin is dragged
mainPin.on("dragend", function () {

  const newPosition = mainPin.getLatLng();

  // Move the 500m circle to the new pin position
  coverageCircle.setLatLng(newPosition);

  console.log(
    "New pin location:",
    newPosition.lat,
    newPosition.lng
  );

});


// Select bus stop
const busStopButtons = document.querySelectorAll(".bus-stop");

busStopButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    busStopButtons.forEach(function (item) {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    const stopName =
      button.querySelector(".stop-info strong").textContent;

    document.getElementById("useStop").textContent =
      "Use " + stopName + " as To";

  });

});


// Use selected stop
document.getElementById("useStop").addEventListener("click", function () {

  const selectedStop =
    document.querySelector(".bus-stop.selected");

  if (!selectedStop) {
    alert("Please select a bus stop first.");
    return;
  }

  const stopName =
    selectedStop.querySelector(".stop-info strong").textContent;

  // Save selected destination
  localStorage.setItem("selectedDestination", stopName);

  alert("Selected destination: " + stopName);

  // Return to route search screen
  window.location.href = "screen5.html";

});


// Move pin button
document.getElementById("movePin").addEventListener("click", function () {

  mainPin.openPopup();

  map.setView(mainPin.getLatLng(), 15);

});