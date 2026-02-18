const express = require('express');
const {
  getBookings,
  getBooking,
  createBooking,
  updateBookingStatus,
  cancelBooking,
  deleteBooking,
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getBookings)
  .post(protect, createBooking);

router.route('/:id').get(protect, getBooking);

router
  .route('/:id/status')
  .put(protect, authorize('admin'), updateBookingStatus);

router.route('/:id/cancel').put(protect, cancelBooking);

router.route('/:id').delete(protect, authorize('admin'), deleteBooking);

module.exports = router;
