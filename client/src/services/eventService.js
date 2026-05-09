
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const eventService = {
  // Get all events
  getAllEvents: async (token) => {
    const response = await axios.get(`${API_URL}/events`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get events by month
  getEventsByMonth: async (year, month, token) => {
    const response = await axios.get(`${API_URL}/events/month/${year}/${month}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Create event
  createEvent: async (eventData, token) => {
    const response = await axios.post(`${API_URL}/events`, eventData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Update event
  updateEvent: async (eventId, eventData, token) => {
    const response = await axios.put(`${API_URL}/events/${eventId}`, eventData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Delete event
  deleteEvent: async (eventId, token) => {
    const response = await axios.delete(`${API_URL}/events/${eventId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  }
};

export default eventService;


// ========================================
// FILE 6: UPDATED client/src/App.jsx (Using Auth Component)
// ========================================

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './components/Auth';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuth(!!token);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  const handleAuthSuccess = () => {
    setIsAuth(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuth(false);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!isAuth ? <Auth onAuthSuccess={handleAuthSuccess} mode="login" /> : <Navigate to="/" />} 
        />
        <Route 
          path="/register" 
          element={!isAuth ? <Auth onAuthSuccess={handleAuthSuccess} mode="register" /> : <Navigate to="/" />} 
        />
        <Route 
          path="/" 
          element={isAuth ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;