/* track_mechanic.js */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Map
    // Coordinates for simulation (e.g., Kollam, Kerala)
    const userCoords = [8.8932, 76.6141]; // User Location
    const mechanicCoords = [8.9000, 76.6000]; // Mechanic starting point

    const map = L.map('map', {
        zoomControl: false // Custom placement later if needed
    }).setView([8.8966, 76.6070], 14);

    // Add Tile Layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Custom Icon Support (Simple colored circles for simulation)
    const userMarkerIcon = L.divIcon({
        className: 'user-marker',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });

    const mechanicMarkerIcon = L.divIcon({
        className: 'mechanic-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });

    // Add Markers
    const userMarker = L.marker(userCoords, { icon: userMarkerIcon }).addTo(map)
        .bindPopup("<b>Your Location</b><br>MG Road, Kollam").openPopup();

    const mechanicMarker = L.marker(mechanicCoords, { icon: mechanicMarkerIcon }).addTo(map)
        .bindPopup("<b>Ravi Kumar (Mechanic)</b><br>En Route");

    // Draw route simulation (simple dashed line)
    const polyline = L.polyline([mechanicCoords, userCoords], {
        color: '#ffcc33',
        weight: 4,
        opacity: 0.6,
        dashArray: '10, 10'
    }).addTo(map);

    // Fit map to markers
    map.fitBounds(polyline.getBounds(), { padding: [100, 100] });

    // 2. Collapsible Details Sheet Logic
    const detailsSheet = document.getElementById('detailsSheet');
    const sheetToggle = document.getElementById('sheetToggle');

    if (sheetToggle && detailsSheet) {
        sheetToggle.addEventListener('click', () => {
            detailsSheet.classList.toggle('collapsed');

            // Invalidate map size after transition to ensure it fills space correctly
            setTimeout(() => {
                map.invalidateSize({ animate: true });
                // Re-center on the line
                map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
            }, 500);
        });
    }

    // 3. Simulated Update Logic (ETA / Distance)
    let eta = 12;
    let distance = 2.3;
    const etaText = document.getElementById('etaText');
    const distanceText = document.getElementById('distanceText');

    if (etaText && distanceText) {
        const interval = setInterval(() => {
            if (eta > 1) {
                eta -= 0.1; // Simulate progress
                distance -= 0.02;

                etaText.innerText = `${Math.ceil(eta)} mins`;
                distanceText.innerText = `${distance.toFixed(1)} km`;

                // Simulate marker movement slightly towards user
                const progress = (12 - eta) / 12;
                const newLat = mechanicCoords[0] + (userCoords[0] - mechanicCoords[0]) * progress;
                const newLng = mechanicCoords[1] + (userCoords[1] - mechanicCoords[1]) * progress;
                mechanicMarker.setLatLng([newLat, newLng]);
            } else {
                clearInterval(interval);
                etaText.innerText = "Arriving Now";
                distanceText.innerText = "0.1 km";
            }
        }, 5000); // Update every 5 seconds
    }

    // Theme Toggle
    const themeToggleBtn = document.getElementById("themeToggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            if (document.body.classList.contains("dark")) {
                this.textContent = "☀️";
            } else {
                this.textContent = "🌙";
            }
        });
    }
});
