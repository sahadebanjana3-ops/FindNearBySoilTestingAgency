import React, { useState } from 'react';

function LocationInput({ onLocation }) {
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');
  const [useManual, setUseManual] = useState(false);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onLocation(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          alert('Error getting location: ' + error.message + '. Try manual input.');
        }
      );
    } else {
      alert('Geolocation not supported. Use manual input.');
    }
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (isNaN(lat) || isNaN(lng)) {
      alert('Please enter valid numbers for latitude and longitude.');
      return;
    }
    onLocation(lat, lng);
  };

  return (
    <div>
      <button onClick={getLocation}>Get My Location</button>
      <button onClick={() => setUseManual(!useManual)} style={{ marginLeft: '10px' }}>
        {useManual ? 'Hide' : 'Manual Input'}
      </button>
      {useManual && (
        <form onSubmit={handleManualSubmit} style={{ marginTop: '10px' }}>
          <input
            type="text"
            placeholder="Latitude"
            value={manualLat}
            onChange={(e) => setManualLat(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Longitude"
            value={manualLng}
            onChange={(e) => setManualLng(e.target.value)}
            required
            style={{ marginLeft: '10px' }}
          />
          <button type="submit" style={{ marginLeft: '10px' }}>Find Nearby</button>
        </form>
      )}
    </div>
  );
}

export default LocationInput;
