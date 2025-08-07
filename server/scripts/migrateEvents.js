const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Event = require('../models/eventModel');
const User = require('../models/userModel');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const galleryData = [
  {
    id: '1',
    imageUrl: '/images/gallery/event1.jpg',
    title: 'Community Cleanup Day',
    description: 'Volunteers helping to clean up local parks',
    date: '2025-03-15',
  },
  {
    id: '2',
    imageUrl: '/images/gallery/event2.jpg',
    title: 'Annual Food Drive',
    description: 'Community members donating food for local families',
    date: '2025-04-20',
  },
  {
    id: '3',
    imageUrl: '/images/gallery/event3.jpg',
    title: 'Youth Sports Tournament',
    description: 'Local youth participating in sports activities',
    date: '2025-05-10',
  },
  {
    id: '4',
    imageUrl: '/images/gallery/event4.jpg',
    title: 'Senior Center Activities',
    description: 'Senior community members enjoying social activities',
    date: '2025-06-05',
  },
  {
    id: '5',
    imageUrl: '/images/gallery/event5.jpg',
    title: 'Tree Planting Initiative',
    description: 'Volunteers planting trees in the neighborhood',
    date: '2025-06-15',
  },
  {
    id: '6',
    imageUrl: '/images/gallery/event6.jpg',
    title: 'Arts and Crafts Fair',
    description: 'Local artists showcasing their work',
    date: '2025-07-01',
  },
  {
    id: '7',
    imageUrl: '/images/gallery/event7.jpg',
    title: 'Community Garden Opening',
    description: 'Opening ceremony of the new community garden',
    date: '2025-07-15',
  },
  {
    id: '8',
    imageUrl: '/images/gallery/event8.jpg',
    title: 'Music in the Park',
    description: 'Local musicians performing for the community',
    date: '2025-08-01',
  },
  {
    id: '9',
    imageUrl: '/images/gallery/event9.jpg',
    title: 'Back to School Drive',
    description: 'School supply distribution for local students',
    date: '2025-08-15',
  },
];

async function migrateEvents() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Find or create admin user
    let adminUser = await User.findOne({ email: 'admin@example.com' }).select('+password');
    
    if (!adminUser) {
      // Hash password manually to match what we'll send from frontend
      const password = 'admin123';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      console.log('Creating admin user with:', {
        email: 'admin@example.com',
        password: password,
        hashedPassword: hashedPassword
      });

      // Create the user document directly in MongoDB to bypass mongoose middleware
      await User.collection.insertOne({
        name: 'Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      // Get the created user
      adminUser = await User.findOne({ email: 'admin@example.com' }).select('+password');
      console.log('Created user:', {
        id: adminUser._id,
        email: adminUser.email,
        storedHash: adminUser.password
      });
      
      // Verify password match with stored hash
      const isMatch = await bcrypt.compare(password, adminUser.password);
      console.log('Password verification with stored hash:', isMatch);
      console.log('Admin user created');
    }

    // Delete existing events
    await Event.deleteMany({});
    console.log('Existing events cleared');

    // Insert new events
    const eventsToInsert = galleryData.map(event => ({
      title: event.title,
      description: event.description,
      date: new Date(event.date),
      location: 'Community Center', // Default location
      imageUrl: event.imageUrl,
      createdBy: adminUser._id
    }));

    await Event.insertMany(eventsToInsert);
    console.log('Events migrated successfully');

    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error migrating events:', error);
    process.exit(1);
  }
}

migrateEvents();
