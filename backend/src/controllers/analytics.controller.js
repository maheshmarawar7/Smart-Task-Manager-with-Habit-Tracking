const Log = require('../models/Log');
const Task = require('../models/Task');

async function completionRate(req, res, next) {
  try {
    const [completedCount, totalCount] = await Promise.all([
      Task.countDocuments({ userId: req.user.id, status: 'Completed' }),
      Task.countDocuments({ userId: req.user.id }),
    ]);
    const rate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
    res.json({ completedCount, totalCount, rate });
  } catch (err) {
    next(err);
  }
}

async function productivityHeatmap(req, res, next) {
  try {
    const logs = await Log.find({ userId: req.user.id });
    const buckets = {};
    for (const log of logs) {
      const d = new Date(log.completedAt);
      const day = d.getDay();
      const hour = d.getHours();
      const key = `${day}-${hour}`;
      buckets[key] = (buckets[key] || 0) + 1;
    }
    res.json(buckets);
  } catch (err) {
    next(err);
  }
}

async function habitStreaks(req, res, next) {
  try {
    // For simplicity, front-end will read from habits endpoint; return empty placeholder
    res.json({ message: 'Use /habits for detailed streaks' });
  } catch (err) {
    next(err);
  }
}

async function reports(req, res, next) {
  try {
    const { range = 'weekly' } = req.query;
    const now = new Date();
    const start = new Date(now);
    if (range === 'monthly') start.setDate(now.getDate() - 30);
    else start.setDate(now.getDate() - 7);
    const logs = await Log.find({ userId: req.user.id, completedAt: { $gte: start, $lte: now } });
    res.json({ range, count: logs.length, from: start, to: now });
  } catch (err) {
    next(err);
  }
}

module.exports = { completionRate, productivityHeatmap, habitStreaks, reports };


