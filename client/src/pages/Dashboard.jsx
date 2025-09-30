import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTheme } from './ThemeContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom'; // import Link

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const { darkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios.get('http://localhost:5000/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={`${darkMode ? 'bg-dark text-light' : 'bg-light text-dark'} min-vh-100`}>
      <div className="container py-4">
        <div className="d-flex justify-content-end mb-3">
          <button className="btn btn-secondary me-2" onClick={toggleTheme}>
            Toggle Theme
          </button>
        </div>

        {user && (
          <div className="row">
            <div className="col-md-4">
              <div className={`card p-3 mb-3 shadow ${darkMode ? 'bg-secondary text-light' : 'bg-white text-dark'}`}>
                <h5>Profile</h5>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </div>
              <div className="d-grid gap-2">
                <Link to="/itinerary-builder" className="btn btn-primary">
                  Itinerary Builder
                </Link>
                <Link to="/my-itineraries" className="btn btn-success">
                  My Itineraries
                </Link>
              </div>
            </div>

            <div className="col-md-8">
              <div className={`card p-3 shadow ${darkMode ? 'bg-secondary text-light' : 'bg-white text-dark'}`}>
                <h5>Dashboard</h5>
                <p>Manage your travel plans, see upcoming trips, and more!</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
