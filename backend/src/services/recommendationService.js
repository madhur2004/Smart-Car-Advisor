const Car = require('../models/Car');
const calculateScores = require('../utils/scoreCalculator');

/**
 * Get recommended cars based on user preferences.
 * @param {Object} preferences - { budget, fuelType, usage, priority }
 * @returns {Array} top 3 cars with score and explanation
 */
async function getRecommendations(preferences) {
  const { budget, fuelType } = preferences;

  // Build filter query
  const filter = { price: { $lte: budget } };
  if (fuelType) {
    filter.fuelType = fuelType.toLowerCase();
  }

  // Fetch all matching cars
  const cars = await Car.find(filter).lean();

  // If no cars match, return empty
  if (!cars.length) {
    return [];
  }

  // Compute scores and return top 3
  return calculateScores(cars, preferences);
}

module.exports = { getRecommendations };