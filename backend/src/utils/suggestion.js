// Placeholder AI suggestion logic based on simple frequency by hour
// Later: integrate OpenAI API or TensorFlow.js

function getSuggestedHourFromCompletions(completions) {
  if (!Array.isArray(completions) || completions.length === 0) return 18; // 6 PM default
  const hourCounts = new Array(24).fill(0);
  for (const ts of completions) {
    const hour = new Date(ts).getHours();
    hourCounts[hour] += 1;
  }
  let bestHour = 18;
  let bestCount = -1;
  for (let h = 0; h < 24; h += 1) {
    if (hourCounts[h] > bestCount) {
      bestCount = hourCounts[h];
      bestHour = h;
    }
  }
  return bestHour;
}

function formatHourToHumanReadable(hour) {
  const period = hour >= 12 ? 'PM' : 'AM';
  const hr12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hr12} ${period}`;
}

module.exports = { getSuggestedHourFromCompletions, formatHourToHumanReadable };


