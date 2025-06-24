const mongoose = require('mongoose');

const registrationSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name']
  },
  email: {
    type: String,
    required: [true, 'Please provide your email']
  },
  registeredAt: {
    type: Date,
    default: Date.now
  }
});

const eventSchema = mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add an event title']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  date: {
    type: Date,
    required: [true, 'Please add an event date']
  },
  location: {
    type: String,
    required: [true, 'Please add an event location']
  },
  imageUrl: {
    type: String,
    default: ''
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  registrations: [registrationSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);
