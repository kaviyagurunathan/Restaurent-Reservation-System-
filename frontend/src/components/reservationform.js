import React, { useState, useEffect } from 'react';
import api from '../services/axios';
import { useNavigate } from 'react-router-dom';
import '../styles/reservationform.css';

function ReservationForm() {
  const [formData, setFormData] = useState({
    customer_name: '',
    date: '',
    time: '',
    no_of_people: '',
    location: '',
    restaurant_id: ''
  });

  const [availableRestaurants, setAvailableRestaurants] = useState([]);
  const [searchClicked, setSearchClicked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/signup');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!formData.location) return alert('Please enter a location to search.');

    api.get(`/restaurants?location=${formData.location}`)
      .then(response => {
        setAvailableRestaurants(response.data);
        setSearchClicked(true);
      })
      .catch(() => alert('Failed to fetch restaurants.'));
  };

  const handleReservation = (e) => {
    e.preventDefault();
    const { customer_name, date, time, no_of_people, restaurant_id } = formData;
    if (!restaurant_id || !customer_name || !date || !time || !no_of_people) {
      return alert('Please fill all the reservation details and select a restaurant.');
    }

    api.post('/reservations', {
      customer_name,
      date,
      time,
      no_of_people,
      restaurant_id
    })
      .then(() => {
        alert('Reservation Successful!');
        setFormData({
          customer_name: '',
          date: '',
          time: '',
          no_of_people: '',
          location: '',
          restaurant_id: ''
        });
        setAvailableRestaurants([]);
        setSearchClicked(false);
      })
      .catch(() => alert('Reservation Failed'));
  };

  return (
    <div className="reservation-wrapper">
      {/* Search Form */}
      <form onSubmit={handleSearch}>
        <h2>Search Restaurants by Location</h2>
        <input type="text" name="customer_name" placeholder="Your Name" onChange={handleChange} required />
        <input type="text" name="location" placeholder="Enter Location" onChange={handleChange} required />
        <button type="submit">Search</button>
      </form>

      {/* Available Restaurants */}
      {searchClicked && (
        <>
          <h3>Available Restaurants</h3>
          <div className="restaurant-results">
            {availableRestaurants.length > 0 ? (
              availableRestaurants.map((rest) => (
                <div
                  className={`restaurant-option ${formData.restaurant_id === String(rest.id) ? 'selected' : ''}`}
                  key={rest.id}
                  onClick={() => setFormData({ ...formData, restaurant_id: rest.id })}
                >
                  {rest.image_url && <img src={rest.image_url} alt={rest.name} />}
                  <h4>{rest.name}</h4>
                  <p>{rest.location}</p>
                  <p>⭐ {rest.rating}</p>
                </div>
              ))
            ) : (
              <p>No restaurants found in this location.</p>
            )}
          </div>

          {/* Reservation Form */}
          {availableRestaurants.length > 0 && (
            <form onSubmit={handleReservation} className="reservation-form">
              <h2>Reservation Details</h2>
              <input type="date" name="date" onChange={handleChange} required />
              <input type="time" name="time" onChange={handleChange} required />
              <input type="number" name="no_of_people" placeholder="No. of People" onChange={handleChange} required />
              <button type="submit">Book Table</button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

export default ReservationForm;
