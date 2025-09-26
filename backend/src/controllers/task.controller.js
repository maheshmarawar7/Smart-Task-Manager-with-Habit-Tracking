const Task = require('../models/Task');
const Log = require('../models/Log');

async function listTasks(req, res, next) {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

async function createTask(req, res, next) {
  try {
    const payload = { ...req.body, userId: req.user.id };
    const task = await Task.create(payload);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndUpdate({ _id: id, userId: req.user.id }, req.body, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Task.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!deleted) return res.status(404).json({ message: 'Task not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

async function markComplete(req, res, next) {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { status: 'Completed' },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await Log.create({ userId: req.user.id, taskId: task._id, completedAt: new Date() });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

module.exports = { listTasks, createTask, updateTask, deleteTask, markComplete };


