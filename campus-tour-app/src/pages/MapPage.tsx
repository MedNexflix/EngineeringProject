import React from 'react';

const MapPage: React.FC = () => {
  return (
    <div className="map-page">
      <h1>Campus Map</h1>
      <div className="map-container">
        <p>Interactive campus map will be displayed here</p>
        {/* Google Maps integration will be added in later tasks */}
      </div>
    </div>
  );
};

export default MapPage;