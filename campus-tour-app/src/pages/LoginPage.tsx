import React from 'react';

const LoginPage: React.FC = () => {
  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Campus Tour</h1>
        <p>Please sign in with your university credentials</p>
        <button className="login-button">
          Sign in with Microsoft
        </button>
      </div>
    </div>
  );
};

export default LoginPage;