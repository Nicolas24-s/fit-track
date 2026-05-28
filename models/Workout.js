const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  exerciseType: {
    type: String,
    required: true,
    enum: ['Running', 'Cycling', 'Swimming', 'Gym', 'Yoga', 'Walking', 'Other'],
  },
  duration: {
    type: Number,
    required: true, // in minutes
  },
  caloriesBurned: {
    type: Number,
    required: true,
  },
  intensity: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium',
  },
  notes: {
    type: String,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Workout', workoutSchema);
