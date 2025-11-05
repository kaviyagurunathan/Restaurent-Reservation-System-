import React, { useEffect, useState } from 'react';
import api from '../services/axios';
import '../styles/restaurentlist.css';

function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    api.get('/restaurants')
      .then(res => setRestaurants(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="restaurant-list">
      <h2>Discover Restaurants</h2>
      <div className="restaurant-grid">
        {restaurants.map(resto => (
          <div className="restaurant-card" key={resto.id}>
            <img src={resto.image_url} alt={resto.name} />
            <h3>{resto.name}</h3>
            <p><strong>Location:</strong> {resto.location}</p>
            <p><strong>Cuisine:</strong> {resto.cuisine}</p>
            <p><strong>Rating:</strong> ⭐ {resto.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantList;
