import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/navbar.css';
import { toast } from 'react-toastify';

function NavBar({ userName, restaurantName, restaurantRating }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user session (localStorage/sessionStorage/context)
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">🍽️ FoodieFinder</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/signup">Restaurants</Link>
        <Link to="/signup">My Reservations</Link>
      </div>

      {/* If user is logged in */}
      {userName && (
        <div className="nav-user-section">
          {restaurantName && (
            <div className="restaurant-preview">
              <strong>{restaurantName}</strong> ⭐ {restaurantRating}
              <button className="quick-book-btn" onClick={() => navigate('/reservations')}>
                Book Now
              </button>
            </div>
          )}
          <span className="username">Hi, {userName}!</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
