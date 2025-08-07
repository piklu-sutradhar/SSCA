const mongoose = require('mongoose');

const eventAttendeeSchema = mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please provide your name']
  },
  email: {
    type: String,
    required: [true, 'Please provide your email']
  },
  phone: {
    type: String,
    required: [true, 'Please provide your phone number']
  },
  numberOfAttendees: {
    type: Number,
    required: [true, 'Please provide number of attendees'],
    min: [1, 'Must have at least 1 attendee']
  },
  attendeeNames: [{
    type: String,
    required: [true, 'Please provide attendee names']
  }],
  registeredAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Add index to prevent duplicate registrations
eventAttendeeSchema.index({ eventId: 1, email: 1 }, { unique: true });

module.exports = mongoose.model('EventAttendee', eventAttendeeSchema);
