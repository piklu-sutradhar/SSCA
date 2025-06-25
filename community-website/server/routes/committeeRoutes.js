const express = require('express');
const router = express.Router();
const CommitteeMember = require('../models/committeeMemberModel');

// Get all committee members
router.get('/', async (req, res) => {
  try {
    const members = await CommitteeMember.find({}).sort('order');
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching committee members', error: error.message });
  }
});

module.exports = router;
