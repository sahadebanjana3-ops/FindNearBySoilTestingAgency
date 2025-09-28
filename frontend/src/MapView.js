import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapView({ selectedCenter }) {
  const position = selectedCenter ? [selectedCenter.lat, selectedCenter.lng] : [20.5937, 78.9629]; // Default to India center

  return (
    <div className="map-container">
      <h2>Map View</h2>
      <MapContainer center={position} zoom={selectedCenter ? 13 : 5} style={{ height: '400px', width: '100%', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {selectedCenter && (
          <Marker position={[selectedCenter.lat, selectedCenter.lng]}>
            <Popup>
              <strong>{selectedCenter.name}</strong><br />
              {selectedCenter.address}<br />
              Contact: <a href={`tel:${selectedCenter.contact}`}>{selectedCenter.contact}</a>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

export default MapView;
