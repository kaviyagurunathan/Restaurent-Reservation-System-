import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landingpage.css';

function LandingPage() {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    const history = JSON.parse(localStorage.getItem('userHistory')) || [];
    history.push({ action: 'Visited Explore Page', time: new Date().toLocaleString() });
    localStorage.setItem('userHistory', JSON.stringify(history));
   navigate('/auth');
  };

  return (
    <div className="landing-wrapper">
      <div className="landing-content">
<h1 className="typing-effect">Welcome to DineEasy 🍽️</h1>
        <p>Your favorite restaurants, just a click away.<br />Reserve your table now and dine hassle-free.</p>
        <button onClick={handleExploreClick}>Explore Restaurants</button>
      </div>
    </div>
  );
}

export default LandingPage;
