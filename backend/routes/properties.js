const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

// @route   GET /api/properties
// @desc    Get all properties with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      property_type,
      location,
      city,
      accommodation_for,
      min_price,
      max_price,
      page = 1,
      limit = 12,
      sort = 'createdAt',
      order = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (property_type && property_type !== 'all') {
      filter.propertyType = property_type;
    }

    if (city) {
      filter['location.city'] = new RegExp(city, 'i');
    }

    if (location) {
      filter['location.address'] = new RegExp(location, 'i');
    }

    if (accommodation_for) {
      filter.accommodationFor = accommodation_for;
    }

    if (min_price || max_price) {
      filter['priceRange.min'] = {};
      if (min_price) filter['priceRange.min'].$gte = Number(min_price);
      if (max_price) filter['priceRange.min'].$lte = Number(max_price);
    }

    // Calculate pagination
    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    // Execute query
    const properties = await Property.find(filter)
      .populate('owner', 'name email phone businessName')
      .sort({ [sort]: sortOrder })
      .skip(skip)
      .limit(Number(limit));

    const total = await Property.countDocuments(filter);

    res.json({
      success: true,
      count: properties.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: properties
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/properties/:id
// @desc    Get single property by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name email phone businessName address')
      .populate({
        path: 'reviews',
        populate: {
          path: 'user',
          select: 'name'
        }
      });

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Increment views
    property.views += 1;
    await property.save();

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/properties/slug/:slug
// @desc    Get property by slug
// @access  Public
router.get('/slug/:slug', async (req, res) => {
  try {
    const property = await Property.findOne({ slug: req.params.slug })
      .populate('owner', 'name email phone businessName address')
      .populate({
        path: 'reviews',
        populate: {
          path: 'user',
          select: 'name'
        }
      });

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Increment views
    property.views += 1;
    await property.save();

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/properties
// @desc    Create new property
// @access  Private (Partner)
router.post('/', protect, async (req, res) => {
  try {
    if (req.userType !== 'partner') {
      return res.status(403).json({ message: 'Only partners can create properties' });
    }

    const propertyData = {
      ...req.body,
      owner: req.user._id
    };

    const property = await Property.create(propertyData);

    // Add property to partner's properties array
    const Partner = require('../models/Partner');
    await Partner.findByIdAndUpdate(req.user._id, {
      $push: { properties: property._id }
    });

    res.status(201).json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/properties/:id
// @desc    Update property
// @access  Private (Partner/Owner)
router.put('/:id', protect, async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if user is the owner
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this property' });
    }

    property = await Property.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/properties/:id
// @desc    Delete property
// @access  Private (Partner/Owner)
router.delete('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Check if user is the owner
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this property' });
    }

    await property.deleteOne();

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/properties/localities/ajax
// @desc    Get location suggestions for autocomplete
// @access  Public
router.post('/localities/ajax', async (req, res) => {
  try {
    const { term, action_type } = req.body;

    if (action_type !== 'get_locations' || !term || term.length < 2) {
      return res.json([]);
    }

    // Search for locations in properties
    const locations = await Property.distinct('location', {
      $or: [
        { 'location.city': new RegExp(term, 'i') },
        { 'location.state': new RegExp(term, 'i') },
        { 'location.address': new RegExp(term, 'i') },
        { 'location.area': new RegExp(term, 'i') }
      ]
    });

    // Format results for Select2
    const results = locations
      .filter(loc => loc && (loc.city || loc.state || loc.address || loc.area))
      .map((loc, index) => {
        const city = loc.city || '';
        const state = loc.state || '';
        const area = loc.area || '';
        const address = loc.address || '';
        
        let text = '';
        if (area) text = area;
        else if (city) text = city;
        else if (state) text = state;
        else text = address;

        if (city && state && text !== city) {
          text += `, ${city}`;
        }
        if (state && text !== state) {
          text += `, ${state}`;
        }

        return {
          id: `location_${index}_${Date.now()}`,
          text: text,
          city: city,
          state: state,
          area: area,
          address: address
        };
      })
      .slice(0, 20); // Limit to 20 results

    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

