
// ============================================
// KARACHI COASTAL WEB GIS
// INTERACTIVE MAP
// ============================================

// 1. Initialize map
var map = L.map('map').setView([24.80, 67.02], 10);

// 2. Add OpenStreetMap basemap
var osm = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

// 3. Satellite basemap
var satellite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19
    }
);

// 4. Karachi coastal study boundary
var karachiBoundary = [
    [24.95, 66.70],
    [24.95, 67.35],
    [24.65, 67.35],
    [24.62, 67.20],
    [24.68, 67.05],
    [24.72, 66.90],
    [24.78, 66.70]
];

// 5. Display study area
var studyArea = L.polygon(karachiBoundary, {
    color: '#e34b45',
    weight: 3,
    fillColor: '#3b9b72',
    fillOpacity: 0.12
}).addTo(map);

// 6. Boundary popup
studyArea.bindPopup(`
    <h3>Karachi Coastal Study Area</h3>
    <p>Vegetation and Land Cover Assessment</p>
    <p>Approximate Area: 1906.63 km²</p>
    <p>Analysis Year: 2025</p>
`);

// 7. Fit map to study boundary
map.fitBounds(studyArea.getBounds());

// 8. Layer control
var baseMaps = {
    "OpenStreetMap": osm,
    "Satellite Imagery": satellite
};

var overlayMaps = {
    "Karachi Coastal Boundary": studyArea
};

L.control.layers(baseMaps, overlayMaps).addTo(map);

// 9. Map scale
L.control.scale({
    position: 'bottomleft',
    imperial: false
}).addTo(map);

// 10. Map information
console.log("Karachi Coastal WebGIS Loaded");
console.log("Study Area: Karachi Coast");
console.log("Area: Approximately 1906.63 km²");
console.log("Satellite: Sentinel-2");
console.log("Analysis Year: 2025");
