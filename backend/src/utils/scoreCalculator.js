/**
 * Calculates a score for each car in the list using min-max normalisation.
 * Higher score = better recommendation.
 *
 * @param {Array} cars - Array of car documents (filtered by budget & fuel)
 * @param {Object} preferences - { priority: 'mileage' | 'safety' | 'price' | 'balanced' }
 * @returns {Array} cars with an added `score` property and an `explanation`
 */
function calculateScores(cars, preferences) {
  if (!cars.length) return [];

  const priority = preferences.priority || 'balanced';

  // Extract numeric attributes
  const prices = cars.map((c) => c.price);
  const mileages = cars.map((c) => c.mileage);
  const safetyRatings = cars.map((c) => c.safetyRating);

  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const minMileage = Math.min(...mileages);
  const maxMileage = Math.max(...mileages);
  const minSafety = Math.min(...safetyRatings);
  const maxSafety = Math.max(...safetyRatings);

  // Normalise (scale 0–1, higher is always better)
  const norm = (value, min, max) => (max === min ? 1 : (value - min) / (max - min));
  const normInverted = (value, min, max) => (max === min ? 1 : (max - value) / (max - min)); // lower is better

  // Define weights based on priority
  const weights = {
    mileage: { mileage: 0.6, safety: 0.2, price: 0.2 },
    safety: { safety: 0.6, mileage: 0.2, price: 0.2 },
    price: { price: 0.6, mileage: 0.2, safety: 0.2 },
    balanced: { mileage: 0.34, safety: 0.33, price: 0.33 },
  };

  const w = weights[priority] || weights.balanced;

  const scored = cars.map((car) => {
    const nPrice = normInverted(car.price, minPrice, maxPrice);
    const nMileage = norm(car.mileage, minMileage, maxMileage);
    const nSafety = norm(car.safetyRating, minSafety, maxSafety);

    const score = nPrice * w.price + nMileage * w.mileage + nSafety * w.safety;

    // Build human-readable explanation
    const strengths = [];
    if (priority === 'mileage' && car.mileage >= Math.max(...mileages) * 0.9) strengths.push('top mileage');
    if (priority === 'safety' && car.safetyRating >= Math.max(...safetyRatings) * 0.9) strengths.push('safest in budget');
    if (priority === 'price' && car.price <= Math.min(...prices) * 1.1) strengths.push('most affordable');
    if (priority === 'balanced' && score >= 0.7) strengths.push('excellent all-rounder');

    const explanation = strengths.length
      ? `Great choice: ${strengths.join(', ')}.`
      : `Solid pick based on your ${priority} priority.`;

    return {
      ...car.toObject ? car.toObject() : car, // ensure plain object
      score,
      explanation,
    };
  });

  // Sort descending by score
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3); // top 3
}

module.exports = calculateScores;