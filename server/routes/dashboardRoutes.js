const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { protect, admin } = require('../middleware/authMiddleware');
const Event = require('../models/eventModel');
const User = require('../models/userModel');
const EventAttendee = require('../models/eventAttendeeModel');

// @desc    Get dashboard data
// @route   GET /api/dashboard
// @access  Private/Admin
router.get('/', protect, admin, asyncHandler(async (req, res) => {
  // Get total users
  const totalUsers = await User.countDocuments();

  // Get events count
  const totalEvents = await Event.countDocuments();
  const upcomingEvents = await Event.countDocuments({
    date: { $gte: new Date() }
  });

  // Calculate user growth (dummy data for now)
  const userGrowth = 15;
  const eventGrowth = 10;

  // Get user trends (dummy data for now)
  const userTrends = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    values: [10, 15, 20, 25, 30, 35],
  };

  // Get recent activity
  const recentActivity = [
    {
      id: '1',
      type: 'event',
      action: 'New registration',
      subject: 'Durga Puja 2024',
      timestamp: new Date().toISOString(),
      isNew: true,
    },
    // Add more dummy activities as needed
  ];

  res.json({
    success: true,
    data: {
      totalUsers,
      activeUsers: Math.floor(totalUsers * 0.8), // 80% active users for demo
      totalEvents,
      upcomingEvents,
      userGrowth,
      eventGrowth,
      userTrends,
      eventParticipation: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        attendees: [20, 25, 30, 35, 40, 45],
        registrations: [25, 30, 35, 40, 45, 50]
      },
      recentActivity,
    }
  });
}));

module.exports = router;
