const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true },
    frequency: { type: String, enum: ['Daily', 'Weekly'], default: 'Daily' },
    streak: { type: Number, default: 0 },
    lastCompleted: { type: Date },
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

module.exports = mongoose.model('Habit', habitSchema);


