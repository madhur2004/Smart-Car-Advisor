const { validationResult } = require('express-validator');
const recommendationService = require('../services/recommendationService');
const Car = require('../models/Car');

/**
 * GET /api/cars
 * Optional endpoint to list all cars (useful for testing).
 */
exports.getAllCars = async (req, res, next) => {
  try {
    const cars = await Car.find().lean();
    res.json({ success: true, count: cars.length, data: cars });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/cars/recommend
 * Returns top 3 car recommendations.
 */
exports.recommendCars = async (req, res, next) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { budget, fuelType, usage, priority } = req.body;

    const recommendations = await recommendationService.getRecommendations({
      budget,
      fuelType,
      usage,
      priority,
    });

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations,
    });
  } catch (error) {
    next(error);
  }
};