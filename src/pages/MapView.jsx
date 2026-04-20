import React from 'react';
import { MapContainer, TileLayer, Polygon, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './MapView.css';

// Fix for default marker icons in Leaflet with webpack/vite
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const sanFrancisco = [37.7749, -122.4194];

// Simulated land cover polygons (green spaces, urban, water)
const mockCoverage = [
  {
    type: 'Urban', color: 'rgba(255, 99, 132, 0.4)',
    positions: [[37.78, -122.42], [37.79, -122.40], [37.80, -122.43]]
  },
  {
    type: 'Forest', color: 'rgba(75, 192, 192, 0.4)',
    positions: [[37.76, -122.45], [37.77, -122.48], [37.74, -122.46]]
  },
  {
    type: 'Water', color: 'rgba(54, 162, 235, 0.4)',
    positions: [[37.81, -122.41], [37.82, -122.39], [37.80, -122.38]]
  }
];

export default function MapView() {
  return (
    <div className="map-view-container glass-panel">
      <div className="map-header">
        <h2>Live Land Cover Segmentation</h2>
        <div className="map-legend">
          <div className="legend-item"><span style={{background: 'rgba(255, 99, 132, 0.8)'}}></span> Urban Heat</div>
          <div className="legend-item"><span style={{background: 'rgba(75, 192, 192, 0.8)'}}></span> Vegetation</div>
          <div className="legend-item"><span style={{background: 'rgba(54, 162, 235, 0.8)'}}></span> Water Bodies</div>
        </div>
      </div>
      
      <div className="map-wrapper">
        <MapContainer center={sanFrancisco} zoom={12} style={{ height: '100%', width: '100%', borderRadius: '12px' }}>
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {mockCoverage.map((zone, idx) => (
            <Polygon key={idx} positions={zone.positions} pathOptions={{ fillColor: zone.color, color: zone.color.replace('0.4', '1') }}>
              <Popup>Segment: {zone.type}</Popup>
            </Polygon>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
