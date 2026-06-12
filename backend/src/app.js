const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const carRoutes = require('./routes/carRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security & parsing middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/cars', carRoutes);

// Health check
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Global error handler
app.use(errorHandler);

module.exports = app;