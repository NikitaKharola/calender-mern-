
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Calendar from '../components/Calendar';
import '../App.css';

export default function Dashboard({ onLogout }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        console.error('Error parsing user data:', err);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
    navigate('/login');
  };

  return (
    <div>
      <div className="header">
        <div>
          <h1>📅 My Calendar</h1>
          {user && <p>Welcome back, <strong>{user.name}</strong>!</p>}
        </div>
        <button className="primary" onClick={handleLogout}>Logout</button>
      </div>
      <div className="container">
        <Calendar />
      </div>
    </div>
  );
}

