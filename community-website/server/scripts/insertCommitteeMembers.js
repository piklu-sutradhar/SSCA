const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const CommitteeMember = require('../models/committeeMemberModel');

const committeeMembers = [
  { position: 'President', name: 'Sanjit Das', imageUrl: 'https://via.placeholder.com/150', order: 1 },
  { position: 'Vice President', name: 'Manna Raj Roy', imageUrl: 'https://via.placeholder.com/150', order: 2 },
  { position: 'General Secretary', name: 'Goutam Roy', imageUrl: 'https://via.placeholder.com/150', order: 3 },
  { position: 'Joint Secretary', name: 'Sumit Mahanta', imageUrl: 'https://via.placeholder.com/150', order: 4 },
  { position: 'Treasurer', name: 'Iman Dhar', imageUrl: 'https://via.placeholder.com/150', order: 5 },
  { position: 'Cultural Secretary', name: 'Mrinal Roy', imageUrl: 'https://via.placeholder.com/150', order: 6 },
  { position: 'Joint Cultural Secretary', name: 'Anindita Das', imageUrl: 'https://via.placeholder.com/150', order: 7 },
  { position: 'Publication Secretary', name: 'Prashanto Kumar Deb', imageUrl: 'https://via.placeholder.com/150', order: 8 },
  { position: 'Member at Large', name: 'Bipasha Sen', imageUrl: 'https://via.placeholder.com/150', order: 9 }
];

console.log('Attempting to connect to MongoDB with URI:', process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Clear existing committee members
      console.log('Clearing existing committee members...');
      const deleteResult = await CommitteeMember.deleteMany({});
      console.log('Cleared existing committee members:', deleteResult);

      // Insert new committee members
      console.log('Inserting new committee members...');
      const insertResult = await CommitteeMember.insertMany(committeeMembers);
      console.log('Successfully inserted committee members:', insertResult);

      // Verify the insert by fetching all members
      const allMembers = await CommitteeMember.find({}).sort('order');
      console.log('Current committee members in database:', allMembers);

    } catch (error) {
      console.error('Error inserting committee members:', error);
    }

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });
