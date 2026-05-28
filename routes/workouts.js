const express = require('express');
const jwt = require('jsonwebtoken');
const Workout = require('../models/Workout');
const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Add workout
router.post('/add', verifyToken, async (req, res) => {
  try {
    const { exerciseType, duration, caloriesBurned, intensity, notes } = req.body;

    const workout = new Workout({
      userId: req.userId,
      exerciseType,
      duration,
      caloriesBurned,
      intensity,
      notes,
    });

    await workout.save();
    res.status(201).json({ message: 'Workout added successfully', workout });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all workouts for user
router.get('/', verifyToken, async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.userId }).sort({ date: -1 });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get workout by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout || workout.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.json(workout);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update workout
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout || workout.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    Object.assign(workout, req.body);
    await workout.save();
    res.json({ message: 'Workout updated successfully', workout });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete workout
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout || workout.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    await Workout.deleteOne({ _id: req.params.id });
    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
