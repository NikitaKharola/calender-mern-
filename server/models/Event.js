
import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please provide event title'],
    trim: true
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  startDate: { 
    type: Date, 
    required: [true, 'Please provide start date']
  },
  endDate: { 
    type: Date, 
    required: [true, 'Please provide end date']
  },
  category: {
    type: String,
    enum: ['Work', 'Personal', 'Meeting', 'Birthday', 'Other'],
    default: 'Other'
  },
  color: {
    type: String,
    default: '#3498db',
    match: [/^#[0-9A-F]{6}$/i, 'Please provide valid color hex code']
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reminder: {
    type: Boolean,
    default: false
  },
  reminderTime: {
    type: Number,
    default: 15,
    min: 1,
    max: 1440
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
eventSchema.index({ userId: 1, startDate: 1 });

export default mongoose.model('Event', eventSchema);

