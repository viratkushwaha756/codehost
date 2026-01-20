const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  propertyId: {
    type: String,
    unique: true,
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please provide a property title'],
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  propertyType: {
    type: String,
    enum: ['pg', 'hostel', 'corporate_pg', 'studio'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  location: {
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Partner',
    required: true
  },
  images: [{
    url: String,
    thumbnail: String,
    alt: String
  }],
  accommodationFor: {
    type: String,
    enum: ['male', 'female', 'both'],
    required: true
  },
  rooms: [{
    roomType: String,
    price: {
      type: Number,
      required: true
    },
    available: {
      type: Boolean,
      default: true
    },
    capacity: Number,
    amenities: [String],
    images: [String],
    description: String
  }],
  amenities: [{
    name: String,
    available: {
      type: Boolean,
      default: true
    },
    icon: String
  }],
  policies: [{
    policy: String,
    available: {
      type: Boolean,
      default: true
    }
  }],
  priceRange: {
    min: {
      type: Number,
      required: true
    },
    max: Number
  },
  breakfast: {
    included: {
      type: Boolean,
      default: false
    },
    price: Number
  },
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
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

// Generate slug before saving
propertySchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Generate property ID
propertySchema.pre('save', async function(next) {
  if (!this.propertyId) {
    const count = await mongoose.model('Property').countDocuments();
    this.propertyId = String(1000000 + count + 1);
  }
  next();
});

module.exports = mongoose.model('Property', propertySchema);

