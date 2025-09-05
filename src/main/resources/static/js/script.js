// Dummy states & cities
const states = ["Telangana", "Andhra Pradesh", "Maharashtra"];
const cities = {
  Telangana: ["Hyderabad", "Warangal"],
  "Andhra Pradesh": ["Vijayawada", "Visakhapatnam"],
  Maharashtra: ["Mumbai", "Pune"]
};

// Dummy hospitals
const hospitals = [
  { name: "Apollo Hospitals", state: "Telangana", city: "Hyderabad", bedsAvailable: 25, totalBeds: 100, phone: "+91 9876543210", lat: 17.385044, lng: 78.486671 },
  { name: "AIIMS", state: "Maharashtra", city: "Mumbai", bedsAvailable: 10, totalBeds: 200, phone: "+91 9123456780", lat: 19.076090, lng: 72.877426 },
  { name: "NIMS", state: "Telangana", city: "Hyderabad", bedsAvailable: 0, totalBeds: 150, phone: "+91 9012345678", lat: 17.4239, lng: 78.4483 }
];

// Initialize map
const map = L.map("map").setView([20.5937, 78.9629], 5); // Center India
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

let markers = [];

// Load states
function loadStates() {
  const stateFilter = document.getElementById("stateFilter");
  states.forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateFilter.appendChild(option);
  });
}

// Load cities when state changes
document.getElementById("stateFilter").addEventListener("change", (e) => {
  const state = e.target.value;
  const cityFilter = document.getElementById("cityFilter");
  cityFilter.innerHTML = "<option value=''>Select City</option>";
  if (cities[state]) {
    cities[state].forEach(city => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      cityFilter.appendChild(option);
    });
  }
});

// Render hospitals on UI + Map
function renderHospitals(list) {
  const container = document.getElementById("hospitalList");
  container.innerHTML = "";

  // Remove old markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  if (list.length === 0) {
    container.innerHTML = "<p>No hospitals found.</p>";
    return;
  }

  list.forEach(h => {
    // Card
    const card = document.createElement("div");
    card.className = "hospital-card";

    card.innerHTML = `
      <h3>${h.name}</h3>
      <p><strong>State:</strong> ${h.state}</p>
      <p><strong>City:</strong> ${h.city}</p>
      <p><strong>Beds:</strong> ${h.bedsAvailable} / ${h.totalBeds}</p>
      <p><strong>Phone:</strong> ${h.phone}</p>
      <span class="badge ${h.bedsAvailable > 0 ? "available" : "full"}">
        ${h.bedsAvailable > 0 ? "Available" : "Full"}
      </span>
    `;
    container.appendChild(card);

    // Map marker
    const marker = L.marker([h.lat, h.lng]).addTo(map)
      .bindPopup(`<b>${h.name}</b><br>Beds: ${h.bedsAvailable}/${h.totalBeds}<br>${h.city}, ${h.state}`);
    markers.push(marker);
  });

  // Fit map to markers
  const group = L.featureGroup(markers);
  map.fitBounds(group.getBounds(), { padding: [50, 50] });
}

// Filter and show hospitals
function loadHospitals() {
  const state = document.getElementById("stateFilter").value;
  const city = document.getElementById("cityFilter").value;

  let filtered = hospitals;
  if (state) filtered = filtered.filter(h => h.state === state);
  if (city) filtered = filtered.filter(h => h.city === city);

  renderHospitals(filtered);
}

// Initialize page
window.onload = () => {
  loadStates();
  renderHospitals(hospitals); // Show all initially
};
