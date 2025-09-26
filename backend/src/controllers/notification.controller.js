const Task = require('../models/Task');
const User = require('../models/User');
const { sendEmail } = require('../utils/mailer');

async function upcoming(req, res, next) {
  try {
    const now = new Date();
    const soon = new Date(now.getTime() + 24 * 60 * 60 * 1000); // next 24h
    const tasks = await Task.find({ userId: req.user.id, status: { $ne: 'Completed' }, dueDate: { $gte: now, $lte: soon } }).sort({ dueDate: 1 });
    res.json(tasks);
  } catch (err) { next(err); }
}

async function sendReminder(req, res, next) {
  try {
    const { taskId } = req.body;
    const task = await Task.findOne({ _id: taskId, userId: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const user = await User.findById(req.user.id);
    const result = await sendEmail({
      to: user.email,
      subject: `Reminder: ${task.title}`,
      text: `Don't forget: ${task.title} is due ${task.dueDate ? new Date(task.dueDate).toLocaleString() : 'soon'}.`,
    });
    res.json({ success: true, result });
  } catch (err) { next(err); }
}

module.exports = { upcoming, sendReminder };


