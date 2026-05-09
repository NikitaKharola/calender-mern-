
import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import Event from '../models/Event.js';

const router = express.Router();

// Get all events for logged-in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const events = await Event.find({ userId: req.userId })
      .sort({ startDate: 1 });
    
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching events' });
  }
});

// Get events by month
router.get('/month/:year/:month', verifyToken, async (req, res) => {
  try {
    const { year, month } = req.params;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const events = await Event.find({
      userId: req.userId,
      startDate: { $gte: startDate, $lte: endDate }
    }).sort({ startDate: 1 });

    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching events' });
  }
});

// Create new event
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, description, startDate, endDate, category, color, reminder, reminderTime } = req.body;

    // Validation
    if (!title || !startDate || !endDate) {
      return res.status(400).json({ message: 'Title, start date and end date are required' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return res.status(400).json({ message: 'End date must be after start date' });
    }

    // Create event
    const event = new Event({
      title,
      description: description || '',
      startDate: start,
      endDate: end,
      category: category || 'Other',
      color: color || '#3498db',
      userId: req.userId,
      reminder: reminder || false,
      reminderTime: reminderTime || 15
    });

    await event.save();
    
    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating event' });
  }
});

// Update event
router.put('/:id', verifyToken, async (req, res) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check authorization
    if (event.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    // Validate dates if provided
    if (req.body.startDate && req.body.endDate) {
      const start = new Date(req.body.startDate);
      const end = new Date(req.body.endDate);
      
      if (start >= end) {
        return res.status(400).json({ message: 'End date must be after start date' });
      }
    }

    // Update event
    event = await Event.findByIdAndUpdate(
      req.params.id, 
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating event' });
  }
});

// Delete event
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check authorization
    if (event.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await Event.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting event' });
  }
});

export default router;