import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RestaurantList from '../src/components/restaurentlist';
import ReservationForm from '../src/components/reservationform';
import RestaurantDetails from '../src/components/restaurentdetails';
import NavBar from '../src/components/Navbar';
import LandingPage from '../src/components/landingpage'  
import '../src/styles/App.css';
import '../src/styles/navbar.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import RestaurantsPage from './components/restaurentpage';
import Reservation from './components/reservation';
import ProtectedRoute from './components/protectroutes';
import AuthPage from './components/signup';

function App() {
  return (
    <Router>
      <NavBar />
      <div className="container">
        <Routes>

      <Route
        path="/reservations"
        element={
          <ProtectedRoute>
            <Reservation />
          </ProtectedRoute>
        }
      />          <Route path="/" element={<LandingPage />} />
              <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/auth" element={<AuthPage/>}/>
          <Route path="/restaurants" element={<RestaurantList />} />
          <Route path="/reservations" element={<ReservationForm />} />
          <Route path="/restaurant/:id" element={<RestaurantDetails />} />
        </Routes>
        <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnFocusLoss={false}
        draggable
      />
      </div>
    </Router>
  );
}

export default App;
