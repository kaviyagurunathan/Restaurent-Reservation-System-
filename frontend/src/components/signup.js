import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import api from '../services/axios';
import '../styles/signup.css';
import { useNavigate } from 'react-router-dom';

function AuthPage() {
  const [isSignup, setIsSignup] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  // ✅ Correct: useEffect inside the component
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/reservations');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSignup) {
      if (formData.name.length < 3) {
        toast.error('Name must be at least 3 characters.');
        return;
      }

      if (formData.age < 18 || formData.age > 100) {
        toast.error('Age must be between 18 and 100.');
        return;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Invalid email format.');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    try {
      if (isSignup) {
        const res = await api.post('/api/signup', formData);
        toast.success(res.data.message);
        localStorage.setItem('token', res.data.token);
        navigate('/reservations');
      } else {
        const res = await api.post('/api/login', {
          email: formData.email,
          password: formData.password
        });
        toast.success(res.data.message);
        localStorage.setItem('token', res.data.token);
        navigate('/reservations');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error('Something went wrong!');
      }
      console.error(err);
    }
  };

  // ✅ Added missing toggle function
  const handleToggle = () => {
    setIsSignup(!isSignup);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <div className="input-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <label>Name</label>
              </div>
              <div className="input-group">
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
                <label>Age</label>
              </div>
            </>
          )}
          <div className="input-group">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label>Email</label>
          </div>
          <div className="input-group">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <label>Password</label>
          </div>
          <button type="submit">{isSignup ? 'Sign Up' : 'Log In'}</button>
        </form>

        <p onClick={handleToggle}>
          {isSignup
            ? 'Already have an account? Log in'
            : "Don't have an account? Sign up"}
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
