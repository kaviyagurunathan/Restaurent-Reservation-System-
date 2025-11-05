import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function RestaurantsPage() {
  const [canAccess, setCanAccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');

    if (user) {
      setCanAccess(true);
    } else {
      setCanAccess(true);

      const timer = setTimeout(() => {
        setCanAccess(false);
        alert('Login to continue viewing restaurants!');
        navigate('/auth');
      }, 30000); // 30 seconds

      return () => clearTimeout(timer);
    }
  }, [navigate]);

  const handleProtectedClick = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      alert('Please login to perform this action!');
      navigate('/auth');
    }
  };

  return (
    <div>
      <h2>Available Restaurants</h2>

      {canAccess ? (
        <div>
          <button onClick={handleProtectedClick}>Book Table</button>
          <p onClick={handleProtectedClick}>See Exclusive Menu 🍽️</p>
          {/* other interactive elements */}
        </div>
      ) : (
        <p>Redirecting to login...</p>
      )}
    </div>
  );
}

export default RestaurantsPage;
