
import { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

const API_URL = 'http://localhost:5000/api';

export default function EventModal({ event, slot, onClose, onEventSaved, token }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString().slice(0, 16),
    endDate: new Date().toISOString().slice(0, 16),
    category: 'Personal',
    color: '#3498db',
    reminder: false,
    reminderTime: 15
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title,
        description: event.description || '',
        startDate: new Date(event.startDate).toISOString().slice(0, 16),
        endDate: new Date(event.endDate).toISOString().slice(0, 16),
        category: event.category,
        color: event.color,
        reminder: event.reminder,
        reminderTime: event.reminderTime
      });
    } else if (slot) {
      setFormData(prev => ({
        ...prev,
        startDate: new Date(slot.start).toISOString().slice(0, 16),
        endDate: new Date(slot.end).toISOString().slice(0, 16)
      }));
    }
  }, [event, slot]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate dates
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      
      if (start >= end) {
        setError('End date must be after start date');
        setLoading(false);
        return;
      }

      const eventData = {
        ...formData,
        startDate: start.toISOString(),
        endDate: end.toISOString()
      };

      if (event) {
        await axios.put(`${API_URL}/events/${event._id}`, eventData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`${API_URL}/events`, eventData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      onEventSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving event');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!event) return;
    
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    setLoading(true);
    try {
      await axios.delete(`${API_URL}/events/${event._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onEventSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting event');
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{event ? '✏️ Edit Event' : '➕ Create New Event'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Event Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="Enter event title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter event description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="startDate">Start Date & Time *</label>
            <input
              id="startDate"
              type="datetime-local"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="endDate">End Date & Time *</label>
            <input
              id="endDate"
              type="datetime-local"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select 
              id="category"
              name="category" 
              value={formData.category} 
              onChange={handleChange}
            >
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Meeting">Meeting</option>
              <option value="Birthday">Birthday</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="color">Event Color</label>
            <input
              id="color"
              type="color"
              name="color"
              value={formData.color}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="reminder"
                checked={formData.reminder}
                onChange={handleChange}
              />
              {' '}Set Reminder
            </label>
          </div>

          {formData.reminder && (
            <div className="form-group">
              <label htmlFor="reminderTime">Remind me (minutes before)</label>
              <input
                id="reminderTime"
                type="number"
                name="reminderTime"
                value={formData.reminderTime}
                onChange={handleChange}
                min="1"
                max="1440"
              />
            </div>
          )}

          {error && <div className="error">{error}</div>}

          <div className="button-group">
            <button 
              type="submit" 
              className="primary" 
              disabled={loading}
            >
              {loading ? 'Saving...' : event ? 'Update Event' : 'Create Event'}
            </button>
            <button 
              type="button" 
              className="secondary" 
              onClick={onClose} 
              disabled={loading}
            >
              Cancel
            </button>
            {event && (
              <button 
                type="button" 
                className="danger" 
                onClick={handleDelete} 
                disabled={loading}
              >
                Delete
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}