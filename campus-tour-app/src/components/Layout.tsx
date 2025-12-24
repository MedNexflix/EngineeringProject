import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const Layout: React.FC = () => {
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            Campus Tour
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            >
              Dashboard
            </Link>
            <Link 
              to="/map" 
              className={location.pathname === '/map' ? 'nav-link active' : 'nav-link'}
            >
              Map
            </Link>
            <Link 
              to="/chat" 
              className={location.pathname === '/chat' ? 'nav-link active' : 'nav-link'}
            >
              Chat
            </Link>
          </nav>
          <div className="user-info">
            {user && <span>Welcome, {user.name}</span>}
            <button className="logout-button">Logout</button>
          </div>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;