const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a product name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
      enum: [
        'Electronics',
        'Vehicles',
        'Tools',
        'Sports Equipment',
        'Party Supplies',
        'Furniture',
        'Other',
      ],
    },
    price: {
      type: Number,
      required: [true, 'Please add a price'],
      min: 0,
    },
    priceUnit: {
      type: String,
      enum: ['hour', 'day', 'week', 'month'],
      default: 'day',
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/400x300?text=No+Image',
    },
    available: {
      type: Boolean,
      default: true,
    },
    location: {
      type: String,
      default: '',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
