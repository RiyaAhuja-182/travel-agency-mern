require('dotenv').config();
const mongoose = require('mongoose');
const Destination = require('../models/Destination');
const sampleDestinations = require('./sampleData');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing destinations
    await Destination.deleteMany({});
    console.log('Cleared existing destinations');

    // Insert sample destinations
    await Destination.insertMany(sampleDestinations);
    console.log('Sample destinations added successfully');

    console.log('\nDatabase seeded successfully!');
    console.log(`Added ${sampleDestinations.length} destinations`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
