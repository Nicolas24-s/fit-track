const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected successfully');
}).catch(err => {
  console.log('MongoDB connection error:', err);
});

// Import Routes
const authRoutes = require('./routes/auth');
const workoutRoutes = require('./routes/workouts');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);

// Basic route
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to Fitness Tracker API' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
