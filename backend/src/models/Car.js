const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Car name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be positive'],
    },
    mileage: {
      type: Number,
      required: [true, 'Mileage (km/l) is required'],
      min: [0, 'Mileage must be positive'],
    },
    safetyRating: {
      type: Number,
      required: [true, 'Safety rating is required'],
      min: [0, 'Rating must be at least 0'],
      max: [5, 'Rating cannot exceed 5'],
    },
    fuelType: {
      type: String,
      required: [true, 'Fuel type is required'],
      enum: ['petrol', 'diesel', 'ev'],
      lowercase: true,
    },
    type: {
      type: String,
      required: [true, 'Car type is required'],
      enum: ['SUV', 'sedan', 'hatchback'],
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Car', carSchema);