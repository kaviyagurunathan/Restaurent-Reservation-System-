import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/axios';
import '../styles/restaurentdetails.css'

function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    api.get(`/restaurants/${id}`)
      .then(res => setRestaurant(res.data[0]))
      .catch(err => console.error(err));
  }, [id]);

  if (!restaurant) return <p>Loading...</p>;

  return (
    <div className="details-container">
      <img src={restaurant.image_url} alt={restaurant.name} className="restaurant-image"/>
      <h2>{restaurant.name}</h2>
      <p className="details-category">{restaurant.category}</p>
      <p className="details-rating">Rating: {restaurant.rating}</p>
      <p className="details-location">📍 {restaurant.location}</p>
    </div>
  );
}

export default RestaurantDetails;
