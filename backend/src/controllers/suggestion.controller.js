const Log = require('../models/Log');
const Task = require('../models/Task');
const { getSuggestedHourFromCompletions, formatHourToHumanReadable } = require('../utils/suggestion');

async function suggestTime(req, res, next) {
  try {
    const { category } = req.query;
    const taskFilter = { userId: req.user.id };
    if (category) taskFilter.category = category;

    const completedTaskIds = await Task.find({ ...taskFilter, status: 'Completed' }).distinct('_id');
    const logs = await Log.find({ userId: req.user.id, taskId: { $in: completedTaskIds } });
    const completions = logs.map((l) => l.completedAt);
    const hour = getSuggestedHourFromCompletions(completions);
    const human = formatHourToHumanReadable(hour);
    const message = `Based on your history${category ? ` for ${category}` : ''}, consider scheduling around ${human}.`;
    res.json({ hour, human, message });
  } catch (err) {
    next(err);
  }
}

module.exports = { suggestTime };


