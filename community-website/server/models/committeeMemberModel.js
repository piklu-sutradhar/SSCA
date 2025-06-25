const mongoose = require('mongoose');

const committeeMemberSchema = new mongoose.Schema({
  position: {
    type: String,
    required: true,
    trim: true
  },
  order: {
    type: Number,
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/150'
  }
}, {
  timestamps: true
});

const CommitteeMember = mongoose.model('CommitteeMember', committeeMemberSchema);

module.exports = CommitteeMember;
