const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
// We will mount routes here later
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the API' });
});

app.use('/api/auth', require('./routes/auth.routes'));

// Global Error Handler
app.use(errorHandler);

module.exports = app;
