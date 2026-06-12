const express = require('express');
const { body } = require('express-validator');
const carController = require('../controllers/carController');

const router = express.Router();

// Validation rules for /recommend
const recommendValidation = [
  body('budget')
    .isNumeric()
    .withMessage('Budget must be a number')
    .custom((value) => value > 0)
    .withMessage('Budget must be positive'),
  body('fuelType')
    .optional()
    .isIn(['petrol', 'diesel', 'ev'])
    .withMessage('Fuel type must be petrol, diesel, or ev'),
  body('priority')
    .optional()
    .isIn(['mileage', 'safety', 'price', 'balanced'])
    .withMessage('Priority must be mileage, safety, price, or balanced'),
  body('usage')
    .optional()
    .isString()
    .trim(),
];

// Routes
router.get('/', carController.getAllCars);
router.post('/recommend', recommendValidation, carController.recommendCars);

module.exports = router;