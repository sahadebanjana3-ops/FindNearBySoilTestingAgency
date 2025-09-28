import React from 'react';

function CentersList({ centers, onSelect }) {
  return (
    <div className="centers-list">
      <h2>Nearby Soil Testing Centers ({centers.length})</h2>
      <ul>
        {centers.map((center, index) => (
          <li key={center.name || index}>
            <div className="center-info">
              <strong>{center.name}</strong><br />
              <span>{center.address}</span><br />
              <span>Contact: <a href={`tel:${center.contact}`}>{center.contact}</a></span>
            </div>
            <button onClick={() => onSelect(center)}>View on Map</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CentersList;
