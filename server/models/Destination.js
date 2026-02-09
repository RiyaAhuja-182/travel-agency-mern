const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a destination name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [200, 'Short description cannot be more than 200 characters']
  },
  country: {
    type: String,
    required: [true, 'Please add a country']
  },
  city: {
    type: String,
    required: [true, 'Please add a city']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  duration: {
    type: String,
    required: [true, 'Please add duration']
  },
  imageUrl: {
    type: String,
    required: [true, 'Please add an image URL']
  },
  gallery: [{
    type: String
  }],
  rating: {
    type: Number,
    min: [0, 'Rating must be at least 0'],
    max: [5, 'Rating cannot be more than 5'],
    default: 4.5
  },
  reviews: [{
    user: String,
    rating: Number,
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  highlights: [{
    type: String
  }],
  included: [{
    type: String
  }],
  excluded: [{
    type: String
  }],
  bestTimeToVisit: {
    type: String
  },
  featured: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    enum: ['beach', 'mountain', 'city', 'adventure', 'cultural', 'wildlife', 'other'],
    default: 'other'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Destination', destinationSchema);
