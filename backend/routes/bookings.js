const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    if (req.userType !== 'user') {
      return res.status(403).json({ message: 'Only users can create bookings' });
    }

    const { property, room, checkIn, checkOut, guests, contactInfo, remarks } = req.body;

    const propertyData = await Property.findById(property);
    if (!propertyData) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Calculate total amount (simplified)
    const days = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    const roomData = propertyData.rooms.find(r => r._id.toString() === room);
    const totalAmount = roomData ? roomData.price * days : propertyData.priceRange.min * days;

    const booking = await Booking.create({
      user: req.user._id,
      property,
      room,
      checkIn,
      checkOut,
      guests: guests || 1,
      totalAmount,
      contactInfo,
      remarks
    });

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/bookings
// @desc    Get user's bookings
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let bookings;
    
    if (req.userType === 'user') {
      bookings = await Booking.find({ user: req.user._id })
        .populate('property', 'title propertyType location images')
        .sort({ createdAt: -1 });
    } else if (req.userType === 'partner') {
      // Get bookings for partner's properties
      const properties = await Property.find({ owner: req.user._id });
      const propertyIds = properties.map(p => p._id);
      bookings = await Booking.find({ property: { $in: propertyIds } })
        .populate('user', 'name email phone')
        .populate('property', 'title propertyType location images')
        .sort({ createdAt: -1 });
    } else {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('property', 'title propertyType location images owner');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    if (req.userType === 'user' && booking.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (req.userType === 'partner' && booking.property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/bookings/:id
// @desc    Update booking status
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('property');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    if (req.userType === 'user' && booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (req.userType === 'partner' && booking.property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { status, payment } = req.body;

    if (status) {
      booking.status = status;
    }

    if (payment) {
      booking.payment = { ...booking.payment, ...payment };
      if (payment.status === 'paid') {
        booking.payment.paidAt = new Date();
      }
    }

    await booking.save();

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;

