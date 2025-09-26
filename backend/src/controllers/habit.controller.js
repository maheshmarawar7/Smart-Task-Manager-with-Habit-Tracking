const Habit = require('../models/Habit');

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

async function listHabits(req, res, next) {
  try {
    const habits = await Habit.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(habits);
  } catch (err) {
    next(err);
  }
}

async function createHabit(req, res, next) {
  try {
    const payload = { ...req.body, userId: req.user.id };
    const habit = await Habit.create(payload);
    res.status(201).json(habit);
  } catch (err) {
    next(err);
  }
}

async function completeHabit(req, res, next) {
  try {
    const { id } = req.params;
    const habit = await Habit.findOne({ _id: id, userId: req.user.id });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    const now = new Date();
    const last = habit.lastCompleted ? new Date(habit.lastCompleted) : null;

    if (last && isSameDay(last, now)) {
      return res.json(habit);
    }

    if (habit.frequency === 'Daily') {
      if (last && isSameDay(new Date(last.getTime() + 24 * 60 * 60 * 1000), now)) {
        habit.streak += 1;
      } else if (!last) {
        habit.streak = 1;
      } else {
        habit.streak = 1;
      }
    } else if (habit.frequency === 'Weekly') {
      const nextWeek = last ? new Date(last.getTime() + 7 * 24 * 60 * 60 * 1000) : null;
      if (!last) habit.streak = 1;
      else if (now <= nextWeek) habit.streak += 1;
      else habit.streak = 1;
    }

    habit.lastCompleted = now;
    await habit.save();
    res.json(habit);
  } catch (err) {
    next(err);
  }
}

module.exports = { listHabits, createHabit, completeHabit };


