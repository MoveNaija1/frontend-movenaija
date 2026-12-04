document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("busStopForm");
  const stopId = document.getElementById("stopId");
  const currentDate = document.getElementById("currentDate");
  const duplicateStatus = document.getElementById("duplicateStatus");
  const cancelButton = document.getElementById("cancelButton");
  const busStopName = document.getElementById("busStopName");
  const busStopArea = document.getElementById("busStopArea");

  // Generate a unique stop ID.
  const generatedId = "MN-STOP-" + Date.now().toString().slice(-7);
  stopId.textContent = generatedId;

  // Display today's date.
  currentDate.textContent = new Date().toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const storageKey = "moveNaijaNewBusStops";

  function getSavedStops() {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (error) {
      return [];
    }
  }

  // Check whether a stop with the same name and area already exists.
  function checkDuplicate() {
    const name = busStopName.value.trim().toLowerCase();
    const area = busStopArea.value.trim().toLowerCase();

    if (!name || !area) {
      duplicateStatus.textContent = "Enter a name and LGA to check";
      duplicateStatus.style.color = "#849197";
      return;
    }

    const duplicate = getSavedStops().some(function (stop) {
      return stop.name.toLowerCase() === name &&
             stop.area.toLowerCase() === area;
    });

    if (duplicate) {
      duplicateStatus.textContent = "Possible duplicate found";
      duplicateStatus.style.color = "#d97706";
    } else {
      duplicateStatus.textContent = "No duplicate found";
      duplicateStatus.style.color = "#078c98";
    }
  }

  busStopName.addEventListener("input", checkDuplicate);
  busStopArea.addEventListener("change", checkDuplicate);

  // Cancel and return to the bus stop listing.
  cancelButton.addEventListener("click", function () {
    window.location.href = "admin.html";
  });

  // Save the new bus stop.
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = busStopName.value.trim();
    const area = busStopArea.value.trim();
    const landmark = document.getElementById("nearbyLandmark").value.trim();
    const coordinates = document.getElementById("coordinates").value.trim();
    const street = document.getElementById("streetAddress").value.trim();

    if (!name || !area || !landmark) {
      alert("Please fill in the bus stop name, nearby landmark and LGA.");
      return;
    }

    const duplicate = getSavedStops().some(function (stop) {
      return stop.name.toLowerCase() === name.toLowerCase() &&
             stop.area.toLowerCase() === area.toLowerCase();
    });

    if (duplicate) {
      alert("A bus stop with this name and LGA has already been added.");
      return;
    }

    const newStop = {
      id: generatedId,
      name: name,
      area: area,
      landmark: landmark,
      coordinates: coordinates,
      street: street,
      addedBy: "Admin",
      status: "Published",
      date: new Date().toISOString()
    };

    const savedStops = getSavedStops();
    savedStops.push(newStop);
    localStorage.setItem(storageKey, JSON.stringify(savedStops));

    alert("Bus stop added successfully!");
    window.location.href = "admin.html";
  });
});