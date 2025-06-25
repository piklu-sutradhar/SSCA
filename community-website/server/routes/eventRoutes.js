const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Event = require('../models/eventModel');
const EventAttendee = require('../models/eventAttendeeModel');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Get attendees for a specific event
// @route   GET /api/events/:id/attendees
// @access  Private/Admin
router.get('/:id/attendees', protect, admin, asyncHandler(async (req, res) => {
  const eventId = req.params.id;
  
  const event = await Event.findById(eventId);
  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  const attendees = await EventAttendee.find({ eventId });
  
  res.json({
    success: true,
    data: attendees
  });
}));

// @desc    Get attendees for all events
// @route   GET /api/events/attendees
// @access  Private/Admin
router.get('/attendees', protect, admin, asyncHandler(async (req, res) => {
  const attendees = await EventAttendee.find().populate('eventId', 'title date');
  // Map to include eventId as string and event info
  const mapped = attendees.map(a => ({
    _id: a._id,
    eventId: a.eventId && a.eventId._id ? a.eventId._id.toString() : (a.eventId ? a.eventId.toString() : null),
    event: a.eventId && typeof a.eventId === 'object' ? { title: a.eventId.title, date: a.eventId.date } : undefined,
    name: a.name,
    email: a.email,
    phone: a.phone,
    numberOfAttendees: a.numberOfAttendees,
    attendeeNames: a.attendeeNames,
    registeredAt: a.registeredAt
  }));

  res.json({
    success: true,
    data: mapped
  });
}));

// @desc    Register for an event
// @route   POST /api/events/:id/register
// @access  Public
router.post('/:id/register', asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  const { name, email, phone, numberOfAttendees, attendeeNames } = req.body;

  if (!name || !email || !phone || !numberOfAttendees || !attendeeNames) {
    res.status(400);
    throw new Error('Please provide all required information');
  }

  if (!Array.isArray(attendeeNames) || attendeeNames.length !== numberOfAttendees) {
    res.status(400);
    throw new Error('Number of attendee names must match number of attendees');
  }

  try {
    await EventAttendee.create({
      eventId: event._id,
      name,
      email,
      phone,
      numberOfAttendees,
      attendeeNames
    });
  } catch (error) {
      // Handle duplicate registration error
      if (error.code === 11000) {
        res.status(400);
        throw new Error('This email address is already registered for this event');
    }
    throw error;
  }

  res.status(201).json({
    success: true,
    message: 'Successfully registered for the event'
  });
}));

// @desc    Get upcoming events
// @route   GET /api/events/filter/upcoming
// @access  Public
router.get('/filter/upcoming', asyncHandler(async (req, res) => {
  const events = await Event.find({
    date: { $gte: new Date() }
  }).sort({ date: 1 });
  
  res.json({
    success: true,
    data: events
  });
}));

// @desc    Get all events
// @route   GET /api/events
// @access  Public
router.get('/', asyncHandler(async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.json({
    success: true,
    data: events || []
  });
}));

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
router.get('/:id', asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate('createdBy', 'name');

  if (event) {
    res.json({
      success: true,
      data: event
    });
  } else {
    res.status(404);
    throw new Error('Event not found');
  }
}));

// @desc    Create new event
// @route   POST /api/events
// @access  Private/Admin
router.post('/', protect, admin, asyncHandler(async (req, res) => {
  const { title, description, date, location, imageUrl } = req.body;

  const event = await Event.create({
    title,
    description,
    date,
    location,
    imageUrl,
    createdBy: req.user._id
  });

  if (event) {
    res.status(201).json({
      success: true,
      data: event
    });
  } else {
    res.status(400);
    throw new Error('Invalid event data');
  }
}));

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private/Admin
router.put('/:id', protect, admin, asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  const updatedEvent = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedEvent
  });
}));

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  await event.deleteOne();
  res.json({ 
    success: true,
    data: null,
    message: 'Event removed'
  });
}));

module.exports = router;
