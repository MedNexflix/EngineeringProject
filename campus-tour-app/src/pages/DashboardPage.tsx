import React from 'react';

const DashboardPage: React.FC = () => {
  return (
    <div className="dashboard-page">
      <h1>Campus Tour Dashboard</h1>
      <div className="dashboard-content">
        <p>Welcome to the Campus Tour application!</p>
        <div className="feature-cards">
          <div className="card">
            <h3>Campus Map</h3>
            <p>Explore interactive campus map</p>
          </div>
          <div className="card">
            <h3>Tours</h3>
            <p>Take guided campus tours</p>
          </div>
          <div className="card">
            <h3>Chat</h3>
            <p>Connect with other students</p>
          </div>
          <div className="card">
            <h3>Services</h3>
            <p>Access university services</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;