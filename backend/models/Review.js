const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  title: {
    type: String,
    trim: true
  },
  comment: {
    type: String,
    required: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  helpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update property rating when review is created/updated
reviewSchema.post('save', async function() {
  const Property = mongoose.model('Property');
  const reviews = await mongoose.model('Review').find({ property: this.property });
  const avgRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  
  await Property.findByIdAndUpdate(this.property, {
    'rating.average': avgRating,
    'rating.count': reviews.length
  });
});

module.exports = mongoose.model('Review', reviewSchema);

