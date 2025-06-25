const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const CommitteeMember = require('../models/committeeMemberModel');

const committeeMembers = [
  { position: 'President', name: 'Sanjit Das', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Vice President', name: 'Manna Raj Roy', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'General Secretary', name: 'Goutam Roy', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Joint Secretary', name: 'Sumit Mahanta', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Treasurer', name: 'Iman Dhar', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Cultural Secretary', name: 'Mrinal Roy', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Joint Cultural Secretary', name: 'Anindita Das', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Publication Secretary', name: 'Prashanto Kumar Deb', imageUrl: 'https://via.placeholder.com/150' },
  { position: 'Member at Large', name: 'Bipasha Sen', imageUrl: 'https://via.placeholder.com/150' }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Clear existing committee members
      await CommitteeMember.deleteMany({});
      console.log('Cleared existing committee members');

      // Insert new committee members
      await CommitteeMember.insertMany(committeeMembers);
      console.log('Successfully inserted committee members');

    } catch (error) {
      console.error('Error inserting committee members:', error);
    }

    mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });
